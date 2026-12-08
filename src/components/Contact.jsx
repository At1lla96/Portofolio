import { useState } from "react";
import { site } from "../data/site.js";
import { ArrowUpRight, GithubIcon, Mail } from "./ui/Icons.jsx";
import PhoneReveal from "./ui/PhoneReveal.jsx";

const emptyForm = {
  name: "",
  email: "",
  project: "Landing page",
  budget: "$500–$1,500",
  message: "",
  company: "",
};

const projectTypes = [
  "Landing page",
  "Booking & web app",
  "Dashboard / MVP",
  "Fixes on an existing site",
  "Something else",
];

const budgets = ["Under $500", "$500–$1,500", "$1,500–$3,000", "$3,000+", "Not sure yet"];

const fieldClass =
  "w-full rounded-[11px] border border-line-strong bg-canvas px-3.5 py-3 text-[0.94rem] text-ink outline-none transition-colors placeholder:text-faint hover:border-ink/25 focus:border-accent";

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (form.company) return;

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project: ${form.project}`,
      `Budget: ${form.budget}`,
      "",
      form.message,
    ].join("\n");

    const key = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!key) {
      const href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Project enquiry — ${form.project}`,
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      setStatus({
        type: "note",
        message: `Your email app should open with the message ready. If nothing happens, send the same text to ${site.email}.`,
      });
      return;
    }

    setStatus({ type: "loading", message: "Sending…" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `Project enquiry — ${form.project}`,
          from_name: form.name,
          email: form.email,
          message: body,
          botcheck: "",
        }),
      });
      const data = await response.json();

      if (data.success) {
        setStatus({ type: "ok", message: "Message sent. You get a reply within 24 hours." });
        setForm(emptyForm);
      } else {
        setStatus({
          type: "error",
          message: `Sending failed. Email me directly at ${site.email}.`,
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: `Network error. Email me directly at ${site.email}.`,
      });
    }
  }

  return (
    <section id="contact" className="border-t border-line py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-[1fr_0.95fr] md:gap-16">
        <div>
          <p className="label">05 — Contact</p>
          <h2 className="mt-5 max-w-[15ch] text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] tracking-[-0.03em]">
            Have a project? Let&rsquo;s scope it.
          </h2>
          <p className="mt-5 max-w-[42ch] text-[1rem] leading-relaxed text-muted">
            Describe what the site or app has to do. You get a fixed quote within 24 hours, or an
            honest &ldquo;not my scope&rdquo; with a pointer to someone better suited.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.fiverr} target="_blank" rel="noreferrer" className="btn btn-solid">
              Hire me on Fiverr
              <span className="arrow-badge">
                <ArrowUpRight size={14} />
              </span>
            </a>
            <a href={`mailto:${site.email}`} className="btn btn-ghost">
              <Mail size={16} className="text-faint" />
              Email me
            </a>
          </div>

          <dl className="mt-11 space-y-3.5 border-t border-line pt-7 text-[0.9rem]">
            <div className="flex gap-4">
              <dt className="w-24 shrink-0 text-faint">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="link-underline">
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-24 shrink-0 text-faint">Phone</dt>
              <dd>
                <PhoneReveal />
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-24 shrink-0 text-faint">GitHub</dt>
              <dd>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1.5"
                >
                  <GithubIcon size={14} />
                  At1lla96
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-24 shrink-0 text-faint">Based in</dt>
              <dd className="text-muted">{site.location}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="card p-5 sm:p-7" noValidate={false}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <label htmlFor="name" className="mb-1.5 block text-[0.78rem] text-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={update}
                className={fieldClass}
                placeholder="Your name"
              />
            </div>

            <div className="sm:col-span-1">
              <label htmlFor="email" className="mb-1.5 block text-[0.78rem] text-muted">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={update}
                className={fieldClass}
                placeholder="you@company.com"
              />
            </div>

            <div className="sm:col-span-1">
              <label htmlFor="project" className="mb-1.5 block text-[0.78rem] text-muted">
                Project type
              </label>
              <select
                id="project"
                name="project"
                value={form.project}
                onChange={update}
                className={`${fieldClass} appearance-none bg-[length:12px] bg-[right_0.9rem_center] bg-no-repeat pr-9`}
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a79e96' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                }}
              >
                {projectTypes.map((type) => (
                  <option key={type} value={type} className="bg-canvas">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-1">
              <label htmlFor="budget" className="mb-1.5 block text-[0.78rem] text-muted">
                Budget
              </label>
              <select
                id="budget"
                name="budget"
                value={form.budget}
                onChange={update}
                className={`${fieldClass} appearance-none bg-[length:12px] bg-[right_0.9rem_center] bg-no-repeat pr-9`}
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a79e96' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                }}
              >
                {budgets.map((budget) => (
                  <option key={budget} value={budget} className="bg-canvas">
                    {budget}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-1.5 block text-[0.78rem] text-muted">
                What should it do?
              </label>
              <textarea
                id="message"
                name="message"
                required
                minLength={10}
                rows={5}
                value={form.message}
                onChange={update}
                className={`${fieldClass} resize-y`}
                placeholder="A booking page for a salon, with an admin panel and email confirmations."
              />
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={update}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-solid mt-5 w-full"
            disabled={status.type === "loading"}
          >
            Send the brief
            <span className="arrow-badge">
              <ArrowUpRight size={14} />
            </span>
          </button>

          <p
            role="status"
            aria-live="polite"
            className={`mt-3 min-h-[1.25rem] text-[0.8rem] leading-relaxed ${
              status.type === "error" ? "text-accent-hi" : "text-muted"
            }`}
          >
            {status.message}
          </p>

          <p className="mt-1 text-[0.72rem] leading-relaxed text-faint">
            No newsletter, no tracking pixels. Your details are used to answer this enquiry only.
          </p>
        </form>
      </div>
    </section>
  );
}
