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
      {items.map((item, i) => (
        <li key={i} style={{ color: 'var(--mu3)' }}><span style={{ color: 'var(--a3)' }}>›</span> {item}</li>
      ))}
    </ul>
  )
}

const TOC = [
  { id: 'acceptance',   label: 'Acceptance of Terms' },
  { id: 'eligibility',  label: 'Eligibility' },
  { id: 'use',          label: 'Permitted Use' },
  { id: 'prohibited',   label: 'Prohibited Conduct' },
  { id: 'discord',      label: 'Discord Compliance' },
  { id: 'premium',      label: 'Premium & Billing' },
  { id: 'refunds',      label: 'Refunds' },
  { id: 'ip',           label: 'Intellectual Property' },
  { id: 'dmca',         label: 'DMCA Policy' },
  { id: 'defamation',   label: 'Defamation Policy' },
  { id: 'policy',       label: 'Enforcement Policy' },
  { id: 'disclaimer',   label: 'Disclaimers' },
  { id: 'liability',    label: 'Limitation of Liability' },
  { id: 'changes',      label: 'Changes to Terms' },
  { id: 'contact',      label: 'Contact' },
]

export default function TermsPage() {
  return (
    <section style={{ background: 'var(--bg)', minHeight: '100vh', padding: 'clamp(60px,8vw,100px) clamp(16px,6vw,80px)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: 48, paddingBottom: 28, borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,180,240,.08)', border: '1px solid rgba(0,180,240,.22)', borderRadius: 100, padding: '4px 14px', fontFamily: 'var(--mono)', fontSize: '.62rem', color: 'var(--a3)', letterSpacing: '.1em', marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--a)', boxShadow: '0 0 6px var(--a)', display: 'inline-block' }} /> LEGAL
          </div>
          <h1 style={{ fontFamily: 'var(--mono)', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>Terms of Service</h1>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.78rem', color: 'var(--mu2)' }}>Last updated: <span style={{ color: 'var(--a3)' }}>January 1, 2026</span> &nbsp;•&nbsp; Effective immediately upon use.</p>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.82rem', color: 'var(--mu3)', marginTop: 12, lineHeight: 1.8 }}>
            Please read these Terms of Service carefully before using Wavii Music ("Wavii", "the Bot", "the Service"). By adding Wavii to your Discord server or interacting with it in any way, you agree to be bound by these terms.
          </p>
        </div>

        {/* Table of contents */}
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '22px 24px', marginBottom: 48 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '.7rem', color: 'var(--a3)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 14 }}>Table of Contents</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '6px 24px' }}>
            {TOC.map((t, i) => (
              <a key={t.id} href={`#${t.id}`} style={{ fontFamily: 'var(--mono)', fontSize: '.78rem', color: 'var(--mu2)', textDecoration: 'none', transition: 'color .18s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--a3)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--mu2)'}>
                <span style={{ color: 'var(--a3)', marginRight: 8 }}>{String(i + 1).padStart(2, '0')}.</span>{t.label}
              </a>
            ))}
          </div>
        </div>

        {/* Sections */}
        <Section id="acceptance" title="Acceptance of Terms">
          <P>By using Wavii Music in any Discord server, you agree to these Terms of Service and our Privacy Policy. These terms apply to all users, including server owners, administrators, and members.</P>
          <P>If you do not agree with any part of these terms, you must immediately stop using the Service and remove Wavii from your server.</P>
        </Section>

        <Section id="eligibility" title="Eligibility">
          <P>You must be at least 13 years old to use Wavii Music, in compliance with Discord's Terms of Service. If you are under 18, you must have parental or guardian consent.</P>
          <P>By using the Service, you represent and warrant that you meet all eligibility requirements. Discord's own Terms of Service also apply and take precedence where applicable.</P>
        </Section>

        <Section id="use" title="Permitted Use">
          <P>You may use Wavii Music to:</P>
          <UL items={['Stream music in Discord voice channels from permitted sources','Create and manage personal and server playlists','Apply audio filters and effects to music playback','Access bot statistics and server information','Upgrade to Premium for enhanced features']} />
          <P>Use of the Service is subject to continued compliance with these Terms and Discord's Community Guidelines.</P>
        </Section>

        <Section id="prohibited" title="Prohibited Conduct">
          <P>You may not use Wavii Music to:</P>
          <UL items={[
            'Violate any applicable local, national, or international law or regulation',
            'Stream, distribute, or share copyrighted content you do not have the right to use',
            'Attempt to reverse-engineer, decompile, or disassemble the bot',
            'Abuse, harass, threaten, or harm other users',
            'Spam commands or intentionally disrupt the Service',
            'Attempt to gain unauthorized access to the bot or its infrastructure',
            'Use the Service to promote hate speech, violence, or illegal activity',
            'Create fake or impersonating accounts or servers',
            'Sell, resell, or sublicense access to the Service without authorization',
          ]} />
          <P>Violations may result in immediate and permanent termination of access without refund.</P>
        </Section>

        <Section id="discord" title="Discord Compliance">
          <P>Wavii Music is a Discord application and operates in accordance with <a href="https://discord.com/terms" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--a3)', textDecoration: 'none' }}>Discord's Terms of Service</a> and <a href="https://discord.com/guidelines" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--a3)', textDecoration: 'none' }}>Community Guidelines</a>.</P>
          <P>By using Wavii, you also agree to be bound by Discord's Terms. Wavii does not control Discord's platform and is not responsible for Discord's actions or service interruptions.</P>
          <P>We comply with Discord's Developer Policy and Bot Terms of Service. We do not scrape user data, sell user information, or engage in prohibited automation.</P>
        </Section>

        <Section id="premium" title="Premium & Billing">
          <P>Wavii Music offers optional Premium subscriptions that provide enhanced features beyond the free tier. Subscription plans are billed monthly or annually as selected at time of purchase.</P>
          <UL items={[
            'All payments are processed securely through our payment processor',
            'Prices are displayed in USD and may be subject to applicable taxes',
            'Subscriptions auto-renew at the end of each billing period unless cancelled',
            'You may cancel your subscription at any time through your account settings',
            'Cancellation takes effect at the end of the current billing period — no prorated refunds for partial periods',
            'We reserve the right to modify pricing with 30 days advance notice',
          ]} />
        </Section>

        <Section id="refunds" title="Refunds">
          <P>We offer a 7-day money-back guarantee for first-time Premium subscribers. Refund requests must be submitted within 7 days of the initial purchase date through our Discord support server.</P>
          <UL items={[
            'Refunds are available only for first-time purchases within 7 days',
            'Subsequent subscription renewals are non-refundable',
            'Refunds are processed within 5-10 business days to the original payment method',
            'Abuse of the refund policy may result in account termination',
            'Annual subscriptions are non-refundable after 7 days from purchase',
          ]} />
          <P>To request a refund, contact us via our Discord support server with your order ID and reason for the request.</P>
        </Section>

        <Section id="ip" title="Intellectual Property">
          <P>All intellectual property rights in the Wavii Music service, including but not limited to the software, design, logo, and branding, are owned by or licensed to Wavii Music and its developers.</P>
          <P>You retain ownership of content you create (such as playlist names and descriptions) but grant Wavii a non-exclusive, royalty-free license to use such content to operate the Service.</P>
          <P>You may not use the Wavii name, logo, or branding without express written permission. Unauthorized use constitutes trademark infringement.</P>
        </Section>

        <Section id="dmca" title="DMCA Policy">
          <P>Wavii Music respects intellectual property rights and complies with the Digital Millennium Copyright Act (DMCA). We respond to valid DMCA takedown notices.</P>
          <P>If you believe your copyrighted work is being infringed, please provide us with:</P>
          <UL items={[
            'A description of the copyrighted work claimed to have been infringed',
            'The specific location (server, channel) where the infringement occurred',
            'Your contact information (name, address, email, phone)',
            'A statement of good faith belief that the use is not authorized by the copyright owner',
            'A statement that the information in the notice is accurate and that you are the copyright owner or authorized to act on their behalf',
            'Your physical or electronic signature',
          ]} />
          <P>Submit DMCA notices to our Discord support server or designated email. We will respond within 5-10 business days. Repeat infringers may be permanently banned from the Service.</P>
        </Section>

        <Section id="defamation" title="Defamation Policy">
          <P>Wavii Music does not tolerate defamatory content about individuals or organizations through our Service. Defamation includes false statements of fact presented as true that damage a person's or entity's reputation.</P>
          <P>If you believe content facilitated through our Service is defamatory:</P>
          <UL items={[
            'Contact us immediately via our Discord support server',
            'Provide evidence of the defamatory content and why it is false',
            'Provide your contact information for follow-up',
            'We will review all reports within 5 business days',
          ]} />
          <P>We reserve the right to take action against users who use our Service to engage in defamatory conduct, including immediate termination of access.</P>
        </Section>

        <Section id="policy" title="Enforcement Policy">
          <P>Wavii Music reserves the right to enforce these Terms at its sole discretion. Violations may result in:</P>
          <UL items={[
            'Warning issued to the server owner or user',
            'Temporary suspension of bot access (1-30 days)',
            'Permanent ban from using Wavii Music',
            'Reporting to Discord Trust & Safety for severe violations',
            'Legal action for violations involving fraud, theft, or illegal activity',
          ]} />
          <P>We aim to apply enforcement consistently and fairly. Users may appeal enforcement decisions by contacting our support team with relevant evidence.</P>
        </Section>

        <Section id="disclaimer" title="Disclaimers">
          <P>Wavii Music is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that:</P>
          <UL items={[
            'The Service will be uninterrupted, error-free, or completely secure',
            'Any content streamed through the Service will be accurate or up-to-date',
            'The Service will meet your specific requirements',
            'Defects will be corrected within any specific timeframe',
          ]} />
          <P>Music availability depends on third-party platforms (YouTube, Spotify, etc.) and may change without notice. Wavii is not responsible for content removed by those platforms.</P>
        </Section>

        <Section id="liability" title="Limitation of Liability">
          <P>To the maximum extent permitted by applicable law, Wavii Music and its developers shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising out of or related to your use of the Service.</P>
          <P>Our total liability to you for any claims arising from these Terms or your use of the Service shall not exceed the amount you paid us (if any) in the 12 months preceding the claim.</P>
        </Section>

        <Section id="changes" title="Changes to Terms">
          <P>We reserve the right to modify these Terms at any time. When we make material changes, we will notify users through our Discord support server and update the "Last updated" date at the top of this page.</P>
          <P>Your continued use of Wavii Music after changes are posted constitutes your acceptance of the updated Terms. If you disagree with the changes, you must stop using the Service.</P>
        </Section>

        <Section id="contact" title="Contact">
          <P>If you have questions about these Terms, please contact us through:</P>
          <UL items={['Discord Support Server (preferred)', 'Discord: via the /support command in any server with Wavii']} />
          <P>We aim to respond to all inquiries within 48 business hours.</P>
        </Section>

        {/* Link to privacy */}
        <div style={{ textAlign: 'center', paddingTop: 28, borderTop: '1px solid var(--border)' }}>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '.8rem', color: 'var(--mu3)', marginBottom: 16 }}>
            Also read our <Link href="/privacy" style={{ color: 'var(--a3)', textDecoration: 'none' }}>Privacy Policy</Link>
          </p>
          <Link href="/" style={{ fontFamily: 'var(--mono)', fontSize: '.78rem', color: 'var(--mu2)', textDecoration: 'none', transition: 'color .2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--a3)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--mu2)'}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
