import Link from "next/link";
import type { Metadata } from "next";
import MotionWrapper from "@/components/MotionWrapper";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "サイトマップ | 株式会社FUKUTOSHI",
};

const mainLinks = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "選ばれる理由" },
  { href: "/work", label: "業務案内" },
  { href: "/recruit", label: "求人募集" },
  { href: "/information", label: "会社概要" },
  { href: "/blog", label: "ブログ" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function SitemapPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20" style={{ background: "#0B1F2A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Sitemap
            </p>
            <h1 className="text-4xl md:text-5xl" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              サイトマップ
            </h1>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <div className="space-y-12">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "#00A6D6" }}>メインメニュー</p>
                <ul className="space-y-3">
                  {mainLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm hover:opacity-60 transition-opacity border-b inline-block pb-0.5"
                        style={{ color: "#17212B", borderColor: "#D9E3E8" }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "#00A6D6" }}>ブログ記事</p>
                <ul className="space-y-3">
                  {blogPosts.map((post) => (
                    <li key={post.id}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-sm hover:opacity-60 transition-opacity border-b inline-block pb-0.5"
                        style={{ color: "#17212B", borderColor: "#D9E3E8" }}
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
