import { useState } from "react";
import emailjs from "emailjs-com";
import { profile } from "../../data/profile";
import { Reveal } from "../ui/Reveal";
import { PitchLines } from "../ui/PitchLines";

// EmailJS keys come from .env (VITE_SERVICE_ID, VITE_TEMPLATE_ID, VITE_PUBLIC_KEY). Never hard-code them.
const empty = { name: "", email: "", message: "" };

const inputCls =
  "w-full rounded-md border border-chalk/20 bg-asphalt px-4 py-3 text-chalk placeholder:text-chalk-dim/70 transition focus:border-pitch focus:outline-none focus:ring-2 focus:ring-pitch/30";

const Field = ({ id, label, children }) => (
  <div>
    <label htmlFor={id} className="mb-2 block font-sub text-sm font-bold uppercase tracking-wider text-chalk">
      {label}
    </label>
    {children}
  </div>
);

export const Contact = () => {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_PUBLIC_KEY
      )
      .then(() => {
        setStatus("sent");
        setForm(empty);
      })
      .catch((err) => {
        // EmailJS rejects with { status, text }: log it so failures are diagnosable.
        console.error("EmailJS send failed:", err?.status, err?.text ?? err);
        setStatus("error");
      });
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(60%_50%_at_50%_0%,rgb(0_255_135/0.10),transparent)]" />
      <PitchLines variant="box" className="pointer-events-none absolute left-1/2 top-0 w-[900px] max-w-none -translate-x-1/2 text-chalk" opacity={0.07} />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="font-sub text-xs font-bold uppercase tracking-[0.3em] text-sunset md:text-sm">
            <span aria-hidden="true" className="mr-2 inline-block h-[2px] w-6 translate-y-[-4px] bg-sunset align-middle" />
            Final Whistle · Contact
          </p>
          <h2 id="contact-title" className="mt-3 font-display text-6xl uppercase leading-[0.88] text-chalk md:text-8xl">
            Let’s build something.
            <span className="block text-pitch">Sign me.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-chalk-dim">
            Hiring for AI, ML platform, forward-deployed or new-grad software roles? Send a message or reach me directly.
          </p>
          <ul className="mt-8 space-y-3 font-sub text-lg">
            <li>
              <a href={`mailto:${profile.email}`} className="text-chalk underline decoration-pitch decoration-2 underline-offset-4 hover:text-pitch">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-chalk hover:text-pitch">
                LinkedIn <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="text-chalk hover:text-pitch">
                GitHub <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal from="right">
          <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-chalk/10 bg-asphalt-2/90 p-6 md:p-8">
            <Field id="name" label="Name">
              <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={update("name")} className={inputCls} placeholder="Your name" />
            </Field>
            <Field id="email" label="Email">
              <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update("email")} className={inputCls} placeholder="you@company.com" />
            </Field>
            <Field id="message" label="Message">
              <textarea id="message" name="message" rows={5} required value={form.message} onChange={update("message")} className={inputCls} placeholder="The role, the team, the problem…" />
            </Field>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-md bg-pitch px-6 py-3.5 font-sub font-bold uppercase tracking-wider text-asphalt transition hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-6px_rgb(0_255_135/0.6)] disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
              {status === "sent" && <span className="text-pitch">Message sent. Thanks, I’ll get back to you soon.</span>}
              {status === "error" && (
                <span className="text-sunset">
                  Something went wrong. Please email me at {profile.email} instead.
                </span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
};
