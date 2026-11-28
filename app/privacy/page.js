import { OWNER, REPO } from "@/lib/data";
export const metadata = { title: "Privacy policy", description: "What GramConnect NE collects, what it never collects, who processes it, how long it is kept and how to contact us." };
const UPDATED = "28 November 2026";
export default function Page() {
  return (<div className="w sec doc">
    <p className="k">Privacy policy</p><h1>Your privacy, in plain words</h1>
    <p className="note">Last updated: {UPDATED}</p>
    <p>GramConnect North East (&ldquo;the site&rdquo;) is a research and innovation prototype created and operated by <b>{OWNER}</b>. We designed it to work without collecting personal information. This page explains exactly what that means.</p>

    <h2>1. The short version</h2>
    <ul><li>No accounts, no sign-in, no advertising, no analytics and no tracking cookies.</li>
    <li>We never ask for your name, phone number, e-mail address or location.</li>
    <li>The only thing the site saves is combined totals from an optional, anonymous research study.</li>
    <li>The listing builder runs entirely in your browser. What you type is not sent to us.</li></ul>

    <h2>2. What we collect</h2>
    <table><thead><tr><th>Feature</th><th>What is handled</th><th>Where it goes</th></tr></thead><tbody>
    <tr><td>Browsing the catalogue</td><td>Nothing is stored by us.</td><td>Not applicable</td></tr>
    <tr><td>Listing builder</td><td>Text you type, used only to calculate your score and show a preview.</td><td>Stays in your browser. Never sent to a server.</td></tr>
    <tr><td>Research study</td><td>Your six ratings (1&ndash;5) and which listing you saw first, added to running totals. Individual responses are not saved.</td><td>Our server, in a database that holds only counters.</td></tr>
    <tr><td>Study reminder</td><td>A small flag saying you already took part.</td><td>Your own browser&rsquo;s local storage. It is not a tracking cookie and never leaves your device.</td></tr></tbody></table>

    <h2>3. What we do not collect</h2>
    <p>Names, e-mail addresses, phone numbers, postal addresses, GPS or precise location, device identifiers, advertising IDs, browsing history, and any sensitive personal data. The listing builder also blocks phone numbers, e-mail addresses and web links, so that producers do not publish contact details by accident.</p>

    <h2>4. Technical logs and our hosting provider</h2>
    <p>The site is hosted on Vercel. Like almost every web host, Vercel&rsquo;s infrastructure may automatically process technical data such as IP address, browser type and request time to deliver the site, keep it secure and prevent abuse. We do not use this data to identify you, we do not add it to our database, and we do not have a way to link it to your study ratings. Vercel&rsquo;s own privacy policy governs that processing.</p>

    <h2>5. Other organisations involved</h2>
    <ul><li><b>Vercel</b> hosts the site.</li>
    <li><b>Upstash</b> may host the database of study totals. It receives only the counters described above.</li>
    <li><b>Fonts and code</b> are bundled with the site. Your browser does not contact Google Fonts or any advertising or analytics service when you use it.</li>
    <li><b>External links</b> (government sites, news sources and the GI Registry) open in new tabs. Those sites have their own privacy policies.</li></ul>
    <p>We do not sell, rent or share data for marketing.</p>

    <h2>6. The research study</h2>
    <p>Taking part is voluntary, open to adults aged 18 or over, and requires your confirmation before you begin. You can stop at any time by leaving the page. Because we keep only combined totals, we cannot find or delete one person&rsquo;s response afterwards. Results are published as group averages and are a small pilot, not a representative survey.</p>

    <h2>7. Retention</h2>
    <p>Study totals are kept for the duration of the research project and may be reset or deleted at any time. Browser data stays on your device until you clear it. Hosting logs are kept by Vercel according to its own schedule.</p>

    <h2>8. Security</h2>
    <p>The site uses HTTPS, security headers (including a Content-Security-Policy that only allows the site&rsquo;s own files), same-origin checks, server-side validation, bot filtering and rate limiting. No system is perfectly secure, but the safest data is data we never collect.</p>

    <h2>9. Children</h2>
    <p>The site is intended for general audiences, but the research study is for people aged 18 or over. We do not knowingly collect personal data from anyone, including children.</p>

    <h2>10. Your choices and rights</h2>
    <p>Because we do not hold personal data about you, there is usually nothing to access, correct or delete. You can clear the study reminder by clearing this site&rsquo;s data in your browser. If you believe we hold information about you, or you have a privacy concern, please contact us as described below and we will respond. We aim to follow good practice under India&rsquo;s Digital Personal Data Protection Act, 2023 and similar laws.</p>

    <h2>11. Accuracy of product information</h2>
    <p>Catalogue entries are compiled from the public sources listed on the catalogue page. GI names belong to their registered proprietors. The site does not certify products or producers. Please confirm authorised-user status with the official GI Registry before trading.</p>

    <h2>12. Changes to this policy</h2>
    <p>If we change how the site handles data, we will update this page and the date above before the change takes effect.</p>

    <h2>13. Contact</h2>
    <p>Operator: <b>{OWNER}</b>. To ask a question or raise a privacy concern, open an issue at <a href={REPO + "/issues"} rel="noopener noreferrer" target="_blank">{REPO.replace("https://","")}/issues</a>. Please do not include personal information in a public issue.</p>
    <p className="note">&copy; {new Date().getFullYear()} {OWNER}. All rights reserved.</p>
  </div>);
}
