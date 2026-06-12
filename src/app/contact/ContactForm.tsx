"use client";

import { useState, ChangeEvent } from "react";
import GradientButton from "@/components/ui/GradientButton";

const SERVICES = [
  "Social Media Management",
  "Content Creation",
  "Photography and Videography",
  "Google Ads Management",
  "Marketing Strategy Retainer",
  "Brand Development",
  "Not sure yet",
];

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

const EMPTY: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

const BASE_INPUT =
  "w-full rounded-[8px] px-4 py-3 text-white text-sm transition-colors duration-150 " +
  "placeholder:text-silver/30 focus:outline-none focus:border-[#A02192]";

const inputStyle = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.1)",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState(false);

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    // NEEDS COPY: Wire up to a form submission API or service
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <p className="text-white font-bold text-xl">Message sent.</p>
        <p className="text-silver/60 text-sm leading-relaxed">
          We will be in touch within one business day.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <input
        type="text"
        name="name"
        placeholder="Your name"
        value={form.name}
        onChange={onChange}
        autoComplete="name"
        className={BASE_INPUT}
        style={inputStyle}
      />

      <input
        type="email"
        name="email"
        placeholder="Email address"
        value={form.email}
        onChange={onChange}
        autoComplete="email"
        className={BASE_INPUT}
        style={inputStyle}
      />

      <input
        type="text"
        name="company"
        placeholder="Company or brand name"
        value={form.company}
        onChange={onChange}
        autoComplete="organization"
        className={BASE_INPUT}
        style={inputStyle}
      />

      {/* Select with custom chevron */}
      <div className="relative">
        <select
          name="service"
          value={form.service}
          onChange={onChange}
          className={`${BASE_INPUT} appearance-none pr-10 cursor-pointer`}
          style={{
            ...inputStyle,
            color: form.service ? "white" : "rgba(200,200,220,0.3)",
          }}
        >
          <option value="" disabled style={{ background: "#080812", color: "#C8C8DC" }}>
            Service interest
          </option>
          {SERVICES.map((s) => (
            <option key={s} value={s} style={{ background: "#080812", color: "white" }}>
              {s}
            </option>
          ))}
        </select>
        <svg
          className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-silver/40"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 4L6 8L10 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <textarea
        name="message"
        placeholder="Tell us about your project"
        value={form.message}
        onChange={onChange}
        rows={5}
        className={`${BASE_INPUT} resize-none`}
        style={inputStyle}
      />

      <div className="mt-2">
        <GradientButton label="Send Message" onClick={handleSubmit} />
      </div>
    </div>
  );
}
