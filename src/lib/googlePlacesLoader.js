let googlePromise = null;

export function loadGooglePlaces() {
  if (typeof window === "undefined") return;

  if (window.google?.maps?.places) {
    return Promise.resolve(window.google);
  }

  if (!googlePromise) {
    googlePromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places&v=weekly`;
      script.async = true;
      script.onload = () => resolve(window.google);
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  return googlePromise;
}
