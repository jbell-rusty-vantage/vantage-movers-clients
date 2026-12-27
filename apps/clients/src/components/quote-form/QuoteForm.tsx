"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resolvePartnerReference } from "@/lib/partner-reference";
import { PARTNERS, type PartnerConfig } from "@/content/partners";
import { quoteFormAnalytics, trackEvent } from "@/lib/analytics";
import {
  MOVE_SIZES,
  STEP_FIELDS,
  emptyQuote,
  quoteFieldsSchema,
  type QuoteFormInput,
  type QuoteResult,
} from "@/schemas/quote-form.schema";
import { promo } from "@/content/promo";
import { CallLink } from "@/components/ui/CallLink";
import { usePromo } from "@/components/promo/PromoProvider";
import { ZipCompletionField } from "./ZipCompletionField";

type StepName = "locations" | "move_details" | "contact_info";

const STEP_ANALYTICS: Record<number, { step_name: StepName; step_number: number }> = {
  0: { step_name: "locations", step_number: 1 },
  1: { step_name: "move_details", step_number: 2 },
  2: { step_name: "contact_info", step_number: 3 },
};

const steps = ["Location", "Info", "Estimate"];
const contactFields = [
  { id: "firstName", label: "First Name", type: "text", autoComplete: "given-name" },
  { id: "lastName", label: "Last Name", type: "text", autoComplete: "family-name" },
  { id: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "Email Address" },
  { id: "phone", label: "Phone", type: "tel", autoComplete: "tel-national", placeholder: "Mobile Number" },
] as const;

function RememberTop10Reference() {
  const params = useSearchParams();
  useEffect(() => {
    resolvePartnerReference(PARTNERS.top10.sourceCompany, params.get("ref_no"));
  }, [params]);
  return null;
}

export function QuoteForm({ source }: { source: PartnerConfig }) {
  const { sourceCompany, sourceCompanySite, phone } = source;
  const [step, setStep] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const { openPromo, setPromoSuppressed } = usePromo();
  const formStarted = useRef(false);
  const submitting = useRef(false);
  const legend = useRef<HTMLLegendElement>(null);
  const previousStep = useRef(step);

  useEffect(() => () => setPromoSuppressed(false), [setPromoSuppressed]);

  const {
    register,
    control,
    trigger,
    getValues,
    getFieldState,
    formState: { errors },
  } = useForm<QuoteFormInput>({
    resolver: zodResolver(quoteFieldsSchema),
    defaultValues: emptyQuote,
    // Blur occurs between pointer-down and click. Removing an error on blur
    // can shift the next button away from the pointer on narrow screens.
    mode: "onSubmit",
  });
  const today = new Date();
  const minDate = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
    .map(part => String(part).padStart(2, "0")).join("-");

  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      legend.current?.focus({ preventScroll: true });
      if (window.matchMedia("(max-width: 639px)").matches) {
        legend.current?.closest(".quote")?.scrollIntoView({ block: "start" });
      }
    }
    const stepMeta = STEP_ANALYTICS[step];
    trackEvent("form_step_viewed", {
      ...quoteFormAnalytics,
      ...stepMeta,
    });
  }, [step]);

  function markFormStarted() {
    if (formStarted.current) return;
    formStarted.current = true;
    trackEvent("form_started", quoteFormAnalytics);
  }

  function trackValidationErrors(stepNumber: number) {
    const stepMeta = STEP_ANALYTICS[stepNumber];
    const values = getValues();
    for (const fieldName of STEP_FIELDS[stepNumber]) {
      const fieldError = getFieldState(fieldName).error;
      if (!fieldError) continue;
      trackEvent("form_validation_error", {
        ...quoteFormAnalytics,
        ...stepMeta,
        field_name: fieldName,
        error_type: values[fieldName] ? "invalid" : "required",
      });
    }
  }

  function safeQuoteMetadata() {
    const values = getValues();
    return {
      ...quoteFormAnalytics,
      move_size: values.size || "unknown",
    };
  }

  async function submitQuote() {
    if (submitting.current) return;
    submitting.current = true;
    setPromoSuppressed(true);
    setLoading(true);
    setSubmitError("");
    trackEvent("form_submit_attempted", safeQuoteMetadata());
    try {
      const { firstName, lastName, ...quote } = getValues();
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...quote,
          name: firstName.trim() + " " + lastName.trim(),
          source_company: sourceCompany,
          source_company_site: sourceCompanySite,
          ref_no: resolvePartnerReference(sourceCompany, new URLSearchParams(window.location.search).get("ref_no")),
          sms_consent: true,
        }),
      });
      if (!res.ok) throw new Error("Quote request failed");
      const data: QuoteResult = await res.json();
      if (!data.leadCaptured) throw new Error("Lead capture failed");
      trackEvent("form_submit_success", safeQuoteMetadata());
      router.replace(`${pathname.replace(/\/$/, "")}/thank-you`);
    } catch {
      trackEvent("form_submit_failed", safeQuoteMetadata());
      setSubmitError("Something went wrong. Please try again or give us a call.");
      setPromoSuppressed(false);
      submitting.current = false;
      setLoading(false);
    }
  }

  async function handleNext(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    const valid = await trigger(STEP_FIELDS[step], { shouldFocus: true });
    if (!valid) {
      trackValidationErrors(step);
      return;
    }
    trackEvent("form_step_completed", {
      ...quoteFormAnalytics,
      ...STEP_ANALYTICS[step],
    });
    if (step === 2) {
      await submitQuote();
    } else {
      setStep(step + 1);
    }
  }

  function fieldProps(id: keyof QuoteFormInput) {
    return {
      id,
      required: true,
      "aria-invalid": !!errors[id],
      "aria-describedby": id + "-error",
    };
  }

  return (
    <div className="quote" id="quote-form">
      {sourceCompany === PARTNERS.top10.sourceCompany && (
        <Suspense fallback={null}><RememberTop10Reference /></Suspense>
      )}
      <div className="quote__head">
        <h2 className="quote__title" id="quote-title">Start Your Move</h2>
        <ol className="steps" aria-label="Form steps">
          {steps.map((name, index) => (
            <li key={name} aria-current={step === index ? "step" : undefined}
              className={"steps__item" + (index === step ? " is-current" : index < step ? " is-done" : "")}>
              <span className="steps__dot" aria-hidden="true">{index + 1}</span>
              <span className="steps__name">{name}</span>
            </li>
          ))}
        </ol>
      </div>

      <form id="lead-form" method="post" className="quote__form" aria-labelledby="quote-title" noValidate
        onSubmit={handleNext} onFocusCapture={markFormStarted} onChangeCapture={markFormStarted}
        onChange={event => {
          if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement)) return;
          const name = event.target.name as keyof QuoteFormInput;
          if (name !== "pickup" && name !== "dest" && errors[name]) void trigger(name);
        }}>
        <fieldset key={step} className="step" disabled={loading}>
          <legend className="step__legend" tabIndex={-1} ref={legend}>
            Step {step + 1} of 3: {steps[step]}
          </legend>
          {step === 0 && (
            <div className="step__fields step__fields--route">
              {(["pickup", "dest"] as const).map(fieldName => (
                <Controller key={fieldName} name={fieldName} control={control}
                  render={({ field, fieldState }) => (
                    <ZipCompletionField
                      id={fieldName + "-zip"}
                      label={fieldName === "pickup" ? "Pickup ZIP Code" : "Destination ZIP Code"}
                      fieldName={fieldName}
                      value={field.value}
                      onChange={zip => {
                        field.onChange(zip);
                        // Selecting a suggestion does not emit a native change event.
                        if (fieldState.error) void trigger(fieldName);
                      }}
                      onBlur={field.onBlur}
                      inputRef={field.ref}
                      error={fieldState.error?.message}
                    />
                  )}
                />
              ))}
            </div>
          )}
          {step === 1 && (
            <div className="step__fields step__fields--two">
              <div className="field">
                <label htmlFor="date">Move Date</label>
                <input type="date" min={minDate} {...fieldProps("date")} {...register("date")}
                  onFocus={() => trackEvent("calendar_or_date_picker_opened", {
                    ...quoteFormAnalytics, ...STEP_ANALYTICS[1],
                  })} />
                <p className="field__error" id="date-error" aria-live="polite">{errors.date?.message}</p>
              </div>
              <div className="field">
                <label htmlFor="size">Move Size</label>
                <select {...fieldProps("size")} {...register("size", {
                  onChange: event => trackEvent("lead_quality_signal_selected", {
                    ...quoteFormAnalytics, ...STEP_ANALYTICS[1], move_size: event.target.value,
                  }),
                })}>
                  <option value="" disabled>- Select -</option>
                  {MOVE_SIZES.map(size => <option key={size}>{size}</option>)}
                </select>
                <p className="field__error" id="size-error" aria-live="polite">{errors.size?.message}</p>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="step__fields step__fields--four">
              {contactFields.map(({ id, label, ...props }) => (
                <div key={id} className="field">
                  <label htmlFor={id}>{label}</label>
                  <input {...props} {...fieldProps(id)} {...register(id)} />
                  <p className="field__error" id={id + "-error"} aria-live="polite">{errors[id]?.message}</p>
                </div>
              ))}
            </div>
          )}
          <div className={step ? "step__actions step__actions--split" : "step__actions"}>
            {step > 0 && (
              <button type="button" className="btn btn--quiet" onClick={() => {
                setSubmitError("");
                setStep(step - 1);
              }}>Previous</button>
            )}
            <button type="submit" className={step ? "btn btn--primary" : "btn btn--primary btn--block"}
              aria-describedby={step === 2 ? "quote-disclosure" : undefined}>
              {loading ? "Submitting…" : ["Continue to Move Details", "Next", "Get Quote"][step]}
            </button>
          </div>
        </fieldset>
        {submitError && <p className="field__error" role="alert">{submitError}</p>}
      </form>

      <div className="quote__foot">
        <p className="quote__call">
          {promo.enabled && <><button type="button" aria-haspopup="dialog" disabled={loading} onClick={openPromo}>Save ${promo.amount} Now</button>: </>}
          <CallLink location="quote_form" phone={phone} variant="inline" />
        </p>
        <p className="quote__consent" id="quote-disclosure">
          By submitting this form, you acknowledge that Vantage Movers may contact you with updates, offers,
          and information relevant to your moving process. You also agree to our{" "}
          <a href="/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>.
        </p>
      </div>
    </div>
  );
}
