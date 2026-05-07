import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { siteInfo } from "@/lib/data";

const navLinks = [
  { href: "/about", label: "選ばれる理由" },
  { href: "/work", label: "業務案内" },
  { href: "/recruit", label: "求人募集" },
  { href: "/information", label: "会社概要" },
  { href: "/blog", label: "ブログ" },
  { href: "/sitemap", label: "サイトマップ" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0B1F2A", color: "rgba(255,255,255,0.7)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Company */}
          <div>
            <p className="text-lg font-bold tracking-widest mb-1" style={{ color: "#fff" }}>
              FUKUTOSHI
            </p>
            <p className="text-xs tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>
              株式会社FUKUTOSHI
            </p>
            <p className="text-xs leading-6" style={{ color: "rgba(255,255,255,0.55)" }}>
              東京都大田区を拠点に、防水工事をはじめとする建物の新築・改修工事を手がけています。
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color: "#00A6D6" }}>Navigation</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-xs hover:text-white transition-colors"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color: "#00A6D6" }}>Contact</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                <MapPin size={12} className="mt-0.5 shrink-0" style={{ color: "#00A6D6" }} />
                {siteInfo.address}
              </li>
              <li>
                <a
                  href={`tel:${siteInfo.tel.replace(/-/g, "")}`}
                  className="flex items-center gap-2 text-xs hover:text-white transition-colors"
                  style={{ color: "rgba(255,255,255,0.55)" }}
                >
                  <Phone size={12} style={{ color: "#00A6D6" }} />
                  TEL：{siteInfo.tel}
                </a>
              </li>
              <li className="flex items-center gap-2 text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                <Mail size={12} style={{ color: "#00A6D6" }} />
                {siteInfo.email}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t text-center text-xs" style={{ borderColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.3)" }}>
          Copyright &copy; ウレタン防水工事・改修は東京都大田区の株式会社FUKUTOSHI All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
