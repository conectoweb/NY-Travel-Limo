export type GoogleAutocompletePrediction = {
  placeId: string;
  text: { toString: () => string };
  mainText?: { toString: () => string };
  secondaryText?: { toString: () => string };
  toPlace?: () => {
    fetchFields: (options: { fields: string[] }) => Promise<{
      place: {
        id?: string;
        displayName?: string;
        formattedAddress?: string;
      };
    }>;
  };
};

export type GooglePlacesNamespace = {
  AutocompleteSessionToken: new () => unknown;
  AutocompleteSuggestion: {
    fetchAutocompleteSuggestions: (request: {
      input: string;
      sessionToken?: unknown;
      locationBias?: { center: { lat: number; lng: number }; radius: number };
      includedRegionCodes?: string[];
    }) => Promise<{
      suggestions: Array<{ placePrediction?: GoogleAutocompletePrediction }>;
    }>;
  };
};

declare global {
  interface Window {
    google?: {
      maps?: {
        importLibrary?: (name: string) => Promise<unknown>;
        places?: GooglePlacesNamespace;
      };
    };
  }
}

let loadPromise: Promise<GooglePlacesNamespace | null> | null = null;

export function loadGooglePlacesLibrary(): Promise<GooglePlacesNamespace | null> {
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim();
  if (!apiKey) {
    console.error(
      "Google Places: falta NEXT_PUBLIC_GOOGLE_MAPS_API_KEY."
    );
    return Promise.resolve(null);
  }

  if (window.google?.maps?.places?.AutocompleteSuggestion) {
    return Promise.resolve(window.google.maps.places);
  }

  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = new Promise<GooglePlacesNamespace | null>((resolve) => {
    const finish = async () => {
      try {
        if (window.google?.maps?.places?.AutocompleteSuggestion) {
          resolve(window.google.maps.places);
          return;
        }
        if (window.google?.maps?.importLibrary) {
          const lib = (await window.google.maps.importLibrary("places")) as GooglePlacesNamespace;
          resolve(lib?.AutocompleteSuggestion ? lib : null);
          return;
        }
        resolve(null);
      } catch (error) {
        console.error(
          "Google Places: could not load the library.",
          error instanceof Error ? error.message : "Unknown error"
        );
        resolve(null);
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-google-places-loader="true"]',
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => void finish(), { once: true });
      existingScript.addEventListener("error", () => resolve(null), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&loading=async`;
    script.async = true;
    script.defer = true;
    script.dataset.googlePlacesLoader = "true";
    script.addEventListener("load", () => void finish(), { once: true });
    script.addEventListener(
      "error",
      () => {
        console.error("Google Places: no se pudo cargar el script de Maps.");
        resolve(null);
      },
      { once: true }
    );
    document.head.appendChild(script);
  });

  return loadPromise;
}
