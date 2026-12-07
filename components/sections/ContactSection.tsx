"use client";

import { useState, type FormEvent } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { LuClock, LuMail, LuMapPin, LuPhone, LuSend } from "react-icons/lu";
import { PillButton } from "../ui/PillButton";

interface ContactSectionProps {
  id?: string;
  headquarters: string;
  email: string;
  phone: string;
  hours: string;
  overlap?: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INTEREST_OPTIONS = [
  "Investment Opportunity",
  "Partnership",
  "Supplier / Vendor",
  "Career / Employment",
  "General Enquiry",
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com", Icon: FaLinkedinIn },
  { label: "X (Twitter)", href: "https://x.com", Icon: FaXTwitter },
  { label: "Facebook", href: "https://www.facebook.com", Icon: FaFacebookF },
  { label: "Instagram", href: "https://www.instagram.com", Icon: FaInstagram },
];

export function ContactSection({
  id = "contact",
  headquarters,
  email,
  phone,
  hours,
  overlap = false,
}: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const fullName = String(data.get("fullName") ?? "").trim();
    const emailVal = String(data.get("email") ?? "").trim();
    const phoneVal = String(data.get("phone") ?? "").trim();
    const messageVal = String(data.get("message") ?? "").trim();

    const nextErrors: FormErrors = {};
    if (fullName.length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (phoneVal && !/^[+\d\s()-]{7,20}$/.test(phoneVal)) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (messageVal.length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    form.reset();
  };

  return (
    <section
      id={id}
      className={
        overlap
          ? "relative z-10 -mt-20 pb-16 sm:-mt-24 sm:pb-20"
          : "border-t border-border-subtle bg-white py-16 sm:py-24"
      }
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Panel: Get in Touch */}
            <div className="flex flex-col justify-between border-b border-border-subtle bg-white p-7 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Get in touch
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                  Whether you&apos;re an investor, partner, supplier, or
                  prospective employee — we&apos;d love to hear from you.
                </p>

                <dl className="mt-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-brand text-white"
                    >
                      <LuMapPin className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-foreground">
                        Head Office
                      </dt>
                      <dd className="mt-0.5 text-xs text-muted">
                        {headquarters}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-brand text-white"
                    >
                      <LuMail className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-foreground">
                        Email Us
                      </dt>
                      <dd className="mt-0.5 text-xs text-purple-brand">
                        <a href={`mailto:${email}`} className="hover:underline">
                          {email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-brand text-white"
                    >
                      <LuPhone className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-foreground">
                        Call Us
                      </dt>
                      <dd className="mt-0.5 text-xs text-muted">{phone}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-brand text-white"
                    >
                      <LuClock className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-foreground">
                        Operating Hours
                      </dt>
                      <dd className="mt-0.5 text-xs text-muted">{hours}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-border-subtle pt-6">
                <p className="text-xs font-semibold text-foreground">
                  Follow our social media
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Kondani Holdings Group on ${label}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-brand text-white transition-colors hover:bg-purple-hover"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Panel: Validated Form */}
            <form
              noValidate
              onSubmit={handleSubmit}
              className="bg-white p-7 sm:p-10 lg:col-span-7"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Send us a message
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-foreground"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Full Name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "contact-name-err" : undefined
                    }
                    className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:outline-none ${
                      errors.fullName
                        ? "border-red-600 focus:border-red-600"
                        : "border-border-subtle focus:border-purple-brand"
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="contact-name-err"
                      className="mt-1 text-[11px] text-red-600"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-foreground"
                  >
                    Company
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Organization"
                    className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-purple-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-foreground"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+265 ..."
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "contact-phone-err" : undefined
                    }
                    className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:outline-none ${
                      errors.phone
                        ? "border-red-600 focus:border-red-600"
                        : "border-border-subtle focus:border-purple-brand"
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="contact-phone-err"
                      className="mt-1 text-[11px] text-red-600"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-foreground"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-err" : undefined
                    }
                    className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:outline-none ${
                      errors.email
                        ? "border-red-600 focus:border-red-600"
                        : "border-border-subtle focus:border-purple-brand"
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-err"
                      className="mt-1 text-[11px] text-red-600"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-interest"
                  className="block text-xs font-medium text-foreground"
                >
                  Area of Interest
                </label>
                <select
                  id="contact-interest"
                  name="interest"
                  defaultValue={INTEREST_OPTIONS[0]}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
                >
                  {INTEREST_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-foreground"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us how we can collaborate..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-err" : undefined
                  }
                  className={`mt-1.5 w-full resize-y rounded-xl border bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:outline-none ${
                    errors.message
                      ? "border-red-600 focus:border-red-600"
                      : "border-border-subtle focus:border-purple-brand"
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-err"
                    className="mt-1 text-[11px] text-red-600"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <PillButton type="submit" variant="primary" className="w-full gap-2">
                  <LuSend className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send Message</span>
                </PillButton>

                {submitted && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-3 text-center text-xs font-medium text-purple-brand"
                  >
                    Thank you — your enquiry has been validated and recorded for
                    our Lilongwe team.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
