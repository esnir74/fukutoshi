import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "@/components/MotionWrapper";
import { images } from "@/lib/data";

export const metadata: Metadata = {
  title: "選ばれる理由 | 株式会社FUKUTOSHI",
  description: "防水工事をはじめとする建物の新築・改修工事のことなら、豊富な経験と知識、工事実績をもつ株式会社FUKUTOSHIにお任せください。",
};

const reasons = [
  {
    num: "01",
    title: "業界歴35年以上、確かな技術と経験がある会社です",
    body: `業界歴35以上の弊社代表はじめ、大小さまざまな建物に携わった経験と、熟練の技術・知識をもつベテラン職人が、仕上がりにこだわり、見える部分も見えない部分も分け隔てなく建物の工事を行なうのでご安心いただけます。

特に弊社代表は建物を知り尽くした昔ながらの人情味がある職人で、お客様のお気持ちに寄り添いながら問題点やお困りごとを解決しています。

建物の状態を踏まえつつ、ご要望やご予算に応じた費用対効果が高く無理のないご提案を行なえるのが弊社の特徴であり強みでもあります。`,
    img: images[1],
  },
  {
    num: "02",
    title: "未来を見据えて常に進化し続けている会社です",
    body: `技術の進歩を表す言葉として「日進月歩」というものがあります。建物のメンテナンス業界も「日進月歩」、日々新しい素材や材料が誕生し、それに伴って新しい工法が用いられていくようになります。

弊社においても色々な分野にアンテナを張り巡らしており、新しい素材・新しい材料・新しい工法の情報収集と実践にも積極的に取り組んでいます。

より高耐久性で、より安価に工事ができ、より美しい建物へ。
全てはお客様のより一層の満足のために。弊社の挑戦は今後も続きます。`,
    img: images[3],
  },
  {
    num: "03",
    title: "だれもが幸せに楽しく仕事をしている会社です",
    body: `弊社の工事は一人では出来ません。全てのスタッフが気持ちを一つにし、同じ方向に力を合わせることで良い仕事ができるようになります。

良い仕事は良い成果をもたらします。だから弊社はスタッフを大切にしています。

「美しく仕上がった建物こそ、弊社の技術や実力を写す鏡になる」

スタッフそれぞれが幸せに楽しく仕事に取り組むための努力は惜しみません。`,
    img: images[5],
  },
];

export default function AboutPage() {
  return (
    <>
      <section
        className="pt-32 pb-16 md:pt-40 md:pb-20"
        style={{ background: "#0B1F2A" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Why Choose Us
            </p>
            <h1 className="text-4xl md:text-5xl" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              選ばれる理由
            </h1>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-sm leading-8 mb-12 max-w-2xl" style={{ color: "#5F6F7A" }}>
              防水工事をはじめとする建物の新築・改修工事のことなら、豊富な経験と知識、工事実績をもつ株式会社FUKUTOSHIにお任せください。さまざまな建物を知り尽くしたスペシャリストが、お客様の問題点やお困りごとに対して真摯に向き合います。そして、誠実と信頼の工事を行ない、お客様に笑顔と満足をお届けしています。
            </p>
          </MotionWrapper>

          <div className="space-y-20">
            {reasons.map((r, i) => (
              <MotionWrapper key={i}>
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center ${i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div>
                    <p className="text-5xl font-light mb-4" style={{ color: "#D9E3E8", fontFamily: "Cormorant Garamond, serif" }}>{r.num}</p>
                    <h2 className="text-xl md:text-2xl mb-5 leading-snug" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 400, color: "#17212B" }}>
                      {r.title}
                    </h2>
                    <p className="text-sm leading-8" style={{ color: "#5F6F7A", whiteSpace: "pre-line" }}>
                      {r.body}
                    </p>
                  </div>
                  <div className="relative h-64 md:h-80 overflow-hidden">
                    <Image src={r.img} alt={r.title} fill className="object-cover" />
                  </div>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" style={{ background: "#0F4C63" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <MotionWrapper>
            <h2 className="text-2xl md:text-3xl mb-4" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              建物の不安を、お気軽にご相談ください。
            </h2>
            <p className="text-sm mb-8" style={{ color: "rgba(255,255,255,0.65)" }}>
              小さなことでもかまいません。どうぞお気軽にお問い合わせください。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 text-sm tracking-wider hover:opacity-90 transition-opacity group"
              style={{ background: "#fff", color: "#0F4C63" }}
            >
              お問い合わせはこちら
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
