// app/contact/page.tsx
"use client";

import { useState } from "react";
import { siteContent } from "../../data/siteContent";



export default function ContactPage() {
  const { contact } = siteContent;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else throw new Error("Request failed");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
        {contact.headline}
      </h1>
      <p className="text-slate-600 whitespace-pre-line">{contact.intro}</p>

      {/* Contact Info */}
      <section className="mt-10 grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold mb-2">Contact Information</h2>
          <ul className="space-y-2 text-slate-700">
            <li>📧 <a href={`mailto:${contact.info.email}`} className="underline">{contact.info.email}</a></li>
            <li>📞 <a href={`tel:${contact.info.phone}`} className="underline">{contact.info.phone}</a></li>
            <li>🏢 {contact.info.address}</li>
          </ul>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Follow Us:</h3>
            <a
              href={contact.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-blue-600 underline"
            >
              🔗 LinkedIn
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Send a Message</h2>
          <form
            onSubmit={handleSubmit}
            className="space-y-4 bg-slate-50 p-6 rounded-lg shadow-sm"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-slate-200"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-slate-200"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                required
                className="w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-slate-200"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="px-5 py-2 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 disabled:opacity-70"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "sent" && (
              <p className="text-green-600 text-sm mt-2">
                ✅ Message sent successfully! Thank you for reaching out.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-600 text-sm mt-2">
                ❌ Something went wrong. Please try again later.
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
