import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/intelitor-footer-logo.svg.asset.json";
import esai from "@/assets/intelitor-esai.webp.asset.json";
import developed from "@/assets/intelitor-developed-in.webp.asset.json";
import twitter from "@/assets/intelitor-twitter.svg.asset.json";
import instagram from "@/assets/intelitor-instagram.svg.asset.json";
import linkedin from "@/assets/intelitor-linkedin.svg.asset.json";

export function SiteFooter() {
  return (
    <footer className="intelitor-footer font-display">
      <div className="intelitor-footer-inner intelitor-footer-columns">
        <div>
          <img src={logo.url} alt="Intelitor" className="intelitor-footer-logo" />
          <p>Intelligent Security.<br /><span className="intelitor-footer-tagline">Professionally Delivered.</span></p>
          <div className="intelitor-footer-address"><strong>Address</strong><p>No.4, Ganesh Nagar, Goldwins,<br />Civil Aerodrome Post, Coimbatore 641014</p></div>
        </div>
        <div className="intelitor-footer-link-column"><div><h3>COMPANY</h3><ul>{["Home", "24*7 Monitoring", "Pricing", "Packages"].map((label) => <li key={label}>{label}</li>)}</ul></div></div>
        <div className="intelitor-footer-link-column"><div><h3>QUICK LINKS</h3><ul>{["Contact", "Privacy Policy", "Sitemap"].map((label) => <li key={label}>{label}</li>)}</ul></div></div>
        <div>
          <h3>NEWSLETTER</h3>
          <div className="intelitor-newsletter-field"><Mail aria-hidden="true" className="size-5 shrink-0" /><input type="email" placeholder="Enter your email address" aria-label="Newsletter email address" /></div>
          <Button type="button" className="intelitor-footer-button" disabled>Subscribe Now</Button>
          <Button type="button" className="intelitor-footer-button" disabled>Contact Us</Button>
        </div>
      </div>
      <div className="intelitor-footer-inner intelitor-footer-bottom">
        <p>© 2026 Intelitor. All rights reserved.</p>
        <div className="intelitor-footer-badges"><img src={esai.url} alt="Electronic Security Association of India - ID CA0829TN" /><img src={developed.url} alt="Researched, designed and developed in India — Intelitor" /></div>
        <div className="intelitor-footer-social"><p>Follow Us :</p>{[{ name: "Twitter", asset: twitter }, { name: "Instagram", asset: instagram }, { name: "LinkedIn", asset: linkedin }].map(({ name, asset }) => <img key={name} src={asset.url} alt={name} />)}</div>
      </div>
    </footer>
  );
}