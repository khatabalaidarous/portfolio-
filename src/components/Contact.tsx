import { FormEvent, useState } from 'react';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import { ProfileData } from '../types/profile';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface ContactProps {
  profile: ProfileData;
}

export function Contact({ profile }: ContactProps) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError('يرجى تعبئة الاسم والبريد الإلكتروني وتفاصيل الرسالة.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setSenderEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-[#E4E4E7] dark:border-[#1E1E24] bg-white dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
              التواصل
            </p>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-4xl text-[#0E0E10] dark:text-white leading-[1.25] tracking-tight">
              تواصل معي مباشرة
            </h2>

            <div className="mt-9 pt-8 border-t border-[#E4E4E7] dark:border-[#1E1E24] space-y-6 text-sm">
              <div>
                <p className="text-xs text-[#71717A] mb-2">التواصل المباشر عبر واتساب</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      profile.phone,
                      `مرحباً ${profile.name}، تواصلت معك عبر ملفك الشخصي.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>مراسلة على واتساب</span>
                  </a>
                  <span
                    dir="ltr"
                    className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA] tabular-nums"
                  >
                    {profile.phone}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs text-[#71717A] mb-1.5">البريد الإلكتروني المباشر</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    dir="ltr"
                    className="font-mono text-sm font-medium text-[#0E0E10] dark:text-white hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0E0E10] dark:hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3B82F6] rounded"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                        <span className="text-[#2563EB] dark:text-[#60A5FA]">تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>نسخ</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {profile.socials.length > 0 ? (
                <div>
                  <p className="text-xs text-[#71717A] mb-2">الحسابات</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#18181B] dark:text-[#E4E4E7]">
                    {profile.socials.map((social, idx) => (
                      <span key={social.id} className="inline-flex items-center gap-4">
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                        >
                          {social.label}
                        </a>
                        {idx < profile.socials.length - 1 ? (
                          <span aria-hidden="true" className="text-[#D4D4D8] dark:text-[#3F3F46]">
                            ·
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#F6F6F4] dark:bg-[#111116] border border-[#E4E4E7] dark:border-[#222228] p-7 md:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-[#2563EB]/15 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center mb-4">
                    <Check className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0E0E10] dark:text-white">
                    تم تجهيز رسالتك بنجاح
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA] max-w-md mx-auto">
                    شكراً لتواصلك يا {name}. يمكنك إرسال رسالتك الآن مباشرة عبر واتساب أو البريد الإلكتروني.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        profile.phone,
                        `مرحباً ${profile.name}، أنا ${name} (${senderEmail}).\n${message}`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-xl transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>إرسال عبر واتساب</span>
                    </a>
                    <a
                      href={`mailto:${profile.email}?subject=${encodeURIComponent(
                        `رسالة من ${name}`
                      )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${senderEmail})`)}`}
                      className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap"
                    >
                      فتح في تطبيق البريد
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-[#18181B] dark:text-[#F4F4F5] bg-white dark:bg-[#18181F] border border-[#D4D4D8] dark:border-[#2A2A32] hover:border-[#111111] dark:hover:border-[#52525B] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      إرسال رسالة أخرى
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#18181B] dark:text-[#E4E4E7] mb-2"
                      >
                        الاسم
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="أدخل اسمك الكامل"
                        className="w-full h-12 px-4 rounded-xl bg-white dark:bg-[#0B0B0F] border border-[#D4D4D8] dark:border-[#27272E] text-sm text-[#0E0E10] dark:text-white placeholder:text-[#A1A1AA] dark:placeholder:text-[#52525B] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/20 transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#18181B] dark:text-[#E4E4E7] mb-2"
                      >
                        البريد الإلكتروني
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        dir="ltr"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full h-12 px-4 rounded-xl bg-white dark:bg-[#0B0B0F] border border-[#D4D4D8] dark:border-[#27272E] text-sm text-[#0E0E10] dark:text-white text-right placeholder:text-[#A1A1AA] dark:placeholder:text-[#52525B] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/20 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#18181B] dark:text-[#E4E4E7] mb-2"
                    >
                      تفاصيل الرسالة
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="اكتب نبذة مختصرة عن المشروع أو سبب التواصل..."
                      className="w-full p-4 rounded-xl bg-white dark:bg-[#0B0B0F] border border-[#D4D4D8] dark:border-[#27272E] text-sm text-[#0E0E10] dark:text-white placeholder:text-[#A1A1AA] dark:placeholder:text-[#52525B] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/20 transition-colors resize-y"
                    />
                  </div>

                  {error ? (
                    <p role="alert" className="text-sm font-medium text-[#DC2626] dark:text-[#F87171]">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 h-12 px-8 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                  >
                    <span>إرسال الرسالة</span>
                    <Send className="w-4 h-4 rotate-180" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
