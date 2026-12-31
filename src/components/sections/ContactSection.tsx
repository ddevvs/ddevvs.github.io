import { Check, Copy, ExternalLink, Info, Mail, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PERSONAL_INFO } from '../../data/portfolio'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { MagneticButton } from '../ui/MagneticButton'
import { SectionLabel } from '../ui/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message.'
  } else if (values.message.trim().length < 15) {
    errors.message = 'Message should be at least 15 characters long.'
  }

  return errors
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({})
  const [submittedDraft, setSubmittedDraft] = useState<FormValues | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  const handleChange = (field: keyof FormValues, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field]) {
      const nextErrors = validateForm(next)
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }))
    }
  }

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    const nextErrors = validateForm(values)
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validateForm(values)
    setErrors(validationErrors)
    setTouched({ name: true, email: true, subject: true, message: true })

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedDraft(null)
      return
    }

    // Do not pretend a message was transmitted because no backend email service is wired yet.
    setSubmittedDraft({ ...values })
  }

  const handleCopyDraft = async () => {
    if (!submittedDraft) return
    const text = `Name: ${submittedDraft.name}\nEmail: ${submittedDraft.email}\nSubject: ${submittedDraft.subject}\n\n${submittedDraft.message}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const inputBase =
    'w-full rounded-xl border bg-[#0b0e14]/90 px-4 py-3 text-sm text-[#f5f7fa] placeholder-[#6c7382] outline-none transition-all duration-200 focus:border-[#22ff88]/70 focus:ring-2 focus:ring-[#22ff88]/15'

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="ambient-emerald pointer-events-none absolute -left-24 bottom-0 h-[440px] w-[440px] rounded-full opacity-45 blur-3xl" />
      <div className="ambient-blue pointer-events-none absolute -right-24 top-1/4 h-[400px] w-[400px] rounded-full opacity-45 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: headline & channels */}
          <div className="contact-reveal lg:col-span-5">
            <SectionLabel index="05" label="Contact" accent="neon" />
            <h2 className="font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#f5f7fa]">
              HAVE AN IDEA?
              <br />
              LET&apos;S BUILD IT.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#a1a8b5]">
              Interested in technology, creative development, and building something extraordinary?
              Let&apos;s connect.
            </p>

            <div className="mt-9 space-y-4">
              {/* LinkedIn — live verified URL */}
              <a
                id="contact-linkedin-link"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel group flex items-center justify-between rounded-2xl p-4 transition-all duration-300 hover:border-[#38bdf8]/55"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#38bdf8]">
                    <LinkedinIcon size={18} />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6c7382]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-[#f5f7fa]">linkedin.com/in/ddevvs</p>
                  </div>
                </div>
                <ExternalLink
                  size={15}
                  className="text-[#6c7382] transition-colors group-hover:text-[#38bdf8]"
                />
              </a>

              {/* Email placeholder */}
              <div className="glass-panel flex items-center gap-3.5 rounded-2xl p-4 opacity-90">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#a1a8b5]">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6c7382]">
                    Email
                  </p>
                  <p className="font-mono-tech truncate text-xs text-[#cbd5e1]">
                    {PERSONAL_INFO.emailPlaceholder}
                  </p>
                </div>
              </div>

              {/* GitHub — live verified URL */}
              <a
                id="contact-github-link"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel group flex items-center justify-between rounded-2xl p-4 transition-all duration-300 hover:border-[#22ff88]/55"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22ff88]/25 bg-[#22ff88]/10 text-[#22ff88]">
                    <GithubIcon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6c7382]">
                      GitHub
                    </p>
                    <p className="truncate text-sm font-medium text-[#f5f7fa]">github.com/ddevvs</p>
                  </div>
                </div>
                <ExternalLink
                  size={15}
                  className="text-[#6c7382] transition-colors group-hover:text-[#22ff88]"
                />
              </a>
            </div>
          </div>

          {/* Right column: validated form */}
          <div className="contact-reveal lg:col-span-7">
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-tech mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#a1a8b5]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`${inputBase} ${errors.name ? 'border-red-400/70' : 'border-white/10'}`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-tech mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#a1a8b5]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`${inputBase} ${errors.email ? 'border-red-400/70' : 'border-white/10'}`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="font-mono-tech mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#a1a8b5]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  placeholder="Collaboration, project idea, or hello"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`${inputBase} ${errors.subject ? 'border-red-400/70' : 'border-white/10'}`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="font-mono-tech mb-2 block text-[10px] uppercase tracking-[0.2em] text-[#a1a8b5]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  placeholder="Tell me a little about what you'd like to build..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputBase} resize-none ${errors.message ? 'border-red-400/70' : 'border-white/10'}`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <MagneticButton
                  id="contact-submit-btn"
                  type="submit"
                  className="font-mono-tech inline-flex items-center justify-center gap-2.5 rounded-full bg-[#22ff88] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#050505] shadow-[0_0_28px_rgba(34,255,136,0.25)] transition-all hover:bg-[#52ffa3] hover:shadow-[0_0_38px_rgba(34,255,136,0.42)]"
                >
                  Validate &amp; Prepare Message
                  <Send size={14} />
                </MagneticButton>

                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6c7382]">
                  Client-side validation active
                </span>
              </div>

              {/* Honest feedback banner — never fakes sending */}
              {submittedDraft && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-[#38bdf8]/40 bg-[#38bdf8]/10 p-4 text-sm text-[#e2e8f0]"
                >
                  <div className="flex items-start gap-3">
                    <Info size={17} className="mt-0.5 shrink-0 text-[#38bdf8]" />
                    <div className="space-y-2">
                      <p className="font-medium text-[#f5f7fa]">
                        Validation passed — message is not sent yet.
                      </p>
                      <p className="text-xs leading-relaxed text-[#cbd5e1]">
                        No email backend or form service is connected in this build. Connect a
                        service (such as Formspree, Resend, or EmailJS) to deliver submissions
                        live, or copy your message draft below and reach out on LinkedIn.
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#f5f7fa] transition-colors hover:border-[#22ff88]/60 hover:text-[#22ff88]"
                        >
                          {copied ? <Check size={12} /> : <Copy size={12} />}
                          {copied ? 'Draft Copied' : 'Copy Message Draft'}
                        </button>
                        <a
                          href={PERSONAL_INFO.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#38bdf8] transition-colors hover:bg-[#38bdf8]/20"
                        >
                          Message on LinkedIn
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
