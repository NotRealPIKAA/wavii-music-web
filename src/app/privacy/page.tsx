'use client'
import Link from 'next/link'

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} style={{ marginBottom: 48, scrollMarginTop: 90 }}>
      <h2 style={{ fontFamily: 'var(--mono)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--a3)', marginBottom: 16, paddingBottom: 10, borderBottom: '1px solid var(--border)', letterSpacing: '.04em' }}>
        {'>'} {title}
      </h2>
      <div style={{ fontFamily: 'var(--mono)', fontSize: '.82rem', color: 'var(--mu3)', lineHeight: 1.9 }}>
        {children}
      </div>
    </div>
  )
}

function P({ children }: { children: React.ReactNode }) {
  return <p style={{ marginBottom: 14 }}>{children}</p>
}

function UL({ items }: { items: string[] }) {
  return (
    <ul style={{ paddingLeft: 20, marginBottom: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
      {items.map((item, i) => <li key={i}><span style={{ color: 'var(--a3)' }}>›</span> {item}</li>)}
    </ul>
  )
}

const TOC = [
  { id: 'overview',   label: 'Overview' },
  { id: 'data',       label: 'Data We Collect' },
  { id: 'nodata',     label: 'Data We Do NOT Collect' },
  { id: 'use',        label: 'How We Use Data' },
  { id: 'sharing',    label: 'Data Sharing' },
  { id: 'retention',  label: 'Data Retention' },
  { id: 'security',   label: 'Security' },
  { id: 'discord',    label: 'Discord & Third Parties' },
  { id: 'children',   label: "Children's Privacy" },
  { id: 'rights',     label: 'Your Rights' },
  { id: 'cookies',    label: 'Cookies & Website' },
  { id: 'changes',    label: 'Policy Changes' },
  { id: 'contact',    label: 'Contact' },
]

export default function PrivacyPage() {
  return (
    <section style={{ background: 'var(--bg)', minHeight: '100vh', padding: 'clamp(60px,8vw,100px) clamp(16px,6vw,80px)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: 48, paddingBottom: 28, borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,180,240,.08)', border: '1px solid rgba(0,180,240,.22)', borderRadius: 100, padding: '4px 14px', fontFamily: 'var(--mono)', fontSize: '.62rem', color: 'var(--a3)', letterSpacing: '.1em', marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--a)', boxShadow: '0 0 6px var(--a)', display: 'inline-block' }} /> LEGAL
          </div>
          <h1 style={{ fontFamily: 'var(--mono)', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>Privacy Policy</h1>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.78rem', color: 'var(--mu2)' }}>Last updated: <span style={{ color: 'var(--a3)' }}>January 1, 2026</span> &nbsp;•&nbsp; GDPR & CCPA compliant</p>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.82rem', color: 'var(--mu3)', marginTop: 12, lineHeight: 1.8 }}>
            Your privacy matters to us. This Privacy Policy explains what information Wavii Music collects, how it is used, and your rights regarding that data. We designed Wavii with privacy-first principles — we collect only the minimum data necessary to operate the Service.
          </p>
          {/* TL;DR box */}
          <div style={{ marginTop: 20, background: 'rgba(0,180,240,.06)', border: '1px solid rgba(0,180,240,.18)', borderRadius: 10, padding: '16px 20px' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--a3)', letterSpacing: '.08em', marginBottom: 10, fontWeight: 700 }}>TL;DR</div>
            <p style={{ fontFamily: 'var(--mono)', fontSize: '.8rem', color: 'var(--mu3)', lineHeight: 1.75 }}>
              We store only what's needed to run the bot (server IDs, settings). We <strong style={{ color: 'var(--text)' }}>never</strong> sell your data, store message content, or track you across servers. You can request deletion of your data at any time.
            </p>
          </div>
        </div>

        {/* TOC */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '22px 24px', marginBottom: 48 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--a3)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 14 }}>Table of Contents</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: '6px 24px' }}>
            {TOC.map((t, i) => (
              <a key={t.id} href={`#${t.id}`}
                style={{ fontFamily: 'var(--mono)', fontSize: '.78rem', color: 'var(--mu2)', textDecoration: 'none', transition: 'color .18s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--a3)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--mu2)'}>
                <span style={{ color: 'var(--a3)', marginRight: 8 }}>{String(i + 1).padStart(2, '0')}.</span>{t.label}
              </a>
            ))}
          </div>
        </div>

        <Section id="overview" title="Overview">
          <P>Wavii Music ("we", "our", "the Bot") is a Discord music bot. This Privacy Policy applies to all users of the Wavii Music Discord bot and the associated website at waviimusic.in (the "Service").</P>
          <P>We are committed to protecting your personal information and your right to privacy. This policy is designed to comply with the General Data Protection Regulation (GDPR), California Consumer Privacy Act (CCPA), and Discord's Developer Policy.</P>
        </Section>

        <Section id="data" title="Data We Collect">
          <P>Wavii collects the minimum data necessary to function. We collect and store:</P>
          <UL items={[
            'Guild (Server) ID — to store per-server settings and preferences',
            'User ID — to associate playlists, preferences and Premium status with your account',
            'Voice channel IDs — temporarily, during active playback sessions only',
            'Command inputs — processed in real-time, not stored permanently (e.g. song search queries)',
            'Premium subscription status — whether your account has an active subscription',
            'Playlist data — names, track lists, and metadata you explicitly create and save',
            'Bot configuration — prefix, volume defaults, filter preferences, auto-role settings',
            'Usage statistics — anonymous, aggregated counts (commands used, songs played) for improving the Service',
          ]} />
          <P>All data is stored securely on encrypted servers. We use industry-standard security practices to protect stored data.</P>
        </Section>

        <Section id="nodata" title="Data We Do NOT Collect">
          <P>We are explicit about what we do not collect or store:</P>
          <UL items={[
            'Message content — we do not read, store, or log the content of your Discord messages',
            'Voice audio — we do not record or store any audio from voice channels',
            'Personal information — we do not collect real names, email addresses, phone numbers, or physical addresses',
            'Payment details — all payment processing is handled by our payment processor; we never see or store your card details',
            'Browsing history or cross-server tracking data',
            'IP addresses of individual users (only aggregate/anonymized access logs)',
            'Profile pictures or profile bios',
          ]} />
        </Section>

        <Section id="use" title="How We Use Data">
          <P>We use the data we collect solely to:</P>
          <UL items={[
            'Provide and operate the Wavii Music service',
            'Remember your server and user preferences across sessions',
            'Manage and display playlists you have created',
            'Verify Premium subscription status and grant appropriate features',
            'Improve the reliability, performance, and features of the bot',
            'Detect and prevent abuse, spam, or Terms of Service violations',
            'Respond to support requests and enforce our policies',
          ]} />
          <P>We do not use your data for advertising, marketing to third parties, or any purpose beyond operating and improving the Service.</P>
        </Section>

        <Section id="sharing" title="Data Sharing">
          <P>We do not sell, rent, or trade your personal data to any third parties. We may share data only in the following limited circumstances:</P>
          <UL items={[
            'Service providers: We may use trusted third-party providers (e.g. database hosting, analytics) who access data only to provide services on our behalf and are bound by strict confidentiality agreements',
            'Legal requirements: We may disclose data if required by law, court order, or governmental authority',
            'Safety: If we believe disclosure is necessary to protect the rights, property, or safety of our users or the public',
            'Discord: Discord has access to bot activity data through their platform as part of normal bot operation',
          ]} />
        </Section>

        <Section id="retention" title="Data Retention">
          <P>We retain data only for as long as necessary to provide the Service:</P>
          <UL items={[
            'Server configuration data: Retained while the bot is in your server; deleted within 30 days after the bot is removed',
            'Playlist data: Retained until you delete it or request deletion',
            'Premium subscription data: Retained for the duration of the subscription plus 90 days',
            'Anonymous usage statistics: Retained for up to 2 years for trend analysis',
          ]} />
          <P>You can request deletion of all your data at any time by contacting us through our Discord support server.</P>
        </Section>

        <Section id="security" title="Security">
          <P>We take the security of your data seriously. Our security measures include:</P>
          <UL items={[
            'All data is stored on encrypted servers using AES-256 encryption at rest',
            'All data transmissions are encrypted using TLS 1.2 or higher',
            'Access to the database is restricted to authorized personnel only',
            'Regular security audits and vulnerability assessments',
            'Incident response plan for potential data breaches',
          ]} />
          <P>In the event of a data breach that affects your personal data, we will notify affected users within 72 hours of becoming aware of the breach, in accordance with applicable law.</P>
        </Section>

        <Section id="discord" title="Discord & Third Parties">
          <P>Wavii Music operates on Discord's platform and is subject to <a href="https://discord.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--a3)', textDecoration: 'none' }}>Discord's Privacy Policy</a>. Discord independently collects and processes your data as a platform, and their policies govern that collection.</P>
          <P>To play music, we may interact with third-party services such as YouTube, Spotify, SoundCloud, and others. These services have their own privacy policies, and we encourage you to review them. We transmit only the minimum data necessary (such as search queries) to retrieve music.</P>
          <P>We use payment processors for Premium subscriptions. These processors are PCI-DSS compliant and we never store your payment card information.</P>
        </Section>

        <Section id="children" title="Children's Privacy">
          <P>Wavii Music is not directed at children under the age of 13. We do not knowingly collect personal data from children under 13. If you believe a child under 13 has provided us with personal information, please contact us immediately and we will delete that data.</P>
          <P>This aligns with Discord's own minimum age requirement of 13 years old and applicable laws including COPPA (Children's Online Privacy Protection Act).</P>
        </Section>

        <Section id="rights" title="Your Rights">
          <P>Depending on your location, you may have the following rights regarding your data:</P>
          <UL items={[
            'Right to Access: Request a copy of the data we hold about you',
            'Right to Rectification: Request correction of inaccurate data',
            'Right to Erasure ("Right to be forgotten"): Request deletion of all your data',
            'Right to Restriction: Request that we limit how we use your data',
            'Right to Data Portability: Request your data in a machine-readable format',
            'Right to Object: Object to our processing of your data',
            'Right to Withdraw Consent: Withdraw consent at any time where processing is based on consent',
          ]} />
          <P>To exercise any of these rights, contact us via our Discord support server. We will respond within 30 days. We may need to verify your identity before processing requests.</P>
          <P>For CCPA rights (California residents): You have the right to know what personal information we collect, the right to delete it, and the right to opt-out of its sale (we do not sell data). We do not discriminate against you for exercising these rights.</P>
        </Section>

        <Section id="cookies" title="Cookies & Website">
          <P>The Wavii Music website (waviimusic.in) may use minimal cookies or local storage to:</P>
          <UL items={[
            'Remember your session if you log in to a dashboard',
            'Store your display preferences (theme, language)',
            'Maintain basic analytics to understand page traffic (anonymized)',
          ]} />
          <P>We do not use advertising cookies or third-party tracking cookies. You can disable cookies in your browser settings, though some features may not function correctly without them.</P>
        </Section>

        <Section id="changes" title="Policy Changes">
          <P>We may update this Privacy Policy from time to time. When we make material changes, we will notify users through our Discord support server and update the "Last updated" date at the top of this page.</P>
          <P>We encourage you to review this Policy periodically. Continued use of Wavii Music after changes constitutes acceptance of the updated Policy.</P>
        </Section>

        <Section id="contact" title="Contact">
          <P>If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us:</P>
          <UL items={['Discord Support Server — fastest response time', 'Use the /support command in any server with Wavii for the invite link']} />
          <P>We are committed to resolving privacy-related concerns within 30 days of receipt.</P>
        </Section>

        {/* Links */}
        <div style={{ textAlign: 'center', paddingTop: 28, borderTop: '1px solid var(--border)' }}>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.8rem', color: 'var(--mu3)', marginBottom: 16 }}>
            Also read our <Link href="/terms" style={{ color: 'var(--a3)', textDecoration: 'none' }}>Terms of Service</Link>
          </p>
          <Link href="/" style={{ fontFamily: 'var(--mono)', fontSize: '.78rem', color: 'var(--mu2)', textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--a3)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--mu2)'}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
