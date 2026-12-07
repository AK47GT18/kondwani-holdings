"use client";

import { useRef, useState, type FormEvent } from "react";
import { LuArrowRight, LuUpload, LuX } from "react-icons/lu";
import { PillButton } from "../ui/PillButton";

interface CareerApplicationModalProps {
  roleTitle: string;
  subsidiary: string;
  location: string;
}

interface ApplicationErrors {
  applicantName?: string;
  applicantEmail?: string;
  applicantPhone?: string;
  cvFile?: string;
  coverLetterFile?: string;
  certificatesFiles?: string;
}

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const DOC_EXT_REGEX = /\.(pdf|doc|docx)$/i;
const CERT_EXT_REGEX = /\.(pdf|jpg|jpeg|png)$/i;

export function CareerApplicationModal({
  roleTitle,
  subsidiary,
  location,
}: CareerApplicationModalProps) {
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const openModal = () => {
    setErrors({});
    setSubmitted(false);
    formRef.current?.reset();
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("applicantName") ?? "").trim();
    const email = String(data.get("applicantEmail") ?? "").trim();
    const phone = String(data.get("applicantPhone") ?? "").trim();
    const cv = data.get("cvFile") as File | null;
    const coverLetter = data.get("coverLetterFile") as File | null;
    const certificates = data.getAll("certificatesFiles") as File[];

    const nextErrors: ApplicationErrors = {};

    if (name.length < 2) {
      nextErrors.applicantName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.applicantEmail = "Please enter a valid email address.";
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone)) {
      nextErrors.applicantPhone = "Please enter a valid phone number.";
    }

    if (!cv || cv.size === 0) {
      nextErrors.cvFile = "Please attach your CV / Resume (PDF, DOC, or DOCX).";
    } else if (!DOC_EXT_REGEX.test(cv.name)) {
      nextErrors.cvFile = "CV must be a PDF, DOC, or DOCX file.";
    } else if (cv.size > MAX_FILE_BYTES) {
      nextErrors.cvFile = "CV file size must be 5 MB or less.";
    }

    if (!coverLetter || coverLetter.size === 0) {
      nextErrors.coverLetterFile =
        "Please attach your Cover Letter (PDF, DOC, or DOCX).";
    } else if (!DOC_EXT_REGEX.test(coverLetter.name)) {
      nextErrors.coverLetterFile =
        "Cover Letter must be a PDF, DOC, or DOCX file.";
    } else if (coverLetter.size > MAX_FILE_BYTES) {
      nextErrors.coverLetterFile = "Cover Letter file size must be 5 MB or less.";
    }

    const validCerts = certificates.filter((f) => f && f.size > 0);
    if (validCerts.length === 0) {
      nextErrors.certificatesFiles =
        "Please attach at least one academic or professional certificate.";
    } else {
      for (const cert of validCerts) {
        if (!CERT_EXT_REGEX.test(cert.name)) {
          nextErrors.certificatesFiles =
            "Certificates must be PDF, JPG, or PNG files.";
          break;
        }
        if (cert.size > MAX_FILE_BYTES) {
          nextErrors.certificatesFiles =
            "Each certificate file must be 5 MB or less.";
          break;
        }
      }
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
    <>
      <button
        type="button"
        onClick={openModal}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-purple-brand px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-purple-hover"
      >
        <span>Apply for This Role</span>
        <LuArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="apply-modal-title"
        className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-3xl border border-border-subtle bg-white p-0 text-foreground shadow-2xl backdrop:bg-purple-deep/65 backdrop:backdrop-blur-xs"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold text-purple-brand">
              {subsidiary} · {location}
            </p>
            <h2
              id="apply-modal-title"
              className="mt-1 text-xl font-semibold tracking-tight text-foreground"
            >
              Apply: {roleTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeModal}
            aria-label="Close application form"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-purple-tint hover:text-purple-brand"
          >
            <LuX className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          className="space-y-4 p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="apply-name"
                className="block text-xs font-medium text-foreground"
              >
                Full Name *
              </label>
              <input
                id="apply-name"
                name="applicantName"
                type="text"
                required
                autoComplete="name"
                placeholder="Chisomo Banda"
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
              />
              {errors.applicantName && (
                <p className="mt-1 text-[11px] text-red-600">
                  {errors.applicantName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="apply-phone"
                className="block text-xs font-medium text-foreground"
              >
                Phone Number *
              </label>
              <input
                id="apply-phone"
                name="applicantPhone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+265 ..."
                className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
              />
              {errors.applicantPhone && (
                <p className="mt-1 text-[11px] text-red-600">
                  {errors.applicantPhone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="apply-email"
              className="block text-xs font-medium text-foreground"
            >
              Email Address *
            </label>
            <input
              id="apply-email"
              name="applicantEmail"
              type="email"
              required
              autoComplete="email"
              placeholder="name@example.com"
              className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
            />
            {errors.applicantEmail && (
              <p className="mt-1 text-[11px] text-red-600">
                {errors.applicantEmail}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="apply-cv"
              className="block text-xs font-medium text-foreground"
            >
              CV / Resume * (PDF, DOC, DOCX · Max 5 MB)
            </label>
            <input
              id="apply-cv"
              name="cvFile"
              type="file"
              accept=".pdf,.doc,.docx"
              required
              className="mt-1.5 block w-full cursor-pointer rounded-xl border border-border-subtle bg-white px-3 py-2 text-xs text-muted file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-purple-tint file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-purple-brand"
            />
            {errors.cvFile && (
              <p className="mt-1 text-[11px] text-red-600">{errors.cvFile}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="apply-cover"
              className="block text-xs font-medium text-foreground"
            >
              Cover Letter * (PDF, DOC, DOCX · Max 5 MB)
            </label>
            <input
              id="apply-cover"
              name="coverLetterFile"
              type="file"
              accept=".pdf,.doc,.docx"
              required
              className="mt-1.5 block w-full cursor-pointer rounded-xl border border-border-subtle bg-white px-3 py-2 text-xs text-muted file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-purple-tint file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-purple-brand"
            />
            {errors.coverLetterFile && (
              <p className="mt-1 text-[11px] text-red-600">
                {errors.coverLetterFile}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="apply-certs"
              className="block text-xs font-medium text-foreground"
            >
              Academic &amp; Professional Certificates * (PDF, JPG, PNG ·
              Multiple allowed)
            </label>
            <input
              id="apply-certs"
              name="certificatesFiles"
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png"
              required
              className="mt-1.5 block w-full cursor-pointer rounded-xl border border-border-subtle bg-white px-3 py-2 text-xs text-muted file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-purple-tint file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-purple-brand"
            />
            {errors.certificatesFiles && (
              <p className="mt-1 text-[11px] text-red-600">
                {errors.certificatesFiles}
              </p>
            )}
          </div>

          <div className="pt-2">
            <PillButton type="submit" variant="primary" className="w-full gap-2">
              <LuUpload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Submit Application</span>
            </PillButton>

            {submitted && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 text-center text-xs font-medium text-purple-brand"
              >
                Application received! Our HR team in Lilongwe will review your
                CV, cover letter, and certificates.
              </p>
            )}
          </div>
        </form>
      </dialog>
    </>
  );
}
