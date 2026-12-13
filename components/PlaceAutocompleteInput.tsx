"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  type GoogleAutocompletePrediction,
  type GooglePlacesNamespace,
  loadGooglePlacesLibrary,
} from "@/lib/google-maps-loader";

export type PlaceSelectionMethod = "google" | "manual";

export type PlaceSelectionChange = {
  address: string;
  placeId: string;
  selectionMethod: PlaceSelectionMethod;
};

type SuggestionItem = {
  placeId: string;
  fullText: string;
  mainText: string;
  secondaryText: string;
  prediction: GoogleAutocompletePrediction;
};

// Bias suggestions toward New York / New Jersey without excluding regional destinations
// such as Washington DC, Philadelphia, or Atlantic City.
const NY_NJ_LOCATION_BIAS = {
  center: { lat: 40.7128, lng: -74.006 },
  radius: 50000,
};

export default function PlaceAutocompleteInput({
  id,
  name,
  value,
  onValueChange,
  placeholder,
  autoComplete,
  required = false,
  minLength = 3,
  maxLength = 200,
  className,
  invalid = false,
  describedBy,
}: {
  id: string;
  name: string;
  value: string;
  onValueChange: (change: PlaceSelectionChange) => void;
  placeholder: string;
  autoComplete?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  className: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const placesLibRef = useRef<GooglePlacesNamespace | null>(null);
  const sessionTokenRef = useRef<unknown>(null);
  const requestSeqRef = useRef(0);

  const [suggestions, setSuggestions] = useState<SuggestionItem[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    let mounted = true;
    loadGooglePlacesLibrary().then((lib) => {
      if (!mounted) return;
      if (!lib) {
        console.error("Google Places: library is not available.");
        return;
      }

      console.info("Google Places: library loaded.");
      placesLibRef.current = lib;
      sessionTokenRef.current = new lib.AutocompleteSessionToken();
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent | TouchEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, []);

  async function fetchSuggestions(query: string) {
    const lib = placesLibRef.current;
    const trimmed = query.trim();
    if (!lib || trimmed.length < 3) {
      setSuggestions([]);
      setOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (!sessionTokenRef.current) {
      sessionTokenRef.current = new lib.AutocompleteSessionToken();
    }

    const currentSeq = ++requestSeqRef.current;
    try {
      const response = await lib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
        input: trimmed,
        sessionToken: sessionTokenRef.current,
        locationBias: NY_NJ_LOCATION_BIAS,
        includedRegionCodes: ["us"],
      });

      if (currentSeq !== requestSeqRef.current) return;

      const items: SuggestionItem[] = [];
      for (const entry of response?.suggestions ?? []) {
        const pred = entry.placePrediction;
        if (!pred || !pred.placeId) continue;
        const fullText = pred.text?.toString() ?? "";
        const mainText = pred.mainText?.toString() || fullText;
        const secondaryText = pred.secondaryText?.toString() || "";
        if (!fullText) continue;
        items.push({
          placeId: pred.placeId,
          fullText,
          mainText,
          secondaryText,
          prediction: pred,
        });
      }

      setSuggestions(items);
      setOpen(items.length > 0);
      setActiveIndex(-1);
    } catch (error) {
      console.error(
        "Google Places: autocomplete request failed.",
        error instanceof Error ? error.message : "Unknown error"
      );

      if (currentSeq !== requestSeqRef.current) return;
      setSuggestions([]);
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleInputChange(nextValue: string) {
    // Editing text clears any previously selected Place ID and marks the entry as manual.
    onValueChange({
      address: nextValue,
      placeId: "",
      selectionMethod: "manual",
    });

    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!placesLibRef.current || nextValue.trim().length < 3) {
      setSuggestions([]);
      setOpen(false);
      setActiveIndex(-1);
      return;
    }

    debounceRef.current = setTimeout(() => {
      void fetchSuggestions(nextValue);
    }, 250);
  }

  async function selectSuggestion(item: SuggestionItem) {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setOpen(false);
    setSuggestions([]);
    setActiveIndex(-1);

    let resolvedAddress = item.fullText;
    let resolvedPlaceId = item.placeId;

    try {
      if (item.prediction.toPlace) {
        const placeResult = await item.prediction.toPlace().fetchFields({
          fields: ["id", "displayName", "formattedAddress"],
        });
        const place = placeResult?.place;
        if (place?.id) resolvedPlaceId = place.id;
        if (place?.formattedAddress) {
          resolvedAddress =
            place.displayName &&
              !place.formattedAddress.toLowerCase().includes(place.displayName.toLowerCase())
              ? `${place.displayName}, ${place.formattedAddress}`
              : place.formattedAddress;
        }
      }
    } catch {
      // Fall back to prediction text and placeId if Place Details fetch fails.
    }

    if (placesLibRef.current) {
      sessionTokenRef.current = new placesLibRef.current.AutocompleteSessionToken();
    }

    onValueChange({
      address: resolvedAddress.slice(0, maxLength),
      placeId: resolvedPlaceId,
      selectionMethod: "google",
    });
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || suggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1 < suggestions.length ? prev + 1 : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (event.key === "Enter" && activeIndex >= 0 && suggestions[activeIndex]) {
      event.preventDefault();
      void selectSuggestion(suggestions[activeIndex]);
    } else if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  const activeDescendant =
    open && activeIndex >= 0 && suggestions[activeIndex]
      ? `${listboxId}-option-${activeIndex}`
      : undefined;

  return (
    <div className="relative" ref={containerRef}>
      <input
        id={id}
        name={name}
        value={value}
        onChange={(event) => handleInputChange(event.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => {
          if (suggestions.length > 0) setOpen(true);
        }}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={activeDescendant}
        required={required}
        minLength={minLength}
        maxLength={maxLength}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={className}
      />
      {open && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-40 mt-1 overflow-hidden rounded-lg border border-brand-text/20 bg-white shadow-lg">
          <ul
            id={listboxId}
            role="listbox"
            aria-label="Address suggestions"
            className="max-h-64 divide-y divide-brand-text/10 overflow-y-auto"
          >
            {suggestions.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <li
                  key={item.placeId}
                  id={`${listboxId}-option-${index}`}
                  role="option"
                  aria-selected={isActive}
                  onMouseDown={(event) => {
                    // Prevent input blur before selection completes.
                    event.preventDefault();
                    void selectSuggestion(item);
                  }}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`cursor-pointer px-3 py-2.5 text-sm transition-colors ${isActive
                    ? "bg-brand-soft text-brand-dark"
                    : "bg-white text-brand-text hover:bg-brand-soft/60"
                    }`}
                >
                  <span className="block font-semibold text-brand-dark">{item.mainText}</span>
                  {item.secondaryText && (
                    <span className="block text-xs text-brand-muted">{item.secondaryText}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-end border-t border-brand-text/10 bg-brand-soft/40 px-3 py-1.5 text-[11px] font-medium text-brand-muted">
            Powered by Google
          </div>
        </div>
      )}
    </div>
  );
}
