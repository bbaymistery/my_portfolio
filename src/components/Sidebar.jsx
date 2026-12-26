import React from 'react';
import { Mail, Sun, Moon, Download, FileText } from 'lucide-react';

const GithubIcon = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

const LinkedinIcon = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect width="4" height="12" x="2" y="9"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const WhatsappIcon = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const TelegramIcon = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

export default function Sidebar({ activeSection, onNavClick, theme, toggleTheme, personalData, showProjects = true, showWebsites = true, showReferenceLetter = false }) {
  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'websites', label: 'Websites' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' }
  ]
    .filter((item) => showProjects || item.id !== 'projects')
    .filter((item) => showWebsites || item.id !== 'websites');

  return (
    <aside className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-5/12 lg:flex-col lg:py-12">
      <div>
        {/* Top Header Row with Theme Toggle */}
        <div className="flex items-center justify-between mb-6">
          <div className="relative group">
            <img
              src={personalData.avatar}
              alt={personalData.name}
              className="h-44 w-44 sm:h-48 sm:w-48 rounded-full object-cover ring-2 ring-amber-500/30 group-hover:ring-amber-500 transition-all duration-300 shadow-xl"
            />
            <span className="absolute bottom-2 right-2 h-5 w-5 rounded-full bg-emerald-500 ring-2 ring-zinc-900" title="Available for opportunities"></span>
          </div>

          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl border border-zinc-700/50 bg-zinc-800/40 text-amber-400 hover:text-amber-300 hover:bg-zinc-800 hover:border-amber-500/40 transition-all duration-200 cursor-pointer shadow-md flex items-center gap-2 text-xs font-semibold"
            aria-label="Toggle theme"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4" />
                <span className="hidden sm:inline">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-amber-600" />
                <span className="hidden sm:inline text-zinc-900">Dark Mode</span>
              </>
            )}
          </button>
        </div>

        {/* Title & Bio */}
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl">
          {personalData.name}
        </h1>
        <h2 className="mt-3 text-lg font-semibold tracking-tight text-amber-400 sm:text-xl">
          {personalData.title}
        </h2>
        <p className="mt-4 max-w-xs leading-relaxed text-zinc-400 text-sm">
          {personalData.tagline}
        </p>

        {/* Document downloads */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={personalData.documents.resume.href}
            download={personalData.documents.resume.fileName}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-zinc-950 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Resume
            <span className="sr-only">(PDF)</span>
          </a>
          {showReferenceLetter ? (
            <a
              href={personalData.documents.referenceLetter.href}
              download={personalData.documents.referenceLetter.fileName}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700/50 bg-zinc-800/40 px-4 py-2.5 text-xs font-semibold text-zinc-300 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/40 hover:text-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Reference
              <span className="sr-only">letter (PDF)</span>
            </a>
          ) : (
            <p className="text-xs text-zinc-400">
              {personalData.documents.referenceNote}
            </p>
          )}
        </div>

        {/* In-page jump navigation */}
        <nav className="nav mt-8 hidden lg:block" aria-label="In-page jump links">
          <ul className="w-max space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => onNavClick && onNavClick(item.id)}
                    className="group flex items-center py-2"
                  >
                    <span
                      className={`nav-indicator mr-4 h-px transition-all duration-300 ${isActive
                        ? 'w-16 bg-amber-400'
                        : 'w-8 bg-zinc-600 group-hover:w-16 group-hover:bg-zinc-200'
                        }`}
                    ></span>
                    <span
                      className={`nav-text text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${isActive
                        ? 'text-amber-400'
                        : 'text-zinc-500 group-hover:text-zinc-200'
                        }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Social Icons with Official Brand Colors */}
      <div className="mt-5 lg:mt-8">
        <ul className="flex items-center gap-4 flex-wrap" aria-label="Social media">
          <li>
            <a
              href={personalData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="social-icon-box social-github text-zinc-300 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 block shadow-sm"
              title="GitHub"
            >
              <GithubIcon className="h-5 w-5 icon-github" />
            </a>
          </li>
          <li>
            <a
              href={personalData.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="social-icon-box social-linkedin text-zinc-300 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 block shadow-sm"
              title="LinkedIn"
            >
              <LinkedinIcon className="h-5 w-5 icon-linkedin" />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${personalData.social.email}`}
              aria-label="Send Email"
              className="social-icon-box social-email text-zinc-300 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 block shadow-sm"
              title="Email"
            >
              <Mail className="h-5 w-5 icon-email" />
            </a>
          </li>
          <li>
            <a
              href={personalData.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Contact"
              className="social-icon-box social-whatsapp text-zinc-300 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 block shadow-sm"
              title="WhatsApp"
            >
              <WhatsappIcon className="h-5 w-5 icon-whatsapp" />
            </a>
          </li>
          <li>
            <a
              href={personalData.social.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram Contact"
              className="social-icon-box social-telegram text-zinc-300 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 block shadow-sm"
              title="Telegram"
            >
              <TelegramIcon className="h-5 w-5 icon-telegram" />
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
