const LAST_UPDATED = 'November 30, 2026';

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
      'This Privacy Policy explains how Miguelhub (“we”, “us”, or “our”) handles information when you visit miguelhub.vercel.app or use the Miguelhub web application.',
    sections: [
      {
        heading: '1. Who we are',
        paragraphs: [
          'Miguelhub is a browser-based music discovery vault that embeds publicly available YouTube videos so you can browse and play Montagem, Neck Hurt Funk, Mega Funk, Baile, and Phonk tracks.',
          'We do not operate user accounts, paid subscriptions, or a signup flow.',
        ],
      },
      {
        heading: '2. Information we collect',
        paragraphs: [
          'Miguelhub itself does not require you to create an account and does not intentionally collect personal identifiers such as your name, email address, or payment details.',
          'Like most websites, our hosting provider (Vercel) may automatically process standard server and CDN logs such as IP address, user agent, request URL, and approximate timing. Those logs are controlled by the host and used for security, reliability, and abuse prevention.',
          'If you contact us by email or another channel you choose, we will process the information you voluntarily send so we can respond.',
        ],
      },
      {
        heading: '3. Local storage on your device',
        paragraphs: [
          'Miguelhub may store preferences or browsing state in your browser’s localStorage (for example filters or UI state). This data stays on your device and is not transmitted to our servers as part of a user profile.',
          'You can clear localStorage at any time through your browser settings.',
        ],
      },
      {
        heading: '4. Third-party services (YouTube)',
        paragraphs: [
          'Playback uses YouTube embeds (including youtube-nocookie.com where available) and YouTube thumbnail images. When you open or play a track, YouTube may set cookies or similar technologies and collect data according to Google’s policies.',
          'All embedded videos, audio, lyrics, and uploads are created and hosted solely by their respective YouTube creators and YouTube/Google—not by Miguel Hub. We do not author, endorse, or assume responsibility for any offensive, explicit, or hateful content that may appear in a third-party YouTube video. If you encounter an objectionable video, you can report it directly to YouTube or open an issue on our GitHub repository so we can remove the embed.',
          'We do not control YouTube’s tracking, ads, or data practices. Please review Google’s Privacy Policy and YouTube Terms of Service for details: https://policies.google.com/privacy and https://www.youtube.com/t/terms',
        ],
      },
      {
        heading: '5. Cookies',
        paragraphs: [
          'Miguelhub does not set first-party analytics or advertising cookies. Embedded YouTube players and related Google services may set their own cookies when content loads. See our Cookie Policy for more detail.',
        ],
      },
      {
        heading: '6. How we use information',
        paragraphs: [
          'Any technical logs processed by our host are used to operate, secure, and improve the service. We do not sell personal information.',
        ],
      },
      {
        heading: '7. Data retention',
        paragraphs: [
          'We do not maintain a separate personal-data database for site visitors. Hosting logs are retained according to Vercel’s practices. Local storage remains until you clear it.',
        ],
      },
      {
        heading: '8. Children’s privacy',
        paragraphs: [
          'Miguelhub is not directed at children under 13 (or the equivalent minimum age in your jurisdiction). We do not knowingly collect personal information from children.',
        ],
      },
      {
        heading: '9. International visitors',
        paragraphs: [
          'The site may be accessed from outside the country where our hosting infrastructure is located. By using Miguelhub you understand that technical processing may occur in the regions used by our providers.',
        ],
      },
      {
        heading: '10. Your choices',
        paragraphs: [
          'You can stop using the site, clear browser storage, block third-party cookies, or use browser privacy controls. YouTube embeds may not function fully if third-party cookies or media are blocked.',
        ],
      },
      {
        heading: '11. Changes',
        paragraphs: [
          'We may update this Privacy Policy from time to time. The “Last updated” date at the top of this page will change when we do. Continued use of Miguelhub after an update means you accept the revised policy.',
        ],
      },
      {
        heading: '12. Contact',
        paragraphs: [
          'Questions about this Privacy Policy can be sent via the contact method listed on the GitHub repository for this project: https://github.com/matyson5235/miguelhub',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    intro:
      'These Terms of Service (“Terms”) govern your access to and use of Miguelhub. By using the site, you agree to these Terms.',
    sections: [
      {
        heading: '1. The service',
        paragraphs: [
          'Miguelhub provides a curated interface for discovering and playing selected YouTube-hosted tracks related to Montagem, Neck Hurt Funk, Mega Funk, Baile, Phonk, and similar styles.',
          'The service is provided free of charge on an “as is” and “as available” basis. Features may change, break, or be discontinued at any time without notice.',
        ],
      },
      {
        heading: '2. Eligibility and acceptable use',
        paragraphs: [
          'You agree to use Miguelhub only for lawful purposes and in a way that does not harm the site, other users, or third parties.',
          'You must not attempt to scrape, overload, reverse engineer, or disrupt the site; misuse embeds; or use Miguelhub to distribute malware, spam, or unlawful content.',
        ],
      },
      {
        heading: '3. Third-party content and YouTube',
        paragraphs: [
          'Audio and video played through Miguel Hub are created, uploaded, and hosted solely by independent YouTube creators and YouTube / Google, not by Miguel Hub. Titles, artists, thumbnails, and embeds are indexed for discovery and convenience only.',
          'Miguel Hub does not author, verify, endorse, or assume any responsibility or liability for the content, lyrics, audio, visuals, or viewpoints of any third-party YouTube video—including any offensive, explicit, or hateful material that may appear in a creator’s upload. Responsibility for any such content rests solely with the respective YouTube creator and YouTube / Google.',
          'If you believe an embedded video is hateful, unlawful, or otherwise should not be listed, please report it directly to YouTube and open an issue on our GitHub repository so we can review and remove the embed.',
          'Your use of embedded players is also subject to YouTube’s Terms of Service and Google’s policies. Miguel Hub does not grant you any license to download, copy, redistribute, or commercially exploit third-party content beyond what YouTube already permits.',
        ],
      },
      {
        heading: '4. Intellectual property',
        paragraphs: [
          'The Miguelhub name, site design, layout, and original interface code are protected by applicable intellectual property laws. You may not copy or rebrand the site as your own product without permission.',
          'Track titles, artwork, and underlying musical works remain the property of their respective rights holders.',
        ],
      },
      {
        heading: '5. No affiliation',
        paragraphs: [
          'Miguelhub is an independent fan / discovery project. Unless expressly stated, we are not affiliated with, endorsed by, or sponsored by YouTube, Google, or the artists and labels whose works appear via embeds.',
        ],
      },
      {
        heading: '6. Disclaimers',
        paragraphs: [
          'To the fullest extent permitted by law, Miguelhub disclaims all warranties, express or implied, including merchantability, fitness for a particular purpose, and non-infringement.',
          'We do not warrant that playback will be uninterrupted, that embeds will remain available, or that catalog metadata is complete or error-free.',
        ],
      },
      {
        heading: '7. Limitation of liability',
        paragraphs: [
          'To the fullest extent permitted by law, Miguelhub and its operators will not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, profits, or goodwill arising from your use of the site.',
          'If liability cannot be excluded, it is limited to the greater of (a) the amount you paid us to use the service in the prior 12 months (currently $0) or (b) USD $50.',
        ],
      },
      {
        heading: '8. Indemnity',
        paragraphs: [
          'You agree to defend and hold harmless Miguelhub and its operators from claims arising out of your misuse of the service or your violation of these Terms or applicable law.',
        ],
      },
      {
        heading: '9. Termination',
        paragraphs: [
          'We may suspend or stop offering Miguelhub at any time. Provisions that by their nature should survive (including disclaimers, limitations of liability, and intellectual property terms) will survive.',
        ],
      },
      {
        heading: '10. Changes to these Terms',
        paragraphs: [
          'We may revise these Terms periodically. The updated “Last updated” date indicates when changes take effect. Continued use after changes constitutes acceptance.',
        ],
      },
      {
        heading: '11. Governing law',
        paragraphs: [
          'These Terms are governed by the laws applicable in the operator’s place of residence, without regard to conflict-of-law rules, except where mandatory consumer protections in your country apply.',
        ],
      },
      {
        heading: '12. Contact',
        paragraphs: [
          'For questions about these Terms, use the contact channels on https://github.com/matyson5235/miguelhub',
        ],
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    intro:
      'Please read this Disclaimer carefully before using Miguelhub. It supplements our Terms of Service and Privacy Policy.',
    sections: [
      {
        heading: '1. Entertainment / discovery only',
        paragraphs: [
          'Miguelhub is an unofficial discovery interface. It is not a music store, streaming subscription, label portal, or official artist storefront.',
        ],
      },
      {
        heading: '2. Content ownership',
        paragraphs: [
          'All musical works, recordings, videos, and artwork referenced or embedded on Miguelhub belong to their respective copyright owners. Miguelhub does not claim ownership of third-party media.',
          'If you believe content is listed in error or that an embed should be removed, please open an issue or contact the repository maintainers so we can review the listing promptly.',
        ],
      },
      {
        heading: '3. Accuracy',
        paragraphs: [
          'Catalog titles, artists, tags, and categories are curated for browsing convenience and may contain mistakes, outdated names, or informal meme labels. Do not rely on Miguelhub as an authoritative rights or metadata database.',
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
          'Nothing on Miguelhub constitutes legal, licensing, or business advice. If you need clearance for commercial use of a track, contact the rights holder or a qualified professional.',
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
      'This Cookie Policy describes how cookies and similar technologies may be used in connection with Miguelhub.',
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
          'Miguelhub does not currently set first-party advertising or analytics cookies. The app may use browser localStorage for UI preferences; that is not a cookie, but it is stored locally on your device.',
        ],
      },
      {
        heading: '3. Third-party cookies (YouTube / Google)',
        paragraphs: [
          'When a track modal loads a YouTube embed or when thumbnail requests hit YouTube’s servers, Google/YouTube may set or read cookies and collect usage data under their own policies.',
          'Those cookies are controlled by Google, not by Miguelhub. Review Google’s cookie and privacy materials for details and choices: https://policies.google.com/technologies/cookies',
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
          'You can also clear Miguelhub localStorage via your browser’s site settings.',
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
