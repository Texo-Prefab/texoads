import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Texo Prefab',
  description:
    'Learn how Texo Prefab collects, uses, and protects information submitted through our website and advertising landing pages.',
};

const sections = [
  {
    title: 'Information we collect',
    content:
      'When you request a quote or callback, we may collect the details you provide, such as your name, phone number, email address, project location, budget range, and selected project preferences. We may also collect basic technical and usage information, such as your browser, device, pages visited, and interactions with our website.',
  },
  {
    title: 'How we use your information',
    content:
      'We use inquiry details to respond to your request, discuss a project, prepare a quote, and provide related customer support. We may use website and campaign activity to understand the performance of our advertising, measure inquiries, maintain the website, and improve our services.',
  },
  {
    title: 'Advertising, analytics, and cookies',
    content:
      'Our website may use Google Tag Manager and analytics or advertising technologies, including Google services, to understand visits from campaigns and measure website activity. These technologies may use cookies or similar identifiers. You can manage cookies through your browser settings. Google’s use of information is governed by Google’s own privacy terms and settings.',
  },
  {
    title: 'How information is shared',
    content:
      'We may share information with service providers that help us operate the website, process inquiries, send communications, store lead details, or measure advertising and site performance. These providers may process information only as needed to provide their services. We do not sell your personal information.',
  },
  {
    title: 'Retention and security',
    content:
      'We keep information for as long as reasonably necessary to respond to inquiries, support our business operations, meet legal obligations, and resolve disputes. We use reasonable safeguards to protect information, but no online service can guarantee absolute security.',
  },
  {
    title: 'Your choices and requests',
    content:
      'You may contact us to ask about, correct, or request deletion of personal information you have submitted, subject to applicable legal and operational requirements. You can also choose not to provide optional information, though this may limit our ability to respond to your inquiry.',
  },
  {
    title: 'Third-party websites and children',
    content:
      'Our website may link to third-party websites, which have their own privacy practices. Our services are intended for people seeking information about our products and are not directed to children.',
  },
  {
    title: 'Changes and contact',
    content:
      'We may update this policy from time to time. The latest version will be published on this page. If you have a privacy question or request, contact us at info@texoprefab.com.',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4] px-5 py-12 text-[#25231f] sm:px-8 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="text-sm font-medium text-[#886c46] transition hover:text-black"
        >
          Texo Prefab
        </Link>

        <header className="mt-8 border-b border-[#886c46]/20 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#886c46]">
            Your information
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-black/65">
            This policy explains how Texo Prefab handles information when you
            visit our website or contact us through our project and advertising
            pages.
          </p>
          <p className="mt-4 text-sm text-black/55">
            Last updated: December 25, 2026
          </p>
        </header>

        <div className="divide-y divide-[#886c46]/15">
          {sections.map((section) => (
            <section key={section.title} className="py-7">
              <h2 className="font-serif text-xl font-semibold text-[#624c32]">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-black/70 sm:text-base">
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <footer className="mt-4 border-t border-[#886c46]/20 pt-6 text-sm text-black/60">
          <Link
            href="/"
            className="text-[#886c46] underline underline-offset-4 transition hover:text-black"
          >
            Return to Texo Prefab
          </Link>
        </footer>
      </div>
    </main>
  );
}
