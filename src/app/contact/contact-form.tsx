"use client";

import { useState } from "react";

export default function ContactForm() {
  const [attempted, setAttempted] = useState(false);

  return (
    <section className="contact-form-section" id="contact-form" aria-labelledby="contact-form-heading">
      <div className="contact-form-intro">
        <h2 id="contact-form-heading">Send us a note</h2>
        <p>Have a question or something special in mind? We’d love to hear from you.</p>
      </div>
      <form className="contact-form enquiry-form" aria-describedby="contact-form-note" onSubmit={(event) => {
        event.preventDefault();
        setAttempted(true);
      }}>
        <label>
          <span>Name <b aria-hidden="true">*</b></span>
          <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          <span>Email <b aria-hidden="true">*</b></span>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
        <label className="enquiry-wide">
          <span>Message <b aria-hidden="true">*</b></span>
          <textarea id="contact-message" name="message" rows={5} required maxLength={5000} />
        </label>
        <button className="contact-form-submit enquiry-wide" type="submit">
          Send message <span aria-hidden="true">→</span>
        </button>
        <p className="enquiry-wide enquiry-note" id="contact-form-note">Online enquiries are coming soon. For now, please email <a href="mailto:orders@akarabakery.co.uk">orders@akarabakery.co.uk</a>.</p>
        <p className="enquiry-wide contact-form-status" role="status" hidden={!attempted}>{attempted ? "Your message has not been sent. Please email us directly while online enquiries are being set up." : ""}</p>
      </form>
    </section>
  );
}
