import { FormEvent, useState } from 'react';
import { Mail, Linkedin, Github, ArrowUp, CheckCircle2, Send } from 'lucide-react';
import { CONTACT_PLACEHOLDERS, PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const renderContactIcon = (id: 'email' | 'linkedin' | 'github') => {
    const iconClass = 'h-5 w-5 text-[#c4b5fd]';
    switch (id) {
      case 'email':
        return <Mail className={iconClass} aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin className={iconClass} aria-hidden="true" />;
      case 'github':
        return <Github className={iconClass} aria-hidden="true" />;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageText.trim()) {
      setFormNotice('Please complete your name, email, and message before submitting.');
      return;
    }
    setFormNotice(
      `Thank you, ${senderName.trim()}. Your message draft has been prepared locally—attach a live email or form endpoint to enable direct delivery.`,
    );
    setSenderName('');
    setSenderEmail('');
    setMessageText('');
  };

  return (
    <>
      <section id="contact" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left column: Contact link placeholders */}
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-medium text-[#a78bfa]">07. Contact</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#f8f7fc] sm:text-3xl [text-wrap:balance]">
                Connect &amp; Collaborate
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#b8b0cc]">
                Direct contact channels are currently set as placeholders and will be updated with
                verified links.
              </p>

              <div className="mt-8 space-y-4">
                {CONTACT_PLACEHOLDERS.map((item) => {
                  const isExpanded = selectedContactId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setSelectedContactId((prev) => (prev === item.id ? null : item.id))
                      }
                      aria-expanded={isExpanded}
                      className="surface-card surface-card-hover w-full rounded-xl p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa]"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c4b5fd]/15 bg-[#191329]">
                          {renderContactIcon(item.id)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-[#9288ab]">{item.label}</p>
                          <p className="mt-0.5 truncate text-sm font-medium text-[#ede9fe]">
                            {item.placeholderValue}
                          </p>
                        </div>
                      </div>
                      {isExpanded && (
                        <p className="mt-3 border-t border-[#c4b5fd]/10 pt-2.5 text-xs text-[#c4b5fd]">
                          {item.note}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right column: Clean message form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="surface-card rounded-2xl p-6 sm:p-8"
                noValidate
              >
                <h3 className="font-display text-xl font-semibold text-[#f8f7fc]">
                  Send a Message
                </h3>
                <p className="mt-1.5 text-sm text-[#9e94b8]">
                  Draft a message or inquiry regarding academic collaborations and projects.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#c4bcd8]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-2 h-11 w-full rounded-lg border border-[#c4b5fd]/18 bg-[#0b0912] px-3.5 text-sm text-[#f4f1fa] placeholder-[#6b6185] transition-colors focus:border-[#a78bfa] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#c4bcd8]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-2 h-11 w-full rounded-lg border border-[#c4b5fd]/18 bg-[#0b0912] px-3.5 text-sm text-[#f4f1fa] placeholder-[#6b6185] transition-colors focus:border-[#a78bfa] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#c4bcd8]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Write your message here..."
                    className="mt-2 w-full rounded-lg border border-[#c4b5fd]/18 bg-[#0b0912] p-3.5 text-sm text-[#f4f1fa] placeholder-[#6b6185] transition-colors focus:border-[#a78bfa] focus:outline-none"
                  />
                </div>

                {formNotice && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#c4b5fd]/20 bg-[#161124] px-4 py-3 text-xs text-[#e9d5ff]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#a78bfa]"
                      aria-hidden="true"
                    />
                    <span>{formNotice}</span>
                  </div>
                )}

                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg lavender-accent-gradient px-5 py-2.5 text-sm font-semibold text-[#09070f] transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-[#c4b5fd]/12 bg-[#060509] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-semibold text-[#f5f3ff]">{PROFILE.name}</p>
            <p className="mt-1 text-xs text-[#9288ab]">
              B.Tech CSE (AI &amp; ML) · REVA University, Bengaluru · 2025–2029
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#b8b0cc]">
            <a href="#home" className="hover:text-[#f5f3ff] whitespace-nowrap">
              Home
            </a>
            <a href="#about" className="hover:text-[#f5f3ff] whitespace-nowrap">
              About
            </a>
            <a href="#skills" className="hover:text-[#f5f3ff] whitespace-nowrap">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#f5f3ff] whitespace-nowrap">
              Projects
            </a>
            <a href="#resume" className="hover:text-[#f5f3ff] whitespace-nowrap">
              Resume
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c4b5fd]/15 bg-[#120f1c] px-3 py-2 text-[#e9d5ff] transition-colors hover:border-[#c4b5fd]/35 whitespace-nowrap"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
