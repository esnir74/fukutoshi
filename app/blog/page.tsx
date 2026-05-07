import Link from "next/link";
import type { Metadata } from "next";
import MotionWrapper from "@/components/MotionWrapper";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "ブログ | 株式会社FUKUTOSHI",
  description: "株式会社FUKUTOSHIのブログ。施工情報や求人情報をお届けします。",
};

export default function BlogPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20" style={{ background: "#0B1F2A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Blog
            </p>
            <h1 className="text-4xl md:text-5xl" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              ブログ
            </h1>
          </MotionWrapper>
        </div>
      </section>

      <section className="py-5" style={{ background: "#EDF3F6", borderBottom: "1px solid #D9E3E8" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-4">
            <span className="text-xs tracking-widest uppercase" style={{ color: "#00A6D6" }}>カテゴリー</span>
            {["お知らせ", "コラム"].map((cat) => (
              <span key={cat} className="text-xs px-3 py-1 border" style={{ borderColor: "#D9E3E8", color: "#5F6F7A" }}>
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div style={{ borderTop: "1px solid #D9E3E8" }}>
            {blogPosts.map((post, i) => (
              <MotionWrapper key={post.id} delay={i * 0.06}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block py-6 hover:opacity-70 transition-opacity"
                  style={{ borderBottom: "1px solid #D9E3E8" }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs" style={{ color: "#5F6F7A" }}>{post.date}</span>
                    {post.categories.map((cat) => (
                      <span key={cat} className="text-[10px] px-2 py-0.5 border" style={{ color: "#00A6D6", borderColor: "#00A6D6" }}>
                        {cat}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-sm font-medium mb-2 group-hover:translate-x-1 transition-transform inline-block" style={{ color: "#17212B" }}>
                    {post.title}
                  </h2>
                  <p className="text-xs leading-6" style={{ color: "#5F6F7A" }}>{post.excerpt}</p>
                </Link>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
