import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import MotionWrapper from "@/components/MotionWrapper";
import { blogPosts, siteInfo } from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | 株式会社FUKUTOSHI`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <section className="pt-32 pb-12 md:pt-40 md:pb-16" style={{ background: "#0B1F2A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{post.date}</span>
              {post.categories.map((cat) => (
                <span key={cat} className="text-[10px] px-2 py-0.5 border" style={{ color: "#00A6D6", borderColor: "#00A6D6" }}>
                  {cat}
                </span>
              ))}
            </div>
            <h1 className="text-3xl md:text-4xl leading-snug" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              {post.title}
            </h1>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <div className="text-sm leading-9 space-y-5" style={{ color: "#17212B" }}>
              {post.content.split("\n\n").map((para, i) => (
                <p key={i} style={{ whiteSpace: "pre-line" }}>{para}</p>
              ))}
            </div>

            <div className="mt-14 p-6 border" style={{ borderColor: "#D9E3E8", background: "#EDF3F6" }}>
              <p className="text-sm mb-2 font-medium" style={{ color: "#17212B" }}>{siteInfo.name}</p>
              <p className="text-xs" style={{ color: "#5F6F7A" }}>{siteInfo.address}</p>
              <p className="text-xs" style={{ color: "#5F6F7A" }}>
                TEL：<a href={`tel:${siteInfo.tel.replace(/-/g, "")}`} style={{ color: "#2E6F88" }}>{siteInfo.tel}</a>
                　　FAX：{siteInfo.fax}
              </p>
            </div>
          </MotionWrapper>

          <div className="mt-10">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm hover:opacity-60 transition-opacity group"
              style={{ color: "#2E6F88" }}
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              ブログ一覧に戻る
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
