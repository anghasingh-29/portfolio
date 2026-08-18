import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { FiMail, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle, FiLinkedin } from 'react-icons/fi'

const YOUR_EMAIL = 'singhangha1@gmail.com'

/*
  Two ways this form can actually send mail — pick one:

  1) MAILTO (default, zero setup, works right now):
     On submit, opens the visitor's own email app with a message
     pre-filled and addressed to YOUR_EMAIL. They just hit send from
     their side. No accounts, no API keys, no server.

  2) EMAILJS (silent send, no email app popup — needs a free account):
     Set USE_EMAILJS to true and fill in the three IDs below with the
     values from your EmailJS dashboard (emailjs.com). Then submitting
     sends the message straight to your inbox without leaving the site.
*/
const USE_EMAILJS = false
const SERVICE_ID = 'YOUR_SERVICE_ID'
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address.'
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('sending')

    try {
      if (USE_EMAILJS && !SERVICE_ID.startsWith('YOUR_')) {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY })
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      } else {
        const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
        const body = encodeURIComponent(
          `${form.message}\n\n— ${form.name} (${form.email})`
        )
        window.location.href = `mailto:${YOUR_EMAIL}?subject=${subject}&body=${body}`
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
      }
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-azure-glow/60 ${
      errors[field] ? 'border-red-400/60' : 'border-white/10'
    }`

  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-navy">
      <div className="absolute inset-0 bg-aurora opacity-50" />
      <div className="relative mx-auto max-w-5xl px-6">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow">
          contact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          Let's build something <span className="text-gradient">together</span>
        </motion.h2>

        <div className="mt-12 grid gap-8 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-7 md:col-span-2"
          >
            <div className="flex items-start gap-3">
              <FiMail className="mt-1 text-azure-glow" />
              <div>
                <p className="text-sm text-white/45">Email</p>
                <a href="mailto:singhangha1@gmail.com" data-cursor-hover className="text-white/85 hover:text-white">
                  singhangha1@gmail.com
                </a>
              </div>
            </div>
            <div className="mt-6 flex items-start gap-3">
              <FiMapPin className="mt-1 text-violet-glow" />
              <div>
                <p className="text-sm text-white/45">University</p>
                <p className="text-white/85">GLA University, Mathura</p>
              </div>
            </div>
            <div className="mt-6 flex items-start gap-3">
              <FiLinkedin className="mt-1 text-cyan-glow" />
              <div>
                <p className="text-sm text-white/45">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/angha-singh-581729385"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-hover
                  className="text-white/85 hover:text-white break-all"
                >
                  linkedin.com/in/angha-singh-581729385
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-7 md:col-span-3"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass('name')}
                />
                {errors.name && <p className="mt-1 text-xs text-red-300">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass('email')}
                />
                {errors.email && <p className="mt-1 text-xs text-red-300">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-5">
              <textarea
                rows={5}
                placeholder="Tell me about your idea or opportunity..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={inputClass('message')}
              />
              {errors.message && <p className="mt-1 text-xs text-red-300">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              data-cursor-hover
              className="glow-ring mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-azure-glow via-violet-glow to-cyan-glow py-3 text-sm font-medium text-void transition-transform hover:scale-[1.015] disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : <> <FiSend /> Send Message </>}
            </button>

            {status === 'sent' && (
              <p className="mt-4 flex items-center gap-2 text-sm text-cyan-glow">
                <FiCheckCircle /> Your email app should have opened with the message ready —
                just hit send from there.
              </p>
            )}
            {status === 'error' && (
              <p className="mt-4 flex items-center gap-2 text-sm text-red-300">
                <FiAlertCircle /> Something went wrong. Please email me directly instead.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
