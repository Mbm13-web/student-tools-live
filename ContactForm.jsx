import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { CONTACT } from "@/lib/siteConfig";
import { dict } from "@/lib/i18n";

export default function ContactForm({ lang }) {
  const d = dict(lang);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(CONTACT.topics[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[StudentTools] ${topic}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ""}`);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="card-surface p-6">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-brand-navy">
        <Mail className="h-4 w-4 text-brand-iris" /> {CONTACT.email}
      </div>

      <form onSubmit={submit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="field-label">
              {d.common.name}
            </label>
            <input
              id="contact-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="field-input"
              placeholder="Alex"
              required
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="field-label">
              Email <span className="text-slate-400">({d.common.optional})</span>
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="field-input"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-topic" className="field-label">
            {d.common.subject}
          </label>
          <select id="contact-topic" value={topic} onChange={(event) => setTopic(event.target.value)} className="field-input cursor-pointer">
            {CONTACT.topics.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="field-label">
            Message
          </label>
          <textarea
            id="contact-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={5}
            required
            className="w-full rounded-xl border border-brand-line bg-white px-3.5 py-3 text-[15px] text-brand-navy shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-iris focus:ring-4 focus:ring-brand-iris/15"
            placeholder="Tell us the tool, the numbers you entered and what you expected."
          />
        </div>

        <button type="submit" className="btn-iris w-full sm:w-auto">
          <Send className="h-4 w-4" /> Send message
        </button>

        <p className="text-[12px] leading-relaxed text-slate-400">
          This opens your own email app with the message ready to send — nothing is transmitted by this page. {CONTACT.responseTime}
        </p>
        {sent && (
          <p className="rounded-xl bg-emerald-50 px-4 py-3 text-[13px] text-emerald-800">
            Your email app should now be open with the message. If nothing happened, write to {CONTACT.email} directly.
          </p>
        )}
      </form>
    </div>
  );
}