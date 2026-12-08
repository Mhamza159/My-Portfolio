import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast, ToastContainer } from "react-toastify";
import { personalData } from "../data/personal";
import { SectionHeader } from "../components/SectionHeader";
import { LocalTime } from "../components/LocalTime";
import { Button } from "../components/Button";

const INITIAL_FORM = {
  user_name: "",
  user_email: "",
  subject: "",
  message: "",
};

const validateForm = (values) => {
  const errors = {};
  if (!values.user_name.trim()) errors.user_name = "Please enter your name.";
  if (!values.user_email.trim()) {
    errors.user_email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.user_email.trim())) {
    errors.user_email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Please add a short subject.";
  if (values.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters.";
  }
  return errors;
};

export const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      toast("Email copied", {
        position: "bottom-right",
        autoClose: 2200,
        hideProgressBar: true,
        closeButton: false,
      });
    } catch {
      toast("Copy failed — use mailto link", {
        position: "bottom-right",
        autoClose: 2500,
        hideProgressBar: true,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await emailjs.sendForm(
        personalData.emailjs.serviceId,
        personalData.emailjs.templateId,
        formRef.current,
        personalData.emailjs.publicKey
      );
      toast("Message sent", {
        position: "bottom-right",
        autoClose: 2800,
        hideProgressBar: true,
        closeButton: false,
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch {
      toast("Unable to send — email directly", {
        position: "bottom-right",
        autoClose: 3500,
        hideProgressBar: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const quickLinks = [
    {
      label: "GitHub",
      href: personalData.socials.github,
      arrow: "↗",
      external: true,
    },
    {
      label: "LinkedIn",
      href: personalData.socials.linkedin,
      arrow: "↗",
      external: true,
    },
    {
      label: "Download CV",
      href: personalData.resumeUrl,
      arrow: "↓",
      download: personalData.resumeFilename,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-28 md:py-36 theme-surface"
    >
      <ToastContainer className="editorial-toast-container" />

      <div className="editorial-container">
        <SectionHeader
          number="05"
          label="Contact"
          title="Have a project in mind? Let's talk."
          emphasis="talk."
          headingId="contact-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Direct email, links, availability */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2">
              Direct email (click to copy)
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="font-serif text-[1.65rem] sm:text-[2rem] leading-tight text-ink hover:text-accent editorial-link-always text-left break-all cursor-pointer mb-8 transition-colors duration-200"
            >
              {personalData.email}
            </button>

            {/* Full-width link rows */}
            <div className="border-t border-line mb-8">
              {quickLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  download={item.download}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group py-4 border-b border-line flex items-center justify-between font-sans text-[15px] text-ink hover:text-accent transition-colors duration-150 min-h-[44px]"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`font-mono text-sm text-ink-muted group-hover:text-accent transition-transform duration-200 ${
                      item.arrow === "↓"
                        ? "group-hover:translate-y-[3px]"
                        : "group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                    }`}
                  >
                    {item.arrow}
                  </span>
                </a>
              ))}
            </div>

            {/* Availability & local time */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12px] text-ink-muted">
              <span className="inline-flex items-center gap-2 text-ink">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-ok" />
                <span>{personalData.availability.status}</span>
              </span>
              <span aria-hidden="true">·</span>
              <LocalTime />
            </div>
          </div>

          {/* Right column: Underline-only editorial form */}
          <div className="lg:col-span-7">
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="user_name"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2"
                  >
                    01 Your name
                  </label>
                  <input
                    id="user_name"
                    name="user_name"
                    type="text"
                    value={formData.user_name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    aria-invalid={Boolean(errors.user_name)}
                    className="w-full bg-transparent border-b border-line focus:border-ink py-2.5 font-sans text-base text-ink placeholder:text-ink-muted/60 focus:outline-none transition-colors"
                  />
                  {errors.user_name && (
                    <p role="alert" className="mt-1.5 font-mono text-[12px] text-accent">
                      {errors.user_name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="user_email"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2"
                  >
                    02 Email
                  </label>
                  <input
                    id="user_email"
                    name="user_email"
                    type="email"
                    value={formData.user_email}
                    onChange={handleChange}
                    placeholder="jane@studio.com"
                    aria-invalid={Boolean(errors.user_email)}
                    className="w-full bg-transparent border-b border-line focus:border-ink py-2.5 font-sans text-base text-ink placeholder:text-ink-muted/60 focus:outline-none transition-colors"
                  />
                  {errors.user_email && (
                    <p role="alert" className="mt-1.5 font-mono text-[12px] text-accent">
                      {errors.user_email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2"
                >
                  03 Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Full-stack web application"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full bg-transparent border-b border-line focus:border-ink py-2.5 font-sans text-base text-ink placeholder:text-ink-muted/60 focus:outline-none transition-colors"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 font-mono text-[12px] text-accent">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2"
                >
                  04 Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share scope, timeline, or role details..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full bg-transparent border-b border-line focus:border-ink py-2.5 font-sans text-base text-ink placeholder:text-ink-muted/60 focus:outline-none transition-colors resize-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 font-mono text-[12px] text-accent">
                    {errors.message}
                  </p>
                )}
              </div>

              <div>
                <Button
                  type="submit"
                  variant="primary"
                  arrow={loading ? null : "right"}
                  disabled={loading}
                  className="disabled:opacity-60"
                >
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-3.5 h-3.5 rounded-full border-2 border-paper border-t-transparent animate-spin"
                      />
                      <span>Sending…</span>
                    </span>
                  ) : (
                    "Send message"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
