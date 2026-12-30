import Link from 'next/link'
import { WhatsAppLink } from '@/components/site/WhatsApp'
import { CONTACT_EMAIL, GA_MEASUREMENT_ID, OWNER, PHONE_DISPLAY } from '@/lib/seo'
import { CONSENT_KEY, CONSENT_MONTHS, legalPath } from '@/lib/content/legal'
import { CookieSettingsButton } from '@/components/site/CookieConsent'

const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
const Wa = () => <WhatsAppLink>{PHONE_DISPLAY}</WhatsAppLink>
const gaCookie = `_ga_${GA_MEASUREMENT_ID.replace(/^G-/, '')}`

function Owner() {
  return (
    <ul>
      <li><strong>Owner:</strong> {OWNER.name}, a Finnish sole trader (toiminimi)</li>
      <li><strong>Trade name:</strong> Zevu</li>
      <li><strong>Finnish Business ID (Y-tunnus):</strong> {OWNER.businessId}</li>
      <li><strong>Registered address:</strong> {OWNER.address}</li>
      <li><strong>Email:</strong> <Mail /></li>
      <li><strong>Phone / WhatsApp:</strong> <Wa /></li>
      <li><strong>Register:</strong> Finnish Trade Register (Kaupparekisteri), kept by the Finnish Patent and Registration Office (PRH), Business ID {OWNER.businessId}</li>
      <li><strong>Website:</strong> zevu.cc</li>
    </ul>
  )
}

export function LegalNoticeEn() {
  return (
    <>
      <p>This legal notice gives the information required by Article 10 of Spain’s Law 34/2002 on information society services and electronic commerce (LSSI-CE) and by the EU Directive on electronic commerce it implements.</p>

      <h2>1. Who runs this website</h2>
      <Owner />

      <h2>2. What the website is for</h2>
      <p>zevu.cc presents the web design and development services Zevu offers to restaurants, bars, coffee shops and other businesses, and lets visitors ask for a free demo or send an enquiry. Using the website means accepting this notice. Contracted services are governed by the offer or contract agreed with each client.</p>

      <h2>3. Intellectual property</h2>
      <p>The design, code, texts, graphics, logos and other content on this website belong to {OWNER.name} or are used with permission from their owners. You may view the website and share links to it. You may not copy, reproduce, distribute, publicly communicate or transform its content, in whole or in part, for commercial purposes without our written permission.</p>
      <p>Names and brands of other businesses that appear on the website belong to their owners. Website concepts shown on the site are design examples.</p>

      <h2>4. Liability for content</h2>
      <p>We keep the content accurate and up to date, but it is general information and may contain errors or become outdated. Prices and conditions are binding only once confirmed in a written offer. We are not liable for damage caused by using the website or relying on its information, except where the law does not allow that liability to be excluded.</p>
      <p>We try to keep the website available and secure, but we cannot guarantee uninterrupted access or that it will be free of errors, and we may change or suspend it at any time.</p>

      <h2>5. Links</h2>
      <p>The website links to third-party sites and services such as WhatsApp. We do not control those sites and are not responsible for their content, availability or privacy practices. A link does not mean we endorse or are associated with the linked site. If you become aware of a link to unlawful content, please tell us at <Mail /> and we will remove it promptly.</p>

      <h2>6. Data protection and cookies</h2>
      <p>How we handle personal data is explained in our <Link href={legalPath('en', 'privacy')}>privacy policy</Link>, and the cookies we use in our <Link href={legalPath('en', 'cookies')}>cookie policy</Link>.</p>

      <h2>7. Applicable law and jurisdiction</h2>
      <p>This website and this notice are governed by Finnish law. Disputes are subject to the competent courts of Finland. If you are a consumer, this does not take away the protection of the mandatory rules of the country where you live or your right to go to the courts there.</p>
    </>
  )
}

export function PrivacyEn() {
  return (
    <>
      <p>This policy explains how we handle personal data when you visit zevu.cc, ask for a free website preview (demo), send us an enquiry or become a client. It is written to meet Article 13 of the EU General Data Protection Regulation (GDPR).</p>

      <h2>1. Who is responsible for your data</h2>
      <p>The data controller is:</p>
      <Owner />
      <p>We have not appointed a data protection officer, as the law does not require one for a business our size. For anything about your data, write to <Mail />.</p>

      <h2>2. What data we collect</h2>
      <h3>Demo and contact forms</h3>
      <p>When you fill in a form on the homepage, the sector pages (restaurants, bars, coffee shops and other businesses), the demo page or the contact page, in English or Spanish, we receive:</p>
      <ul>
        <li>type of business (restaurant, bar, coffee shop or other)</li>
        <li>your name (not asked on the demo page)</li>
        <li>business name</li>
        <li>email address and phone / WhatsApp number (on the demo page, only the one you choose to give; on the other forms the phone number is optional)</li>
        <li>a link to your website, Instagram or Google Maps listing (on the demo page you can write your town instead, or leave it empty; required on the homepage and sector page forms; optional on the contact form)</li>
        <li>your message (optional, not asked on the demo page)</li>
        <li>the page you sent the form from and, if you came from the prices section, the package you picked</li>
        <li>if you arrived from one of our ads or another link we have labelled, the label in that link: where the link was placed, the campaign and the name of the ad. We use it to understand which ads work. It is the same for everyone who clicks that link, and we do not store it on your device</li>
        <li>that you ticked the privacy policy checkbox</li>
      </ul>
      <p>Fields marked as required are needed to prepare your demo or reply to you. Without them we cannot do so.</p>
      <h3>Information about your business that we look up</h3>
      <p>To build your demo we use the public information at the link you send us, or that we find by your business name and town, such as your business name, menu, opening hours and photos.</p>
      <h3>Clients</h3>
      <p>If you hire us, we also handle the details needed to deliver and invoice the service: contact and billing details, the content you send us for your website, and our correspondence.</p>
      <h3>Technical data</h3>
      <p>Like any website, our hosting provider receives your IP address, browser details and the pages you request, to deliver the site and protect it from abuse. When you send a form, a one-way hash of your IP address is stored for 10 minutes to limit repeated submissions. With your consent only, Google Analytics, Google Ads and the Meta Pixel collect information about your visit (see the <Link href={legalPath('en', 'cookies')}>cookie policy</Link>). If you accept advertising cookies, Google Ads receives the click on our ad that brought you here, the pages you visit, your IP address, browser details, the identifiers in its cookies and the fact that a demo request was sent or a WhatsApp link was clicked. Meta receives the pages you visit, your IP address, browser details, the identifiers in its cookies and the fact that a demo request was sent or a WhatsApp link was clicked. We do not send Google Ads or Meta anything you type in our forms.</p>
      <h3>WhatsApp and email</h3>
      <p>If you write to us by email or WhatsApp, we receive your contact details and whatever you send us.</p>

      <h2>3. Why we use it and on what legal basis</h2>
      <div className="zv-table">
        <table>
          <thead><tr><th>Purpose</th><th>Legal basis (GDPR)</th></tr></thead>
          <tbody>
            <tr><td>Preparing the free demo you ask for</td><td>Steps taken at your request before entering into a contract (Art. 6.1.b)</td></tr>
            <tr><td>Replying to enquiries about our services and sending you an offer</td><td>Steps taken at your request before entering into a contract (Art. 6.1.b); for general questions not about our services, our legitimate interest in answering the people who contact us (Art. 6.1.f)</td></tr>
            <tr><td>Delivering and invoicing the services you hire</td><td>Performance of the contract (Art. 6.1.b)</td></tr>
            <tr><td>Keeping accounting records and invoices</td><td>Compliance with legal obligations, in particular Finnish accounting and tax law (Art. 6.1.c)</td></tr>
            <tr><td>Keeping the website secure, preventing spam and abuse of the forms, and defending legal claims</td><td>Our legitimate interest in protecting the website and our business (Art. 6.1.f)</td></tr>
            <tr><td>Understanding which of our ads lead to enquiries, from the label in the link you arrived from</td><td>Our legitimate interest in knowing which ads work (Art. 6.1.f)</td></tr>
            <tr><td>Measuring visits with Google Analytics</td><td>Your consent (Art. 6.1.a), which you can withdraw at any time</td></tr>
            <tr><td>Measuring and improving our Google ads</td><td>Your consent (Art. 6.1.a), which you can withdraw at any time</td></tr>
            <tr><td>Measuring and improving our ads on Facebook and Instagram with the Meta Pixel</td><td>Your consent (Art. 6.1.a), which you can withdraw at any time</td></tr>
          </tbody>
        </table>
      </div>
      <p>Where we rely on legitimate interest, we have weighed it against your rights and kept the processing to what is necessary. You can object to it at any time (see section 7).</p>
      <p>We do not send newsletters or marketing emails, and we do not sell your data.</p>

      <h2>4. Who receives your data</h2>
      <p>We use these service providers. They process data on our behalf, only on our instructions, under a data processing agreement:</p>
      <ul>
        <li><strong>Vercel Inc.</strong> (USA): website hosting and content delivery. Processes the technical data of every visit and the form data passing through the site.</li>
        <li><strong>Upstash, Inc.</strong> (USA): database where form submissions and the temporary hashed IP addresses are stored. The database is hosted in the European Union.</li>
        <li><strong>Resend</strong> (USA): sends us the email notification of each form submission, with its content.</li>
        <li><strong>Google Ireland Limited</strong> and <strong>Google LLC</strong> (USA): Google Analytics, only if you accept statistics cookies.</li>
        <li><strong>Google Ireland Limited</strong> (Google Workspace, Gmail): email inbox for hey@zevu.cc and for the form notifications. Holds your emails to us and the notification of each form you send.</li>
        <li><strong>Stripe Payments Europe, Limited</strong> (Ireland) and <strong>Stripe, LLC</strong> (USA): invoicing and payments for clients. For some purposes, such as fraud prevention and its own legal obligations, Stripe acts as an independent controller under <a href="https://stripe.com/privacy" target="_blank" rel="noreferrer">its own privacy policy</a>.</li>
      </ul>
      <p>If you accept advertising cookies, <strong>Google Ireland Limited</strong> (Gordon House, Barrow Street, Dublin 4, Ireland) and <strong>Google LLC</strong> (USA) also receive data for Google Ads, to measure and improve our ads on Google. Here Google does not act as our processor. Under its <a href="https://business.safety.google/adscontrollerterms/" target="_blank" rel="noreferrer">data protection terms for Google Ads</a>, Google and we are independent controllers: each decides on its own use of the data and answers for it. <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google’s privacy policy</a> explains what it does with the data and how to use your rights with Google.</p>
      <p>If you accept advertising cookies, the Meta Pixel collects data about your visit and sends it to <strong>Meta Platforms Ireland Limited</strong> (Merrion Road, Dublin 4, D04 X2K5, Ireland), to measure and improve our ads. Meta does not act as our processor here:</p>
      <ul>
        <li><strong>Collecting the data and sending it to Meta:</strong> Meta and we are joint controllers (Art. 26 GDPR). Under <a href="https://www.facebook.com/legal/controller_addendum" target="_blank" rel="noreferrer">our agreement with Meta</a>, we inform you and Meta answers requests about the data it stores. We are also the ones who ask for your consent. You can use your rights with either of us.</li>
        <li><strong>What Meta does with the data afterwards:</strong> Meta is an independent controller and uses it for its own purposes, including personalising ads. <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noreferrer">Meta’s privacy policy</a> explains this, its legal bases, how to contact its data protection officer and how to use your rights with Meta.</li>
      </ul>
      <p>If you contact us on WhatsApp, your messages are handled by WhatsApp (Meta) under its own terms and privacy policy.</p>
      <p>We may also disclose data to public authorities, such as the tax administration, when the law requires it.</p>

      <h2>5. Transfers outside the EU/EEA</h2>
      <p>Vercel, Upstash, Resend, Google and Stripe are companies based in, or belonging to groups based in, the United States, so your data may be transferred there or accessed from there, even where it is stored in the EU. Each of them is certified under the EU-U.S. Data Privacy Framework, which the European Commission has recognised as giving an adequate level of protection (Art. 45 GDPR). Their data processing agreements also include the European Commission’s Standard Contractual Clauses (Art. 46 GDPR) as an additional safeguard. You can ask us for a copy of these safeguards at <Mail />.</p>
      <p>If you accept advertising cookies, the data Google receives for Google Ads may also be transferred to Google LLC in the United States. For this Google relies on its certification under the EU-U.S. Data Privacy Framework.</p>
      <p>If you accept advertising cookies, Meta may transfer data to Meta Platforms, Inc. in the United States, which is also certified under the EU-U.S. Data Privacy Framework.</p>

      <h2>6. How long we keep it</h2>
      <ul>
        <li><strong>Enquiries and demo requests that don’t lead to a contract:</strong> deleted 12 months after our last contact with you.</li>
        <li><strong>Demo websites:</strong> deleted if you decide not to go ahead, as promised on the demo page, and in any case one month after we send you the link if you don’t reply.</li>
        <li><strong>Client and accounting data:</strong> for as long as the contract lasts, then for the periods the Finnish Accounting Act (kirjanpitolaki 1336/1997, chapter 2, section 10) requires: 10 years for the accounting books and financial statements, and 6 years for vouchers such as invoices, counted from the end of the year in which the financial year ended. Other client data is kept for as long as claims can be made under the contract, and then deleted.</li>
        <li><strong>Hashed IP addresses for form rate limiting:</strong> 10 minutes.</li>
        <li><strong>Hosting logs:</strong> for the short period set by Vercel for security and operations.</li>
        <li><strong>Statistics and advertising cookies:</strong> see the <Link href={legalPath('en', 'cookies')}>cookie policy</Link>.</li>
        <li><strong>Data Google receives for Google Ads:</strong> the cookies last 90 days. Google says it <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer">anonymises its ad logs</a> by removing part of the IP address after 9 months and cookie information after 18 months.</li>
        <li><strong>Data sent to Meta with the Meta Pixel:</strong> Meta’s business terms let it keep this data for up to two years. Meta’s privacy policy explains how long it keeps data for its own purposes.</li>
      </ul>

      <h2>7. Your rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li><strong>access</strong> the data we hold about you and get a copy</li>
        <li><strong>rectify</strong> data that is wrong or incomplete</li>
        <li><strong>erase</strong> your data when it is no longer needed or you withdraw consent</li>
        <li><strong>restrict</strong> processing, for example while we check a complaint</li>
        <li><strong>object</strong> to processing based on legitimate interest</li>
        <li><strong>portability</strong>: receive the data you gave us in a common machine-readable format, or have it sent to someone else</li>
        <li><strong>withdraw consent</strong> at any time, without affecting processing done before. For statistics and advertising cookies, use <CookieSettingsButton label="Cookie settings" className="zv-inline-btn" />, also linked in the footer of every page.</li>
      </ul>
      <p>To use any of these rights, email <Mail /> and tell us which right you want to use. We may ask you to confirm your identity. We reply within one month, which can be extended by two more months for complex requests, in which case we will tell you why.</p>

      <h2>8. Complaints</h2>
      <p>If you think we have not handled your data properly, please tell us first so we can fix it. You also have the right to complain to a data protection authority. Our lead authority is the Finnish Data Protection Ombudsman (Tietosuojavaltuutetun toimisto, <a href="https://tietosuoja.fi/en" target="_blank" rel="noreferrer">tietosuoja.fi</a>). If you live in Spain, you can also contact the Spanish Data Protection Agency (Agencia Española de Protección de Datos, <a href="https://www.aepd.es" target="_blank" rel="noreferrer">aepd.es</a>), or the authority of the EU country where you live or work.</p>

      <h2>9. Automated decisions</h2>
      <p>We do not make decisions about you based solely on automated processing, and we do not build profiles of you ourselves. If you accept advertising cookies, Meta may combine the data from your visit with other information it has about you to build a profile and decide which ads to show you. You can stop us sending this data at any time by withdrawing your consent.</p>

      <h2>10. Security</h2>
      <p>We use technical and organisational measures to protect your data, including encrypted connections (HTTPS), restricted access to our admin area, and providers that meet recognised security standards.</p>

      <h2>11. Changes to this policy</h2>
      <p>We may update this policy when our services or the law change. The date at the top shows when it was last updated.</p>
    </>
  )
}

export function CookiesEn() {
  return (
    <>
      <p>Cookies are small files a website stores in your browser. Browsers also have similar storage, called localStorage and sessionStorage. This policy lists everything zevu.cc stores in your browser, following the Spanish Data Protection Agency’s guidance on cookies.</p>

      <h2>1. What we use</h2>
      <p>We only use strictly necessary storage unless you agree to more. With your consent, we also use Google Analytics to count visits, and Google Ads measurement and the Meta Pixel to measure our ads. We embed no maps, videos or social media posts that would set cookies of their own. Our fonts are served from our own website, not from Google’s servers.</p>
      <div className="zv-table">
        <table>
          <thead><tr><th>Name</th><th>Provider</th><th>Purpose</th><th>Duration</th><th>Type</th></tr></thead>
          <tbody>
            <tr><td><code>{CONSENT_KEY}</code></td><td>Zevu (zevu.cc)</td><td>Remembers your cookie choice, so we don’t ask on every page.</td><td>{CONSENT_MONTHS} months, then we ask again</td><td>localStorage, first party. Strictly necessary.</td></tr>
            <tr><td><code>zv-demobar-closed</code></td><td>Zevu (zevu.cc)</td><td>Remembers that you closed the free-demo bar on blog pages.</td><td>Until you close the browser tab</td><td>sessionStorage, first party. Strictly necessary (requested by you).</td></tr>
            <tr><td><code>zevu_admin</code></td><td>Zevu (zevu.cc)</td><td>Keeps the site administrator logged in to the admin area. Never set for visitors.</td><td>7 days, or until logout</td><td>Cookie, first party. Strictly necessary.</td></tr>
            <tr><td><code>_ga</code></td><td>Google (Google Analytics)</td><td>Distinguishes visitors, to count visits and see which pages are used.</td><td>2 years</td><td>Cookie, set on zevu.cc by Google’s script. Statistics. <strong>Only with your consent.</strong></td></tr>
            <tr><td><code>{gaCookie}</code></td><td>Google (Google Analytics)</td><td>Keeps the state of your visit (session) for Google Analytics.</td><td>2 years</td><td>Cookie, set on zevu.cc by Google’s script. Statistics. <strong>Only with your consent.</strong></td></tr>
            <tr><td><code>_gcl_au</code></td><td>Google (Google Ads)</td><td>Identifies your browser, to measure whether our Google ads lead to demo requests and WhatsApp clicks.</td><td>90 days</td><td>Cookie, set on zevu.cc by Google’s script. Advertising. <strong>Only with your consent.</strong></td></tr>
            <tr><td><code>_gcl_aw</code>, <code>_gcl_gs</code>, <code>_gcl_gb</code>, <code>_gcl_ag</code></td><td>Google (Google Ads)</td><td>Remember the ad click that brought you here. Only set if you arrive from one of our Google ads, and not all of them each time.</td><td>90 days</td><td>Cookie, set on zevu.cc by Google’s script. Advertising. <strong>Only with your consent.</strong></td></tr>
            <tr><td><code>_gcl_ls</code></td><td>Google (Google Ads)</td><td>Remembers your recent ad click, like the cookies above, and technical details for measuring it.</td><td>Until you withdraw consent or clear your browser data. Google’s script drops ad clicks after 90 days.</td><td>localStorage, set on zevu.cc by Google’s script. Advertising. <strong>Only with your consent.</strong></td></tr>
            <tr><td><code>_fbp</code></td><td>Meta (Meta Pixel)</td><td>Identifies your browser, to measure and improve our ads on Facebook and Instagram.</td><td>About 90 days</td><td>Cookie, set on zevu.cc by Meta’s script. Advertising. <strong>Only with your consent.</strong></td></tr>
            <tr><td><code>_fbc</code></td><td>Meta (Meta Pixel)</td><td>Remembers the ad click that brought you here. Only set if you arrive from a Facebook or Instagram link.</td><td>About 90 days</td><td>Cookie, set on zevu.cc by Meta’s script. Advertising. <strong>Only with your consent.</strong></td></tr>
            <tr><td><code>multiFbc</code>, <code>fbcEbpOrigin</code></td><td>Meta (Meta Pixel)</td><td>Remember your recent ad clicks, like <code>_fbc</code>. Only set if you arrive from a Facebook or Instagram link.</td><td>Until you withdraw consent or clear your browser data. Meta’s script drops ad clicks older than 90 days.</td><td>localStorage, set on zevu.cc by Meta’s script. Advertising. <strong>Only with your consent.</strong></td></tr>
            <tr><td><code>lastExternalReferrer</code>, <code>lastExternalReferrerTime</code></td><td>Meta (Meta Pixel)</td><td>Remember whether you last came from Facebook, Instagram or another site, and when.</td><td>Until you withdraw consent or clear your browser data. Meta’s script renews them after 90 days.</td><td>localStorage, set on zevu.cc by Meta’s script. Advertising. <strong>Only with your consent.</strong></td></tr>
          </tbody>
        </table>
      </div>

      <h2>2. Your choice</h2>
      <p>A banner lets you accept or decline cookies, or choose by purpose under <strong>Settings</strong>. There are two purposes, and both are off until you turn them on:</p>
      <ul>
        <li><strong>Statistics:</strong> Google Analytics.</li>
        <li><strong>Advertising:</strong> Google Ads measurement and the Meta Pixel. Google Ads measures through Google Analytics, so it only works if you also accept statistics.</li>
      </ul>
      <p><strong>Accept</strong> turns on both. If you <strong>decline</strong>, or don’t answer, none of these tools is loaded, sets cookies or receives anything, and the site works exactly the same.</p>
      <p>You can change your choice at any time with <CookieSettingsButton label="Cookie settings" className="zv-inline-btn" />, also linked in the footer of every page. If you turn a purpose off, we delete its cookies and storage listed above and stop using its tools.</p>
      <p>You can also block or delete cookies in your browser settings. Blocking strictly necessary storage may stop parts of the site from remembering your choices.</p>

      <h2>3. Google Analytics</h2>
      <p>Google Analytics is provided by Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland). Data may be transferred to Google LLC in the United States, which is certified under the EU-U.S. Data Privacy Framework. Google Analytics 4 does not log or store IP addresses. For more information see <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google’s privacy policy</a> and <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">how Google uses data from sites that use its services</a>. We have set Google Analytics to keep data about visits for 2 months, after which Google deletes it.</p>

      <h2>4. Google Ads</h2>
      <p>Google Ads is provided by Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland). If you accept advertising cookies, Google Analytics shares with Google Ads that a visit from our ad led to a demo request or a WhatsApp click. This shows us which ads work. For this, Google also receives the pages you visit, your IP address, browser details and the cookie identifiers above, and may use its own cookies on its own domains, such as google.com and doubleclick.net.</p>
      <p>We don’t send Google your name, email, phone number or message. We don’t use this data for personalised ads or remarketing. Data may be transferred to Google LLC in the United States, which is certified under the EU-U.S. Data Privacy Framework. For more information see <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google’s privacy policy</a>, and section 4 of our <Link href={legalPath('en', 'privacy')}>privacy policy</Link>.</p>

      <h2>5. Meta Pixel</h2>
      <p>If you accept advertising cookies, we use the Meta Pixel, provided by Meta Platforms Ireland Limited (Merrion Road, Dublin 4, D04 X2K5, Ireland), to measure and improve our ads on Facebook and Instagram. It tells Meta which pages you visit and that a demo request was sent or a WhatsApp link was clicked, together with your IP address, browser details and the cookie identifiers above. We do not send Meta your name, email address, phone number, business name, link or message.</p>
      <p>Meta may link this information to your Facebook or Instagram account, may use its own cookies on facebook.com, and also uses the data for its own purposes, including personalising the ads you see. Its business terms let it keep the data for up to two years. Meta and we are joint controllers for collecting the data and sending it to Meta; see section 4 of our <Link href={legalPath('en', 'privacy')}>privacy policy</Link>. Data may be transferred to Meta Platforms, Inc. in the United States, which is certified under the EU-U.S. Data Privacy Framework. For more information see <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noreferrer">Meta’s privacy policy</a> and <a href="https://www.facebook.com/privacy/policies/cookies" target="_blank" rel="noreferrer">its cookie policy</a>.</p>

      <h2>6. More information</h2>
      <p>How we handle personal data in general is explained in our <Link href={legalPath('en', 'privacy')}>privacy policy</Link>. Questions: <Mail />.</p>
    </>
  )
}
