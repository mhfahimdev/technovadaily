"use client";
import { metric } from "./Metrics";


import { useActionState, useState } from "react";
import { categories, limits } from "@/lib/contact";
import { submit } from "@/app/contact/actions";

export default function Contact() {
  const [state, action, pending] = useActionState(async (previous:string, form:FormData) => {
    const result = await submit(previous, form);
    if (result === "accepted") metric("contact_complete");
    return result;
  }, "");
  const [values, setValues] = useState<Record<string,string>>({});
  if (state === "accepted") return <p role="status" className="py-6">Thank you. Our email provider accepted your enquiry for delivery.</p>;
  const style = "mt-1 block w-full rounded-xl border border-slate-400 bg-white p-3 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100";
  function bind(name: string) {
    return { name, required: true, className: style, value: values[name] || "",
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        setValues({ ...values, [name]: event.target.value }) };
  }
  return <form action={action} className="my-8 grid gap-5">
    <input hidden name="company" autoComplete="off" tabIndex={-1} />
    <label>Full name<input {...bind("name")} autoComplete="name" maxLength={limits.name} /></label>
    <label>Email address<input {...bind("email")} type="email" autoComplete="email" maxLength={limits.email} /></label>
    <label>Subject<input {...bind("subject")} maxLength={limits.subject} /></label>
    <label>Enquiry category<select {...bind("category")}><option value="">Choose a category</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
    <label>Message (10–5000 characters)<textarea {...bind("message")} minLength={10} maxLength={limits.message} rows={6} /></label>
    <p role="alert">{state}</p>
    <button disabled={pending} className="rounded-full bg-blue-700 p-3 font-bold text-white disabled:opacity-60">{pending ? "Sending…" : "Send enquiry"}</button>
  </form>;
}
