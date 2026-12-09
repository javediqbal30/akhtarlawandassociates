import { useEffect, useRef } from "react";

let scriptPromise = null;

function loadInstagramScript() {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve) => {
    if (window.instgrm) {
      resolve(window.instgrm);
      return;
    }
    const existing = document.querySelector(
      'script[src="//www.instagram.com/embed.js"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(window.instgrm));
      return;
    }
    const script = document.createElement("script");
    script.src = "//www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => resolve(window.instgrm);
    document.body.appendChild(script);
  });
  return scriptPromise;
}

// Re-runs Instagram's own processor whenever embeds are added/changed,
// which is what actually turns the <blockquote> into the playable embed.
// Wrapped in a fixed-height frame with overflow hidden so every card in the
// grid matches, regardless of that particular reel's own video dimensions
// (Instagram sizes each embed to the source video's real aspect ratio).
export default function InstagramEmbed({ url, className = "", height = 460 }) {
  const ref = useRef(null);

  useEffect(() => {
    let cancelled = false;
    loadInstagramScript().then((instgrm) => {
      if (!cancelled && instgrm?.Embeds) instgrm.Embeds.process();
    });
    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <div
      className={`rounded-2xl overflow-hidden border border-forest/10 bg-white flex items-start justify-center ${className}`}
      style={{ height }}
    >
      <blockquote
        ref={ref}
        className="instagram-media"
        data-instgrm-permalink={`${url}?utm_source=ig_embed&utm_campaign=loading`}
        data-instgrm-version="14"
        style={{
          background: "#FFF",
          border: 0,
          margin: 0,
          maxWidth: 400,
          minWidth: 280,
          maxHeight: 500,
          width: "100%",
        }}
      />
    </div>
  );
}
