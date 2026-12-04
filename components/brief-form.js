"use client";

import { useState } from "react";

const API = (process.env.NEXT_PUBLIC_KC_API_URL || "https://os.kurocadence.com").replace(/\/$/, "");

const ROLES = [
  { id: "system", label: "A system", line: "The system is", placeholder: "named", company: false },
  { id: "supplier", label: "Supplier", line: "We supply", placeholder: "parts", company: true },
  { id: "distributor", label: "Distributor", line: "We carry", placeholder: "lines", company: true },
  { id: "brand_partner", label: "Brand partner", line: "The brand is", placeholder: "ours", company: true },
  { id: "agency", label: "Agency", line: "We bring", placeholder: "clients", company: true },
];

async function post(path, body) {
  let res;
  try {
    res = await fetch(`${API}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    const err = new Error("The desk did not answer. Try again in a moment.");
    err.details = {};
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error?.message || "That did not send. Try again in a moment.");
    err.details = data?.error?.details || {};
    err.code = data?.error?.code;
    throw err;
  }
  return data.data || data;
}

export default function BriefForm() {
  const [role, setRole] = useState("system");
  const [sentCode, setSentCode] = useState("");
  const [ref, setRef] = useState("");
  const [help, setHelp] = useState("A code comes to your email. The note opens once the code is in.");
  const [invalid, setInvalid] = useState({});
  const [busy, setBusy] = useState(false);
  const current = ROLES.find((item) => item.id === role) || ROLES[0];

  function read(form) {
    const data = new FormData(form);
    return {
      role: String(data.get("role") || "system"),
      brief: String(data.get("brief") || "").trim(),
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      company: String(data.get("company") || "").trim(),
      note: String(data.get("note") || "").trim(),
      code: String(data.get("code") || "").trim(),
    };
  }

  function problems(values, withCode) {
    const next = {};
    if (values.brief.length < 2) next.brief = "Name it.";
    if (values.name.length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (!/^(?:\+91|0)?[6-9]\d{9}$/.test(values.phone.replace(/[\s()-]/g, ""))) next.phone = "Enter a valid 10-digit mobile number.";
    if (current.company && values.company.length < 2) next.company = "Enter your company.";
    if (values.note.length < 2) next.note = "Write the note.";
    if (withCode && !/^\d{6}$/.test(values.code)) next.code = "Enter the 6-digit code.";
    return next;
  }

  function mark(form, next) {
    setInvalid(next);
    ["brief", "name", "email", "phone", "company", "note", "code"].forEach((key) => {
      const field = form.elements.namedItem(key);
      if (field) field.toggleAttribute("aria-invalid", Boolean(next[key]));
    });
    const first = Object.keys(next)[0];
    if (first) form.elements.namedItem(first)?.focus();
  }

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = read(form);
    const withCode = sentCode === values.email;
    const next = problems(values, withCode);
    if (Object.keys(next).length) {
      mark(form, next);
      setHelp(next[Object.keys(next)[0]]);
      return;
    }
    mark(form, {});
    setBusy(true);
    try {
      if (!withCode) {
        await post("/api/v1/eshop/storefront/site/code", {
          bg_code: "KURO0001",
          site: "cadence",
          email: values.email,
        });
        setSentCode(values.email);
        setHelp(`The code is on its way to ${values.email}. It lasts 15 minutes.`);
        return;
      }
      const filed = await post("/api/v1/eshop/storefront/site/request", {
        bg_code: "KURO0001",
        site: "cadence",
        kind: values.role,
        email: values.email,
        name: values.name,
        phone: values.phone,
        company: values.company,
        code: values.code,
        message: `${current.line} ${values.brief}.\n\n${values.note}`,
        lead: { page: "/contact", cta: values.role },
      });
      setRef(filed.ref || "");
    } catch (err) {
      const detail = err.details && typeof err.details === "object" ? Object.values(err.details)[0] : "";
      setHelp(detail || err.message);
      if (err.code === "INVALID_CODE") setSentCode(values.email);
    } finally {
      setBusy(false);
    }
  }

  if (ref) {
    return (
      <div className="pledge">
        <p className="brief-done">Received.<span>The reference is {ref}. Someone will call or email.</span></p>
      </div>
    );
  }

  return (
    <form className="pledge" onSubmit={onSubmit} noValidate>
      <fieldset className="roles">
        <legend>Who is writing</legend>
        {ROLES.map((item) => (
          <label key={item.id}>
            <input
              type="radio"
              name="role"
              value={item.id}
              checked={role === item.id}
              onChange={() => {
                setRole(item.id);
                setSentCode("");
              }}
            />
            {item.label}
          </label>
        ))}
      </fieldset>
      <p className="pledge__line">
        <label className="visually-hidden" htmlFor="p-brief">{current.line}</label>
        <span className="pledge__say">{current.line}</span>
        <span className="pledge__blank">
          <input className="pledge__name" id="p-brief" name="brief" type="text" required placeholder={current.placeholder} aria-invalid={invalid.brief || undefined} autoComplete="off" />
          <span className="pledge__stop" aria-hidden="true">.</span>
        </span>
      </p>
      <div className="pledge__fields">
        <div className="field">
          <label htmlFor="p-name">Your name</label>
          <input id="p-name" name="name" type="text" autoComplete="name" required aria-invalid={invalid.name || undefined} />
        </div>
        <div className="field">
          <label htmlFor="p-email">Email</label>
          <input id="p-email" name="email" type="email" autoComplete="email" required aria-invalid={invalid.email || undefined} onChange={() => setSentCode("")} />
        </div>
        <div className="field">
          <label htmlFor="p-phone">Mobile</label>
          <input id="p-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required aria-invalid={invalid.phone || undefined} />
        </div>
        <div className="field" hidden={current.company ? undefined : true}>
          <label htmlFor="p-company">Company</label>
          <input id="p-company" name="company" type="text" autoComplete="organization" required={current.company} aria-invalid={invalid.company || undefined} />
        </div>
        <div className="field field--wide">
          <label htmlFor="p-note">The note</label>
          <textarea id="p-note" name="note" required aria-invalid={invalid.note || undefined} />
        </div>
        {sentCode ? (
          <div className="field field--wide">
            <label htmlFor="p-code">Code from the email</label>
            <input id="p-code" name="code" type="text" inputMode="numeric" autoComplete="one-time-code" required aria-invalid={invalid.code || undefined} />
          </div>
        ) : null}
        <button className="btn btn--onred" type="submit" disabled={busy}>
          {busy ? "Sending" : sentCode ? "Send" : "Email me a code"}
        </button>
        <p className="pledge__help" role="status">{help}</p>
      </div>
    </form>
  );
}
