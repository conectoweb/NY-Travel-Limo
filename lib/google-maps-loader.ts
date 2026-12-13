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
    initNYTLGooglePlaces?: () => void;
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
    console.error("Google Places: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is missing.");
    return Promise.resolve(null);
  }

  if (window.google?.maps?.places?.AutocompleteSuggestion) {
    return Promise.resolve(window.google.maps.places);
  }

  if (loadPromise) {
    return loadPromise;
  }

  const attempt = new Promise<GooglePlacesNamespace | null>((resolve) => {
    let finished = false;
    let script: HTMLScriptElement | null = null;

    const timeout = window.setTimeout(() => {
      console.error("Google Places: loading timed out.");
      complete(null);
    }, 15000);

    function complete(lib: GooglePlacesNamespace | null) {
      if (finished) return;
      finished = true;

      window.clearTimeout(timeout);
      delete window.initNYTLGooglePlaces;

      if (!lib && script) {
        script.remove();
      }

      resolve(lib);
    }

    async function getPlacesLibrary() {
      try {
        if (window.google?.maps?.places?.AutocompleteSuggestion) {
          complete(window.google.maps.places);
          return;
        }

        if (!window.google?.maps?.importLibrary) {
          console.error("Google Places: importLibrary is unavailable.");
          complete(null);
          return;
        }

        const lib = (await window.google.maps.importLibrary(
          "places",
        )) as GooglePlacesNamespace;

        if (!lib?.AutocompleteSuggestion) {
          console.error("Google Places: AutocompleteSuggestion is unavailable.");
          complete(null);
          return;
        }

        complete(lib);
      } catch (error) {
        console.error(
          "Google Places: could not load the library.",
          error instanceof Error ? error.message : "Unknown error",
        );
        complete(null);
      }
    }

    // If Maps was loaded elsewhere and is already ready, reuse it.
    if (window.google?.maps?.importLibrary) {
      void getPlacesLibrary();
      return;
    }

    // Google calls this function when Maps has finished loading.
    window.initNYTLGooglePlaces = () => {
      void getPlacesLibrary();
    };

    script = document.createElement("script");
    script.src =
      `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}` +
      "&loading=async&callback=initNYTLGooglePlaces";
    script.async = true;
    script.dataset.googlePlacesLoader = "true";

    script.addEventListener(
      "error",
      () => {
        console.error("Google Places: could not load the Maps script.");
        complete(null);
      },
      { once: true },
    );

    document.head.appendChild(script);
  });

  loadPromise = attempt;

  // Permit a later attempt if loading failed.
  void attempt.then((lib) => {
    if (!lib && loadPromise === attempt) {
      loadPromise = null;
    }
  });

  return attempt;
}
