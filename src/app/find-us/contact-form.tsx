"use client";

import type { FormEvent } from "react";

const inbox = "orders@akarabakery.co.uk";

function openMessageDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const subject = `Website message from ${fields.get("name")}`;
  const body = [`Name: ${fields.get("name")}`, `Email: ${fields.get("email")}`, "", fields.get("message")].join("\r\n");
  window.location.href = `mailto:${inbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  return (
    <section className="contact-form-section" id="contact-form" aria-labelledby="contact-form-heading">
      <div className="contact-form-intro">
        <h2 id="contact-form-heading">Send us a note</h2>
        <address>
          <a href="tel:+441412374414">0141 237 4414</a>
          <a href="https://www.instagram.com/akarabakery/">Instagram @akarabakery</a>
        </address>
        <p>Have a question about our bakes, custom cakes or monthly specials? Drop us a line below.</p>
      </div>
      <form className="contact-form enquiry-form" action={`mailto:${inbox}`} method="post" encType="text/plain" aria-describedby="contact-form-note" onSubmit={openMessageDraft}>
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
          <textarea id="contact-message" name="message" rows={5} required maxLength={1500} />
        </label>
        <button className="contact-form-submit enquiry-wide" type="submit">
          Send message
        </button>
        <p className="enquiry-wide enquiry-note" id="contact-form-note">This opens a draft in your email app. Send it there or email <a href={`mailto:${inbox}`}>{inbox}</a> directly.</p>
      </form>
    </section>
  );
}
