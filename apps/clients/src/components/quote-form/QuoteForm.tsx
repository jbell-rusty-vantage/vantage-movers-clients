"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft } from "lucide-react";
import { cn } from "@vantage/utils";
import { telHref } from "@/lib/format";
import { resolvePartnerReference } from "@/lib/partner-reference";
import { PARTNERS } from "@/content/partners";
import { quoteFormAnalytics, trackEvent } from "@/lib/analytics";
import { site } from "@/content/site";
import {
  MOVE_SIZES,
  STEP_FIELDS,
  emptyQuote,
  quoteFormSchema,
  type QuoteFormInput,
  type QuoteFormValues,
  type QuoteResult,
} from "@/schemas/quote-form.schema";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Label } from "@/components/ui/Label";
import { MoveDatePicker } from "@vantage/ui";
import { usePromo } from "@/components/promo/PromoProvider";
import { StepIndicator } from "./StepIndicator";
import { ZipCompletionField } from "./ZipCompletionField";

type StepName = "locations" | "move_details" | "contact_info";

const STEP_ANALYTICS: Record<number, { step_name: StepName; step_number: number }> = {
  0: { step_name: "locations", step_number: 1 },
  1: { step_name: "move_details", step_number: 2 },
  2: { step_name: "contact_info", step_number: 3 },
};

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("qf__field", error && "has-error")}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <span className="qf__err">{error}</span>}
    </div>
  );
}

export interface QuoteFormProps {
  compact?: boolean;
  heading?: string;
  /** Lead source company sent to the API (from the landing-page URL segment). */
  sourceCompany?: string;
  /** Origin site recorded with the lead. */
  sourceCompanySite?: string;
  /** Source-specific public phone number for call CTAs. */
  phone?: string;
}

export function QuoteForm({ compact, heading = "Receive your free moving quote", sourceCompany, sourceCompanySite, phone }: QuoteFormProps) {
  const [step, setStep] = useState(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const previousHeight = useRef<number | undefined>(undefined);
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const searchParams = useSearchParams();
  const { setPromoSuppressed } = usePromo();
  const formStarted = useRef(false);
  const submitting = useRef(false);
  const phoneNumber = phone ?? site.phone;

  useEffect(() => {
    if (sourceCompany === PARTNERS.top10.sourceCompany) {
      resolvePartnerReference(sourceCompany, searchParams.get("ref_no"));
    }
  }, [searchParams, sourceCompany]);

  useEffect(() => () => setPromoSuppressed(false), [setPromoSuppressed]);

  const {
    register,
    control,
    trigger,
    getValues,
    getFieldState,
    setValue,
    formState: { errors },
  } = useForm<QuoteFormInput, unknown, QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: emptyQuote,
    mode: "onTouched",
  });
  const moveDate = useWatch({ control, name: "date" });

  useEffect(() => {
    const stepMeta = STEP_ANALYTICS[step];
    trackEvent("form_step_viewed", {
      ...quoteFormAnalytics,
      ...stepMeta,
    });
  }, [step]);

  function changeStep(next: number) {
    previousHeight.current = bodyRef.current?.getBoundingClientRect().height;
    setStep(next);
  }

  useLayoutEffect(() => {
    const body = bodyRef.current;
    const from = previousHeight.current;
    if (!body || from === undefined || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = body.getBoundingClientRect().height;
    const transition = body.animate(
      [{ height: `${from}px`, overflow: "clip" }, { height: `${to}px`, overflow: "clip" }],
      { duration: 180, easing: "ease-out" },
    );
    return () => transition.cancel();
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
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...getValues(),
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
    const valid = await trigger(STEP_FIELDS[step]);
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
      changeStep(step + 1);
    }
  }

  return (
    <form
      className={cn("qf", compact && "qf--compact")}
      onSubmit={handleNext}
      onFocusCapture={markFormStarted}
      onChangeCapture={markFormStarted}
      noValidate
    >
      <div className="qf__head">
        <h3>{heading}</h3>
      </div>

      <StepIndicator step={step} />

      <div ref={bodyRef} className="qf__body">
        {step === 0 && (
          <div className="qf__pane">
            {(["pickup", "dest"] as const).map((fieldName) => (
              <Controller
                key={fieldName}
                name={fieldName}
                control={control}
                render={({ field, fieldState }) => (
                  <ZipCompletionField
                    id={`${fieldName}-zip`}
                    label={fieldName === "pickup" ? "Pickup ZIP code" : "Destination ZIP code"}
                    fieldName={fieldName}
                    value={field.value}
                    onChange={field.onChange}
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
          <div className="qf__pane">
            <div className="qf__row">
              <Field id="date" label="Move Date" error={errors.date?.message}>
                <MoveDatePicker
                  id="date"
                  variant="clients"
                  value={moveDate}
                  hasError={!!errors.date}
                  placeholder="Select move date"
                  onOpen={() =>
                    trackEvent("calendar_or_date_picker_opened", {
                      ...quoteFormAnalytics,
                      ...STEP_ANALYTICS[1],
                    })
                  }
                  onChange={(nextDate) =>
                    setValue("date", nextDate, {
                      shouldDirty: true,
                      shouldTouch: true,
                      shouldValidate: true,
                    })
                  }
                  onBlur={() => void trigger("date")}
                />
              </Field>
              <Field id="size" label="Move Size" error={errors.size?.message}>
                <Select
                  id="size"
                  {...register("size", {
                    onChange: (event) =>
                      trackEvent("lead_quality_signal_selected", {
                        ...quoteFormAnalytics,
                        ...STEP_ANALYTICS[1],
                        move_size: event.target.value,
                      }),
                  })}
                >
                  <option value="" disabled>
                    Select…
                  </option>
                  {MOVE_SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="qf__pane">
            <Field id="name" label="Full name" error={errors.name?.message}>
              <Input id="name" autoComplete="name" placeholder="Jane Doe" {...register("name")} />
            </Field>
            <Field id="phone" label="Phone number" error={errors.phone?.message}>
              <Input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="(555) 123-4567"
                {...register("phone")}
              />
            </Field>
            <Field id="email" label="Email address" error={errors.email?.message}>
              <Input id="email" type="email" autoComplete="email" placeholder="jane@email.com" {...register("email")} />
            </Field>
            <p id="quote-disclosure" className="qf__legal">
              By submitting this form, you acknowledge that Vantage Movers may contact you with updates,
              offers, and information relevant to your moving process. You also agree to our{" "}
              <a href="/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>.
            </p>
            {submitError && <p className="qf__err" role="alert">{submitError}</p>}
          </div>
        )}
      </div>
      <div className="qf__foot">
        {step > 0 && (
          <button
            type="button"
            className="qf__back"
            aria-label="Previous step"
            onClick={() => changeStep(step - 1)}
            disabled={loading}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
        )}
        <Button
          type="submit"
          variant="gold"
          block
          disabled={loading}
          arrow={!loading}
          aria-describedby={step === 2 ? "quote-disclosure" : undefined}
        >
          {loading ? "Submitting…" : step === 2 ? "Get Free Quote" : "Continue"}
        </Button>
      </div>

      <p className="qf__help">Or speak to a moving expert directly:</p>
      <a
        href={telHref(phoneNumber)}
        className="qf__phone"
        onClick={() => trackEvent("phone_clicked", { link_location: "quote_form" })}
      >
        <Icon name="phone" /> {phoneNumber}
      </a>
    </form>
  );
}
