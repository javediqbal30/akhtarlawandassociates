import { Studio } from "sanity";
import config from "../sanity/sanity.config";

// Embedded Sanity Studio, served at /studio. Loaded lazily from App.jsx,
// so visitors to the public site never download the Studio code.
export default function StudioPage() {
  return (
    <div style={{ height: "100vh", maxHeight: "100dvh", overscrollBehavior: "none" }}>
      <meta name="robots" content="noindex, nofollow" />
      <Studio config={config} />
    </div>
  );
}
