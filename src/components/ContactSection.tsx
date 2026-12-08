import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Instagram, Send } from 'lucide-react';
import instagramQr from '../assets/creative-castle-instagram-qr.jpeg';
import { CONTACT_CONTENT } from '../data/websiteContent';
import { RevealSection } from './RevealSection';

interface ContactSectionProps {
  presetSubject: string;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'delivered'; summary: string }
  | { status: 'preview-only'; summary: string }
  | { status: 'error'; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ presetSubject }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: presetSubject,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (presetSubject) {
      setValues((prev) => ({ ...prev, subject: presetSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [presetSubject]);

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!current.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!current.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(current.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!current.subject.trim()) {
      nextErrors.subject = 'Please add a subject.';
    }
    if (!current.message.trim() || current.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formattedSummary = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;

    if (!CONTACT_CONTENT.formEndpoint) {
      setSubmitState({ status: 'preview-only', summary: formattedSummary });
      return;
    }

    setSubmitState({ status: 'submitting' });
    try {
      const response = await fetch(CONTACT_CONTENT.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to send message right now. Please try again later.');
      }

      setSubmitState({ status: 'delivered', summary: formattedSummary });
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitState({
        status: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Something went wrong while sending your message.',
      });
    }
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <RevealSection id="contact" className="bg-[#FFF9F2] py-20 lg:py-28 border-b border-[#29252B]/10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#B2477F] uppercase">
            {CONTACT_CONTENT.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight text-[#29252B] text-balance">
            {CONTACT_CONTENT.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#29252B]/80">
            {CONTACT_CONTENT.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Animated Instagram QR Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="group relative w-full max-w-sm rounded-[26px] bg-gradient-to-br from-[#E65AA6] via-[#F7E5EF] to-[#F4F16A] p-[2px] shadow-[0_20px_50px_-24px_rgba(230,90,166,0.45)] transition-transform duration-200 hover:-translate-y-1">
              <div className="rounded-[24px] bg-white p-7 text-center">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#B2477F] uppercase">
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Scan on Instagram</span>
                </div>

                {/* Animated QR Code Frame */}
                <div className="relative mx-auto mt-5 w-48 overflow-hidden rounded-2xl border border-[#29252B]/12 bg-white p-3">
                  {/* Corner viewfinder ticks */}
                  <span aria-hidden="true" className="absolute top-1.5 left-1.5 h-3.5 w-3.5 border-t-2 border-l-2 border-[#E65AA6] rounded-tl-sm" />
                  <span aria-hidden="true" className="absolute top-1.5 right-1.5 h-3.5 w-3.5 border-t-2 border-r-2 border-[#E65AA6] rounded-tr-sm" />
                  <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-[#E65AA6] rounded-bl-sm" />
                  <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-[#E65AA6] rounded-br-sm" />

                  {/* Animated scan beam */}
                  <div
                    aria-hidden="true"
                    className="animate-qr-scan pointer-events-none absolute right-2 left-2 top-0 z-10 h-0.5 bg-gradient-to-r from-transparent via-[#E65AA6] to-transparent"
                  />

                  <img
                    src={instagramQr}
                    alt="Creative Castle Instagram QR code for @creativecastle2_"
                    className="relative h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <p className="font-display mt-5 text-lg font-bold text-[#29252B]">
                  {CONTACT_CONTENT.instagramHandleFromQr}
                </p>
              </div>
            </div>

            <p className="font-display mt-8 text-center text-lg font-bold text-[#29252B]">
              {CONTACT_CONTENT.closing}
            </p>
          </div>

          {/* Right column: Clean Accessible Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#29252B]/12 bg-white p-7 sm:p-9">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-[#29252B]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="mt-2 block w-full rounded-lg border border-[#29252B]/20 bg-[#FFF9F2]/50 px-4 py-3 text-sm text-[#29252B] placeholder:text-[#29252B]/45 focus:border-[#B2477F] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-[#B2477F]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-[#29252B]">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="mt-2 block w-full rounded-lg border border-[#29252B]/20 bg-[#FFF9F2]/50 px-4 py-3 text-sm text-[#29252B] placeholder:text-[#29252B]/45 focus:border-[#B2477F] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-[#B2477F]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#29252B]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, subject: e.target.value }));
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Project inquiry, collaboration, or hello"
                    className="mt-2 block w-full rounded-lg border border-[#29252B]/20 bg-[#FFF9F2]/50 px-4 py-3 text-sm text-[#29252B] placeholder:text-[#29252B]/45 focus:border-[#B2477F] focus:bg-white focus:outline-none"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-[#B2477F]" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-[#29252B]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell us about your idea, project timeline, or how you'd like to collaborate..."
                    className="mt-2 block w-full rounded-lg border border-[#29252B]/20 bg-[#FFF9F2]/50 px-4 py-3 text-sm text-[#29252B] placeholder:text-[#29252B]/45 focus:border-[#B2477F] focus:bg-white focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-[#B2477F]" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#29252B] px-6 py-3 text-sm font-semibold text-[#FFF9F2] hover:bg-[#B2477F] disabled:opacity-60 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitState.status === 'submitting' ? 'Sending...' : 'Send message'}</span>
                  </button>
                </div>
              </form>

              {/* Submission States */}
              {submitState.status === 'delivered' && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#29252B]/15 bg-[#F4F16A]/45 p-5 text-sm text-[#29252B]"
                >
                  <p className="font-semibold">Message sent successfully.</p>
                  <p className="mt-1 text-xs text-[#29252B]/80">
                    Thank you for reaching out to Creative Castle.
                  </p>
                </div>
              )}

              {submitState.status === 'preview-only' && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-[#E65AA6]/50 bg-[#F7E5EF]/60 p-5 text-sm text-[#29252B]"
                >
                  <p className="font-semibold">
                    Your message is ready to send via Instagram DM.
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#29252B]/80">
                    Direct email delivery is not connected yet. Copy your formatted message below and send it to{' '}
                    <strong className="text-[#29252B]">{CONTACT_CONTENT.instagramHandleFromQr}</strong> using the QR code.
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopySummary(submitState.summary)}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#29252B]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#29252B] hover:border-[#29252B]/40 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#B2477F]" aria-hidden="true" />
                          <span>Copied message</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl border border-[#B2477F] bg-[#F7E5EF] p-5 text-sm text-[#29252B]"
                >
                  <p className="font-semibold">Delivery error</p>
                  <p className="mt-1 text-xs text-[#29252B]/85">{submitState.message}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
