import { useState } from "react";
import { site } from "../../data/site.js";

export default function PhoneReveal({ className = "" }) {
  const [shown, setShown] = useState(false);

  if (shown) {
    return (
      <a href={`tel:${site.phone}`} className={`link-underline ${className}`}>
        {site.phoneDisplay}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setShown(true)}
      className={`cursor-pointer text-left text-muted underline decoration-dotted underline-offset-4 transition-colors hover:text-ink ${className}`}
    >
      Show phone number
    </button>
  );
}
