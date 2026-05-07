import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import MotionWrapper from "@/components/MotionWrapper";
import { siteInfo } from "@/lib/data";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "お問い合わせ | 株式会社FUKUTOSHI",
  description: "株式会社FUKUTOSHIへのお問い合わせはこちら。防水工事・外壁改修・耐震補強など建物に関するご相談をお気軽にどうぞ。",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20" style={{ background: "#0B1F2A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Contact
            </p>
            <h1 className="text-4xl md:text-5xl" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              お問い合わせ
            </h1>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">

            {/* Contact Info */}
            <MotionWrapper>
              <div className="md:col-span-1">
                <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
                  Get in touch
                </p>
                <h2 className="text-xl mb-6" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#17212B" }}>
                  お気軽にご相談ください
                </h2>
                <p className="text-xs leading-7 mb-8" style={{ color: "#5F6F7A" }}>
                  防水、塗装、耐震補強、足場など建物に関する工事なら、小さなことでもかまいません。どうぞお気軽にお問い合わせください。
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: "#00A6D6" }} />
                    <span className="text-xs leading-6" style={{ color: "#5F6F7A" }}>{siteInfo.address}</span>
                  </li>
                  <li>
                    <a
                      href={`tel:${siteInfo.tel.replace(/-/g, "")}`}
                      className="flex items-center gap-3 hover:opacity-70 transition-opacity"
                    >
                      <Phone size={14} style={{ color: "#00A6D6" }} />
                      <span className="text-xs" style={{ color: "#2E6F88" }}>TEL：{siteInfo.tel}</span>
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail size={14} style={{ color: "#00A6D6" }} />
                    <span className="text-xs" style={{ color: "#5F6F7A" }}>{siteInfo.email}</span>
                  </li>
                </ul>
              </div>
            </MotionWrapper>

            {/* Form */}
            <div className="md:col-span-2">
              <MotionWrapper variant="fadeRight">
                <ContactForm />
              </MotionWrapper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
