"use client";
import { useState } from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/data/site";
import { validate, type ContactData, type Errors } from "@/lib/validation";
import Magnetic from "@/components/ui/Magnetic";
import Words from "@/components/ui/Words";

const fields = ["name", "email", "subject", "message"] as const;

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ type: "idle" | "sending" | "ok" | "error"; text?: string }>({ type: "idle" });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as unknown as ContactData;
    const found = validate(raw);
    setErrors(found);
    const first = fields.find((f) => found[f]);
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return; }
    setStatus({ type: "sending" });
    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) throw new Error("Contact form is not configured. Please email me directly.");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...raw, access_key: accessKey, subject: `Portfolio: ${raw.subject}`, replyto: raw.email, botcheck: false }),
      });
      const json = await res.json();
      const providerMessage = json.message || json.body?.message;
      if (!res.ok || json.success !== true) throw new Error(providerMessage || "Message could not be sent. Please email me directly.");
      form.reset();
      setStatus({ type: "ok", text: "Message sent. I'll reply by email." });
    } catch (err) {
      setStatus({ type: "error", text: err instanceof Error && err.message ? err.message : "Network error. Please email me directly." });
    }
  }

  const links = [
    { label: "Email", href: `mailto:${site.email}`, icon: <Mail size={16} /> },
    { label: "LinkedIn", href: site.linkedin, icon: <FaLinkedinIn /> },
    { label: "GitHub", href: site.github, icon: <SiGithub /> },
    { label: "Portfolio", href: site.url, icon: <ArrowUpRight size={16} /> },
  ];

  return (
    <section id="contact" className="contact section">
      <div className="contact-ring" aria-hidden><i /><i /><i /></div>
      <div className="wrap relative">
        <h2 className="display contact-title">
          <Words text="HAVE AN IDEA?" />
          <span className="mt-2 block text-muted"><Words text="LET'S BUILD SOMETHING EXTRAORDINARY." /></span>
        </h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <Magnetic><a className="big-cta" href={`mailto:${site.email}`}>Say<br />hello <ArrowUpRight /></a></Magnetic>
            <p className="mt-8 break-all text-lg">{site.email}</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {links.map((l) => <li key={l.label}><a className="btn" href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{l.icon}{l.label}</a></li>)}
            </ul>
          </div>
          <form onSubmit={submit} noValidate className="space-y-5" data-reveal>
            {fields.map((f) => {
              const props = {
                id: f, name: f, className: "field", "aria-invalid": !!errors[f], "aria-describedby": errors[f] ? `${f}-err` : undefined,
                autoComplete: f === "name" || f === "email" ? f : "off", required: true,
              };
              return (
                <div key={f}>
                  <label htmlFor={f} className="text-sm capitalize text-muted">{f}</label>
                  {f === "message" ? <textarea {...props} rows={4} /> : <input {...props} type={f === "email" ? "email" : "text"} />}
                  {errors[f] && <p id={`${f}-err`} className="mt-1 text-sm text-danger">{errors[f]}</p>}
                </div>
              );
            })}
            <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
            <button className="btn btn-solid" disabled={status.type === "sending"}>{status.type === "sending" ? "Sending…" : "Send message"} <ArrowUpRight size={16} /></button>
            <p role="status" className={status.type === "error" ? "text-danger" : "text-accent"}>{status.text}</p>
          </form>
        </div>
        <footer className="mt-24 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#home" className="flex items-center gap-1">Back to top <ArrowUp size={14} /></a>
        </footer>
      </div>
    </section>
  );
}
