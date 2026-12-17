import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Phone, Send, Download, Copy, Check,
  Loader2, CheckCircle2, ArrowUpRight, MapPin, Clock
} from 'lucide-react';
import { profile } from '../data/resume';
import { LinkedInIcon, GitHubIcon, InstagramIcon, WhatsAppIcon, HackerRankIcon } from '../components/Icons';
import { PageShell, Reveal, EASE_OUT } from '../components/Motion';

export default function Contact({ onToast }) {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const name = formState.name.trim();
    const email = formState.email.trim();
    const subject = formState.subject.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      onToast?.({ message: "Please fill in all required fields." });
      return;
    }

    setIsSubmitting(true);
    setFallbackMailto(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch("https://formsubmit.co/ajax/arksvg@gmail.com", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          subject: subject || "New Portfolio Message",
          message,
          _template: "table",
          _subject: `New Portfolio Message from ${name}`,
          _captcha: "false"
        })
      });

      const rawText = await response.text();
      let data = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }

      const isSuccess =
        response.ok &&
        data?.success !== false &&
        data?.success !== "false";

      if (isSuccess) {
        setSubmitted(true);
        setFormState({ name: '', email: '', subject: '', message: '' });
        onToast?.({ message: "Message sent to Ratnakumar's inbox." });
      } else {
        throw new Error(data?.message || `Request failed (${response.status})`);
      }
    } catch (error) {
      console.error("FormSubmit Error:", error);
      const mailto = `mailto:${profile.contact.email}?subject=${encodeURIComponent(subject || "Project Inquiry")}&body=${encodeURIComponent(`Hi Ratnakumar,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
      setFallbackMailto(mailto);
      onToast?.({
        message:
          error?.name === "AbortError"
            ? "Form service timed out — click 'Open in Email App' below."
            : "Form service unavailable — click 'Open in Email App' below."
      });
    } finally {
      clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
      onToast({ message: "Email copied to clipboard" });
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
      onToast({ message: "Phone number copied to clipboard" });
    }
  };

  return (
    <PageShell className="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-16">
      {/* Header */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-[#b45309] dark:text-[#ffd454]">
          Contact
        </div>
        <h1 className="font-display text-4xl sm:text-6xl tracking-[2px] text-[#12090a] dark:text-white uppercase">
          GET IN <span className="text-[#d91428] dark:text-[#e6192e]">TOUCH</span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-[#c6c6c6] max-w-2xl leading-relaxed">
          Open to full-stack React and Spring Boot roles, cloud architecture consulting, and engineering collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Col: Contact Form */}
        <Reveal className="lg:col-span-7 flex flex-col">
          <div className="flex-1 p-6 sm:p-8 rounded-2xl space-y-6 glass-panel flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold font-heading text-zinc-950 dark:text-white">
              Send a Message
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Delivered directly to <span className="text-[#d91428] dark:text-[#ffd454] font-medium">{profile.contact.email}</span>
            </p>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                className="p-8 rounded-xl glass-crimson text-center space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-[#e6192e]/15 dark:bg-[#e6192e]/20 text-[#d91428] dark:text-[#ffd454] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-heading font-bold text-base text-zinc-950 dark:text-white">
                  Message Sent
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out. Your note has been received and I will reply shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-4 py-2 rounded-lg glass-chip hover:border-[#e6192e]/60 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/85 dark:bg-[#0a0404]/80 border border-zinc-900/12 dark:border-white/[0.1] text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#e6192e] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/85 dark:bg-[#0a0404]/80 border border-zinc-900/12 dark:border-white/[0.1] text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#e6192e] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="Project inquiry, role, or collaboration"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/85 dark:bg-[#0a0404]/80 border border-zinc-900/12 dark:border-white/[0.1] text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#e6192e] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Share details about your project or inquiry..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/85 dark:bg-[#0a0404]/80 border border-zinc-900/12 dark:border-white/[0.1] text-xs text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#e6192e] transition-colors"
                  />
                </div>

                {fallbackMailto && (
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <span className="text-zinc-700 dark:text-zinc-200 leading-snug">
                      Couldn&apos;t reach the automated mail relay right now. Send directly via your email app:
                    </span>
                    <a
                      href={fallbackMailto}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#e6192e] hover:bg-[#ff1e1e] text-white font-semibold whitespace-nowrap shrink-0 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                )}

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-lg bg-[#e6192e] hover:bg-[#ff1e1e] disabled:opacity-60 text-white font-semibold text-xs uppercase tracking-wider shadow-[0_6px_20px_-6px_rgba(230,25,46,0.55)] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
          </div>
        </Reveal>

        {/* Right Col: Direct Channels */}
        <Reveal delay={0.08} className="lg:col-span-5 flex flex-col">
          <div className="flex-1 p-6 sm:p-8 rounded-2xl glass-panel flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-heading font-bold text-lg text-zinc-950 dark:text-white">
                  Direct Channels
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Quick ways to connect, copy contact info, or download my CV.
                </p>
              </div>

              <div className="space-y-2.5">
                {/* Email */}
                <div className="flex items-center justify-between p-3 rounded-lg glass-chip">
                  <div className="flex items-center gap-3 text-xs text-zinc-800 dark:text-zinc-200 truncate">
                    <Mail className="w-4 h-4 text-[#d91428] dark:text-[#e6192e] shrink-0" strokeWidth={1.75} />
                    <span className="truncate font-medium">{profile.contact.email}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(profile.contact.email, 'email')}
                    className="p-1.5 rounded-md hover:bg-black/[0.05] dark:hover:bg-white/[0.06] text-zinc-500 dark:text-zinc-400 hover:text-[#d91428] dark:hover:text-[#ffd454] transition-colors cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#d91428] dark:text-[#ffd454]" strokeWidth={1.75} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between p-3 rounded-lg glass-chip">
                  <div className="flex items-center gap-3 text-xs text-zinc-800 dark:text-zinc-200 truncate">
                    <Phone className="w-4 h-4 text-[#d91428] dark:text-[#e6192e] shrink-0" strokeWidth={1.75} />
                    <span className="font-medium">{profile.contact.phone}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(profile.contact.phone, 'phone')}
                    className="p-1.5 rounded-md hover:bg-black/[0.05] dark:hover:bg-white/[0.06] text-zinc-500 dark:text-zinc-400 hover:text-[#d91428] dark:hover:text-[#ffd454] transition-colors cursor-pointer"
                    title="Copy Phone"
                  >
                    {copiedPhone ? <Check className="w-3.5 h-3.5 text-[#d91428] dark:text-[#ffd454]" strokeWidth={1.75} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={profile.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg glass-chip hover:border-[#e6192e]/60 text-zinc-700 dark:text-zinc-200 hover:text-[#d91428] dark:hover:text-[#ffd454] text-xs font-medium transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg glass-chip hover:border-[#e6192e]/60 text-zinc-700 dark:text-zinc-200 hover:text-[#d91428] dark:hover:text-[#ffd454] text-xs font-medium transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>

              {/* Location & Timezone Block */}
              <div className="p-3.5 rounded-xl glass-chip space-y-2 text-xs">
                <div className="flex items-center gap-2 font-medium text-zinc-800 dark:text-zinc-200">
                  <MapPin className="w-3.5 h-3.5 text-[#d91428] dark:text-[#e6192e] shrink-0" strokeWidth={1.75} />
                  <span>{profile.contact.location}</span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
                  <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                  <span>IST (UTC {profile.contact.utcOffset}) · Replies 24/7</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-900/10 dark:border-white/[0.07] flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg glass-chip hover:border-[#e6192e]/60 text-zinc-600 dark:text-zinc-400 hover:text-[#d91428] dark:hover:text-[#ffd454] transition-colors"
                  title="GitHub"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profile.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg glass-chip hover:border-[#e6192e]/60 text-zinc-600 dark:text-zinc-400 hover:text-[#d91428] dark:hover:text-[#ffd454] transition-colors"
                  title="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={profile.socials.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg glass-chip hover:border-[#e6192e]/60 text-zinc-600 dark:text-zinc-400 hover:text-[#d91428] dark:hover:text-[#ffd454] transition-colors"
                  title="HackerRank"
                >
                  <HackerRankIcon className="w-4 h-4" />
                </a>
              </div>

              <a
                href={profile.socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#e6192e] hover:bg-[#ff1e1e] text-white font-medium shadow-[0_6px_20px_-6px_rgba(230,25,46,0.5)] transition-colors"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Resume</span>
                <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}
