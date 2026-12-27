"use client";

import { useEffect, useRef, useState, type Ref } from "react";
import { trackZipNotRecognized } from "@/lib/analytics";

interface ZipSuggestion {
  zip: string;
  region: string;
}

interface ZipCompletionFieldProps {
  id: string;
  label: string;
  fieldName: "pickup" | "dest";
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  inputRef: Ref<HTMLInputElement>;
  error?: string;
}

const prefixCache = new Map<string, ZipSuggestion[]>();

export function ZipCompletionField({
  id, label, fieldName, value, onChange, onBlur, inputRef, error,
}: ZipCompletionFieldProps) {
  const prefix = value.slice(0, 3);
  const [result, setResult] = useState<{ prefix: string; rows: ZipSuggestion[] | null }>();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const lastUnrecognized = useRef("");

  useEffect(() => {
    if (prefix.length !== 3) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        let rows = prefixCache.get(prefix);
        if (!rows) {
          const response = await fetch(`/api/zip-suggestions?prefix=${prefix}`, { signal: controller.signal });
          if (!response.ok) throw new Error("ZIP lookup failed");
          const data: { suggestions: ZipSuggestion[] } = await response.json();
          rows = data.suggestions;
          prefixCache.set(prefix, rows);
        }
        if (!controller.signal.aborted) setResult({ prefix, rows });
      } catch {
        if (!controller.signal.aborted) setResult({ prefix, rows: null });
      }
    }, 250);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [prefix]);

  const rows = result?.prefix === prefix ? result.rows : undefined;
  const matches = rows?.filter(({ zip }) => zip.startsWith(value)).slice(0, 5) ?? [];
  const showList = open && value.length < 5 && matches.length > 0;
  const complete = value.length === 5;
  const region = complete ? matches[0]?.region : undefined;
  const unknown = complete && !!rows && !region;
  const unverified = unknown || (complete && rows === null);

  useEffect(() => {
    if (unknown && lastUnrecognized.current !== value) {
      lastUnrecognized.current = value;
      trackZipNotRecognized({ field_name: fieldName, zip: value, suggestion_count: 0 });
    }
  }, [fieldName, unknown, value]);

  useEffect(() => {
    if (showList && activeIndex >= 0) {
      document.getElementById(id + "-option-" + activeIndex)?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, id, showList]);

  function select(zip: string) {
    onChange(zip);
    setActiveIndex(-1);
    setOpen(false);
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="zip">
        <div className="zip-input">
          <input
            name={fieldName}
            required
            id={id}
            ref={inputRef}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={showList}
            aria-controls={showList ? `${id}-options` : undefined}
            aria-activedescendant={showList && activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined}
            aria-invalid={!!error}
            aria-describedby={`${id}-status`}
            placeholder={fieldName === "pickup" ? "90210" : "75201"}
            autoComplete="off"
            inputMode="numeric"
            maxLength={5}
            value={value}
            onFocus={() => setOpen(true)}
            onBlur={() => {
              setOpen(false);
              setActiveIndex(-1);
              onBlur();
            }}
            onChange={(event) => {
              onChange(event.target.value.replace(/\D/g, "").slice(0, 5));
              setOpen(true);
              setActiveIndex(-1);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && showList) {
                event.preventDefault();
                setOpen(false);
                setActiveIndex(-1);
              } else if (matches.length && !complete && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
                event.preventDefault();
                setOpen(true);
                const last = matches.length - 1;
                if (event.key === "ArrowDown") {
                  setActiveIndex(Math.min(activeIndex + 1, last));
                } else {
                  setActiveIndex(activeIndex < 0 ? last : Math.max(activeIndex - 1, 0));
                }
              } else if (event.key === "Enter" && showList && matches[activeIndex]) {
                event.preventDefault();
                select(matches[activeIndex].zip);
              }
            }}
          />
          {showList && (
            <ul className="zip-options" id={`${id}-options`} role="listbox" aria-label={label}>
              {matches.map(({ zip, region }, index) => (
                <li
                  key={zip}
                  id={`${id}-option-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => select(zip)}
                >
                  <strong>{zip}</strong> {region}
                </li>
              ))}
            </ul>
          )}
        </div>
        <span id={`${id}-status`} role="status" className={error ? "field__error" : "zip-status"} hidden={!error && !complete}>
          {error || region || (unverified ? "We couldn’t verify this ZIP. You can still continue." : "")}
        </span>
      </div>
    </div>
  );
}
