import { useState } from "react";

export default function HowToGuide() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="card guide-card">
      <button
        type="button"
        className="guide-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span>How to download your Instagram ZIP (JSON)</span>
        <span className="guide-toggle__icon">{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <ol className="guide-steps">
          <li>
            Open <strong>Instagram</strong> and go to{" "}
            <strong>Settings and activity</strong> →{" "}
            <strong>Accounts Center</strong>.
          </li>
          <li>
            Select <strong>Your information and permissions</strong> →{" "}
            <strong>Download your information</strong>.
          </li>
          <li>
            Click <strong>Download or transfer information</strong> and select
            your Instagram account.
          </li>
          <li>
            Choose <strong>Some of your information</strong> and check{" "}
            <strong>Followers and following</strong> under <em>Connections</em>.
          </li>
          <li>
            Select <strong>Download to device</strong> and set{" "}
            <strong>Format</strong> to <strong>JSON</strong> (HTML is not
            supported).
          </li>
          <li>
            Once Instagram notifies you, download the <code>.zip</code> file and
            drop it above.
          </li>
        </ol>
      )}
    </section>
  );
}
