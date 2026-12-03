import { useEffect, useState } from "react";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import logo from "@/assets/intelitor-header-logo.svg.asset.json";

const navigation = [
  { label: "MONITORING SERVICES", children: ["24/7 Professional Monitoring", "Plans & Pricing"] },
  { label: "SECURITY SYSTEMS", children: ["Intrusion Detection", "Fire & Smoke Alarms", "Video Surveillance"] },
  { label: "WHO WE SERVE", children: ["Apartment & Condo Communities", "Villas & Private Residencies", "Businesses"] },
  { label: "PACKAGES" },
  { label: "CUSTOMERS", to: "/customers" },
  { label: "CONTACT" },
  { label: "INSIGHTS" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <img
        src="/head.png"
        alt="Offer 2026: Save 15%, 29 slots left, ends December 31. Get a quote."
        className="intelitor-header-promo"
      />
      <header className={`intelitor-header font-display${scrolled ? " is-scrolled" : ""}`}>
        <div className="intelitor-header-inner">
          <Button variant="ghost" size="icon" className="intelitor-menu-toggle" aria-label={open ? "Close main navigation menu" : "Open main navigation menu"} aria-expanded={open} aria-controls="intelitor-navigation" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
          <img src={logo.url} alt="Intelitor" className="intelitor-header-logo" />
          <nav id="intelitor-navigation" aria-label="Main navigation" className={`intelitor-navigation ${open ? "is-open" : ""}`}>
            {navigation.map((item) => item.children ? (
              <details key={item.label} className="intelitor-nav-group">
                <summary>{item.label}<ChevronDown aria-hidden="true" className="size-3" /></summary>
                <ul>{item.children.map((label) => <li key={label}><span>{label}</span></li>)}</ul>
              </details>
            ) : "to" in item ? (
              <Link key={item.label} to={item.to} className="intelitor-nav-label">{item.label}</Link>
            ) : <span key={item.label} className="intelitor-nav-label">{item.label}</span>)}
          </nav>
          <span className="intelitor-shopping-bag" aria-label="Shopping cart"><ShoppingBag aria-hidden="true" className="size-7" /></span>
        </div>
      </header>
    </>
  );
}