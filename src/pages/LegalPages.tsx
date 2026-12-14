const LAST_UPDATED = 'December 14, 2026';

export type LegalSlug = 'privacy' | 'terms' | 'disclaimer' | 'cookies';

export const LEGAL_NAV: { slug: LegalSlug; label: string }[] = [
  { slug: 'privacy', label: 'Privacy Policy' },
  { slug: 'terms', label: 'Terms of Service' },
  { slug: 'disclaimer', label: 'Disclaimer' },
  { slug: 'cookies', label: 'Cookie Policy' },
];

type Section = { heading: string; paragraphs: string[] };

const PAGES: Record<
  LegalSlug,
  { title: string; intro: string; sections: Section[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    intro:
      'This Privacy Policy explains how Miguel Hub (“we”, “us”, or “our”) collects, uses, stores, and shares information when you visit https://miguel-hub.online or use the Miguel Hub web application (the “Service”).',
    sections: [
      {
        heading: '1. Who we are',
        paragraphs: [
          'Miguel Hub is an independent web project that provides a curated interface for discovering and playing publicly available YouTube-hosted tracks, together with optional “Play together” rooms and account-based features.',
          'This Privacy Policy applies to the Service and to any related pages we operate. It does not apply to third-party websites or services that we link to or embed, such as YouTube, Google, Firebase, or Vercel.',
        ],
      },
      {
        heading: '2. Information we collect',
        paragraphs: [
          'Account information: If you choose to sign in with Google, we receive basic profile information from Google, such as your name, email address, profile picture, and a unique user identifier. We use Firebase Authentication to manage sign-in.',
          'Room and collaboration data: If you create or join a “Play together” room, we store the room code, room settings, playback state, queue items, and member list. Queue items include the track title, artist, YouTube identifier, and the display name of the person who added the track.',
          'Favorites and preferences: If you are signed in, your favorited tracks are stored in your account. We may also store UI preferences and browsing state in your browser’s local storage.',
          'Technical data: Our hosting and infrastructure providers (including Vercel and Google/Firebase) may automatically process standard technical information such as IP address, browser type, device information, request URLs, timestamps, and error logs for security, reliability, and abuse prevention.',
          'Communications: If you contact us, we process the information you choose to send so we can respond.',
        ],
      },
      {
        heading: '3. How we use information',
        paragraphs: [
          'We use the information above to provide and operate the Service, authenticate users, enable shared rooms, store favorites, maintain security, prevent abuse, and improve reliability and performance.',
          'We do not sell personal information. We do not use your information for targeted advertising.',
        ],
      },
      {
        heading: '4. Legal bases (where applicable)',
        paragraphs: [
          'Where required by law (for example under the GDPR), we rely on: your consent for optional features such as signing in; performance of a contract for providing the Service you request; and our legitimate interests in securing, maintaining, and improving the Service.',
        ],
      },
      {
        heading: '5. Sharing and third parties',
        paragraphs: [
          'We share information only as needed to operate the Service: with Google/Firebase for authentication, database, and hosting-related processing; with Vercel for hosting and CDN delivery; and with YouTube/Google when you load or play embedded videos.',
          'We may disclose information if required by law, to protect rights or safety, or to investigate fraud or abuse. We do not sell or rent personal information.',
          'YouTube and Google operate under their own privacy policies and terms. When you play an embedded video, YouTube may set cookies or collect data under Google’s policies. Please review https://policies.google.com/privacy and https://www.youtube.com/t/terms.',
        ],
      },
      {
        heading: '6. Cookies and local storage',
        paragraphs: [
          'Miguel Hub does not set first-party advertising cookies. We may use browser local storage for preferences, favorites caching, and UI state. Embedded YouTube players and Google services may set their own cookies or similar technologies when content loads.',
          'You can block or delete cookies and clear local storage through your browser settings. Blocking third-party cookies may prevent embedded videos from loading or functioning correctly.',
        ],
      },
      {
        heading: '7. Data retention',
        paragraphs: [
          'Account, room, and favorite data is retained while your account is active or as needed to provide the Service. You may request deletion of your account data at any time.',
          'Hosting and security logs are retained according to our providers’ practices. Local storage remains on your device until you clear it.',
        ],
      },
      {
        heading: '8. Your rights and choices',
        paragraphs: [
          'Depending on your location, you may have rights to access, correct, delete, or export your personal information, and to object to or restrict certain processing. You can also sign out at any time and clear local browser data.',
          'To exercise these rights or request deletion of your account data, contact us through the channels on https://github.com/matyson5235/miguelhub. We will respond within a reasonable time and as required by applicable law.',
        ],
      },
      {
        heading: '9. Children’s privacy',
        paragraphs: [
          'The Service is not directed to children under 13 (or the equivalent minimum age in your jurisdiction). We do not knowingly collect personal information from children. If you believe a child has provided personal information, contact us so we can delete it.',
        ],
      },
      {
        heading: '10. International visitors',
        paragraphs: [
          'The Service may be accessed from outside the country where our providers operate. By using the Service, you understand that information may be processed in the regions used by our providers, which may have different data-protection laws.',
        ],
      },
      {
        heading: '11. Security',
        paragraphs: [
          'We use reasonable technical and organizational measures, including provider-managed authentication and database rules, to protect information. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
        ],
      },
      {
        heading: '12. Changes to this policy',
        paragraphs: [
          'We may update this Privacy Policy from time to time. The “Last updated” date at the top of this page will change when we do. Continued use of the Service after an update means you accept the revised policy.',
        ],
      },
      {
        heading: '13. Contact',
        paragraphs: [
          'Questions about this Privacy Policy can be sent via the contact channels on https://github.com/matyson5235/miguelhub.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    intro:
      'These Terms of Service (“Terms”) govern your access to and use of Miguel Hub (the “Service”). By using the Service, you agree to these Terms. If you do not agree, do not use the Service.',
    sections: [
      {
        heading: '1. The service',
        paragraphs: [
          'Miguel Hub provides a curated interface for discovering and playing selected YouTube-hosted tracks, along with optional account features, favorites, and shared “Play together” rooms.',
          'The Service is provided free of charge on an “as is” and “as available” basis. Features may change, be suspended, or be discontinued at any time without notice.',
        ],
      },
      {
        heading: '2. Accounts and sign-in',
        paragraphs: [
          'You may use parts of the Service without an account. Some features require signing in with Google. You are responsible for maintaining the security of your account and for all activity that occurs under it.',
          'You may delete or stop using your account at any time. We may suspend or terminate accounts that violate these Terms or applicable law.',
        ],
      },
      {
        heading: '3. Eligibility and acceptable use',
        paragraphs: [
          'You agree to use the Service only for lawful purposes and in a way that does not harm the Service, other users, or third parties.',
          'You must not attempt to scrape, overload, reverse engineer, disrupt, or gain unauthorized access to the Service; misuse rooms or embeds; or use the Service to distribute malware, spam, or unlawful content.',
          'You must not use the Service to harass others or to share content that is unlawful, hateful, or infringing.',
        ],
      },
      {
        heading: '4. User content and rooms',
        paragraphs: [
          'Rooms and queues are provided for personal, non-commercial listening together. You are responsible for the content you add to a queue and for how you use room features.',
          'We do not pre-screen all catalog entries or room activity, but we may remove content or restrict access where we believe it violates these Terms or applicable law.',
        ],
      },
      {
        heading: '5. Third-party content and YouTube',
        paragraphs: [
          'Audio and video played through the Service are created, uploaded, and hosted solely by independent YouTube creators and YouTube/Google, not by Miguel Hub. Titles, artists, thumbnails, and embeds are indexed for discovery and convenience only.',
          'Miguel Hub does not author, verify, endorse, or assume responsibility or liability for third-party content, including any offensive, explicit, or hateful material that may appear in a creator’s upload. Responsibility for such content rests with the respective creator and YouTube/Google.',
          'If you believe an embedded video is hateful, unlawful, or should not be listed, report it directly to YouTube and open an issue on our GitHub repository so we can review and remove the embed.',
          'Your use of embedded players is also subject to YouTube’s Terms of Service and Google’s policies. Miguel Hub does not grant you any license to download, copy, redistribute, or commercially exploit third-party content beyond what YouTube permits.',
        ],
      },
      {
        heading: '6. Copyright and DMCA',
        paragraphs: [
          'We respect intellectual property rights. If you believe material on the Service infringes your copyright, provide the information required by the DMCA (or equivalent law in your jurisdiction) to the contact channels on our GitHub repository, and we will review and respond as required by law.',
          'Because the Service embeds third-party YouTube videos, the fastest remedy for infringing video content is often to report it directly to YouTube.',
        ],
      },
      {
        heading: '7. Intellectual property',
        paragraphs: [
          'The Miguel Hub name, site design, layout, and original interface code are protected by applicable intellectual property laws. You may not copy or rebrand the Service as your own product without permission.',
          'Track titles, artwork, and underlying musical works remain the property of their respective rights holders.',
        ],
      },
      {
        heading: '8. No affiliation',
        paragraphs: [
          'Miguel Hub is an independent discovery project. Unless expressly stated, we are not affiliated with, endorsed by, or sponsored by YouTube, Google, Firebase, Vercel, or the artists and labels whose works appear via embeds.',
        ],
      },
      {
        heading: '9. Privacy',
        paragraphs: [
          'Your use of the Service is also governed by our Privacy Policy, which describes how we collect and use information.',
        ],
      },
      {
        heading: '10. Disclaimers',
        paragraphs: [
          'To the fullest extent permitted by law, the Service is provided without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, and non-infringement.',
          'We do not warrant that playback will be uninterrupted, that embeds will remain available, or that catalog metadata is complete or error-free.',
        ],
      },
      {
        heading: '11. Limitation of liability',
        paragraphs: [
          'To the fullest extent permitted by law, Miguel Hub and its operators will not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, profits, or goodwill arising from your use of the Service.',
          'If liability cannot be excluded, it is limited to the greater of (a) the amount you paid us to use the Service in the prior 12 months (currently $0) or (b) USD $50.',
        ],
      },
      {
        heading: '12. Indemnification',
        paragraphs: [
          'You agree to defend and hold harmless Miguel Hub and its operators from claims arising out of your misuse of the Service or your violation of these Terms or applicable law.',
        ],
      },
      {
        heading: '13. Termination',
        paragraphs: [
          'We may suspend or stop offering the Service at any time. Provisions that by their nature should survive (including disclaimers, limitations of liability, and intellectual property terms) will survive.',
        ],
      },
      {
        heading: '14. Changes to these Terms',
        paragraphs: [
          'We may revise these Terms periodically. The updated “Last updated” date indicates when changes take effect. Continued use after changes constitutes acceptance.',
        ],
      },
      {
        heading: '15. Governing law',
        paragraphs: [
          'These Terms are governed by the laws applicable in the operator’s place of residence, without regard to conflict-of-law rules, except where mandatory consumer protections in your country apply.',
        ],
      },
      {
        heading: '16. Severability',
        paragraphs: [
          'If any part of these Terms is found unenforceable, the remaining parts will remain in full force and effect.',
        ],
      },
      {
        heading: '17. Contact',
        paragraphs: [
          'For questions about these Terms, use the contact channels on https://github.com/matyson5235/miguelhub.',
        ],
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    intro:
      'Please read this Disclaimer carefully before using Miguel Hub. It supplements our Terms of Service and Privacy Policy.',
    sections: [
      {
        heading: '1. Entertainment / discovery only',
        paragraphs: [
          'Miguel Hub is an unofficial discovery interface. It is not a music store, streaming subscription, label portal, or official artist storefront.',
        ],
      },
      {
        heading: '2. Content ownership',
        paragraphs: [
          'All musical works, recordings, videos, and artwork referenced or embedded on Miguel Hub belong to their respective copyright owners. Miguel Hub does not claim ownership of third-party media.',
          'If you believe content is listed in error or that an embed should be removed, please open an issue or contact the repository maintainers so we can review the listing promptly.',
        ],
      },
      {
        heading: '3. Accuracy',
        paragraphs: [
          'Catalog titles, artists, tags, and categories are curated for browsing convenience and may contain mistakes, outdated names, or informal meme labels. Do not rely on Miguel Hub as an authoritative rights or metadata database.',
        ],
      },
      {
        heading: '4. Availability',
        paragraphs: [
          'YouTube may remove, geo-block, age-restrict, or monetize videos at any time. Embeds that worked yesterday may fail tomorrow for reasons outside our control.',
        ],
      },
      {
        heading: '5. No professional advice',
        paragraphs: [
          'Nothing on Miguel Hub constitutes legal, licensing, or business advice. If you need clearance for commercial use of a track, contact the rights holder or a qualified professional.',
        ],
      },
      {
        heading: '6. External links',
        paragraphs: [
          'Links to YouTube, Google policies, GitHub, or other sites are provided for convenience. We are not responsible for the content or practices of external sites.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    intro:
      'This Cookie Policy describes how cookies and similar technologies may be used in connection with Miguel Hub.',
    sections: [
      {
        heading: '1. What are cookies?',
        paragraphs: [
          'Cookies are small text files stored on your device by websites you visit. Similar technologies include local storage, pixels, and embedded-player storage used by third parties.',
        ],
      },
      {
        heading: '2. First-party cookies',
        paragraphs: [
          'Miguel Hub does not currently set first-party advertising or analytics cookies. The app may use browser local storage for UI preferences; that is not a cookie, but it is stored locally on your device.',
        ],
      },
      {
        heading: '3. Third-party cookies (YouTube / Google)',
        paragraphs: [
          'When a track modal loads a YouTube embed or when thumbnail requests hit YouTube’s servers, Google/YouTube may set or read cookies and collect usage data under their own policies.',
          'Those cookies are controlled by Google, not by Miguel Hub. Review Google’s cookie and privacy materials for details and choices: https://policies.google.com/technologies/cookies',
        ],
      },
      {
        heading: '4. Hosting / CDN',
        paragraphs: [
          'Our hosting provider may process technical request data required to deliver the site. Any cookies used solely by the host for security or delivery are governed by that provider’s documentation.',
        ],
      },
      {
        heading: '5. Your choices',
        paragraphs: [
          'Most browsers let you block or delete cookies. Blocking third-party cookies may prevent YouTube embeds from loading or remembering playback preferences.',
          'You can also clear Miguel Hub local storage via your browser’s site settings.',
        ],
      },
      {
        heading: '6. Updates',
        paragraphs: [
          'We may update this Cookie Policy when our practices change. Check the “Last updated” date on this page for the latest version.',
        ],
      },
    ],
  },
};

export function LegalPage({
  slug,
  onNavigate,
}: {
  slug: LegalSlug;
  onNavigate: (slug: LegalSlug | null) => void;
}) {
  const page = PAGES[slug];

  return (
    <article className="legal-page">
      <nav className="legal-nav" aria-label="Legal documents">
        {LEGAL_NAV.map((item) => (
          <button
            key={item.slug}
            type="button"
            className={`legal-nav-link ${item.slug === slug ? 'legal-nav-link-active' : ''}`}
            onClick={() => onNavigate(item.slug)}
            style={{ touchAction: 'manipulation' }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <header className="legal-header">
        <p className="legal-kicker">Legal</p>
        <h1 className="legal-title">{page.title}</h1>
        <p className="legal-updated">Last updated: {LAST_UPDATED}</p>
        <p className="legal-intro">{page.intro}</p>
      </header>

      <div className="legal-body">
        {page.sections.map((section) => (
          <section key={section.heading} className="legal-section">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={`${section.heading}-${i}`}>{p}</p>
            ))}
          </section>
        ))}
      </div>

      <p className="legal-back">
        <button
          type="button"
          className="legal-back-btn"
          onClick={() => onNavigate(null)}
          style={{ touchAction: 'manipulation' }}
        >
          ← Back to vault
        </button>
      </p>
    </article>
  );
}

export function isLegalSlug(value: string): value is LegalSlug {
  return value === 'privacy' || value === 'terms' || value === 'disclaimer' || value === 'cookies';
}
