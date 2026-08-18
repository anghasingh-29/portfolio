import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-void py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-between">
        <a href="#home" data-cursor-hover className="font-display text-lg font-semibold text-white">
          AS<span className="text-gradient">.</span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-5">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} data-cursor-hover className="text-sm text-white/55 hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {[
            { icon: FiGithub, href: 'https://github.com/' },
            { icon: FiLinkedin, href: 'https://www.linkedin.com/in/angha-singh-581729385' },
            { icon: FiMail, href: 'mailto:singhngha2@gmail.com' },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              className="glass glass-hover flex h-9 w-9 items-center justify-center rounded-full text-white/70"
            >
              <Icon size={14} />
            </a>
          ))}
          <a
            href="#home"
            data-cursor-hover
            aria-label="Back to top"
            className="glass glass-hover ml-1 flex h-9 w-9 items-center justify-center rounded-full text-white/70"
          >
            <FiArrowUp size={14} />
          </a>
        </div>
      </div>

      <p className="mt-8 text-center text-xs text-white/35">
        © {new Date().getFullYear()} Angha Singh. Built with React, Tailwind &amp; Framer Motion.
      </p>
    </footer>
  )
}
