"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Shield, Wrench, Users, MapPin } from "lucide-react";
import MotionWrapper from "@/components/MotionWrapper";
import { blogPosts, siteInfo, images } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" as const } },
};

const strengths = [
  {
    icon: Shield,
    title: "業界歴35年以上、確かな技術",
    body: "業界歴35以上の弊社代表はじめ、大小さまざまな建物に携わった経験と、熟練の技術・知識をもつベテラン職人が、仕上がりにこだわり工事を行なうのでご安心いただけます。",
  },
  {
    icon: Wrench,
    title: "建物に関するワンストップサービス",
    body: "防水・塗装・耐震補強・足場など建物に関する工事をワンストップで提供。弊社だけでは対応できないことがあっても、弊社ネットワークを通じて解決します。",
  },
  {
    icon: Users,
    title: "チームワークと成長できる環境",
    body: "全てのスタッフが気持ちを一つにし、同じ方向に力を合わせることで良い仕事ができるようになります。未来を見据えて常に進化し続けている会社です。",
  },
  {
    icon: MapPin,
    title: "大田区を中心とした地域密着",
    body: "東京都大田区を拠点に、都内全域・神奈川県川崎市・千葉県市川市及び近郊エリアで活動中。お客様に笑顔と満足をお届けしています。",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={images[9]}
            alt="建物防水工事"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(11,31,42,0.82) 0%, rgba(15,76,99,0.55) 100%)" }} />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <motion.div initial="hidden" animate="visible" className="max-w-xl">
            <motion.p
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="text-xs tracking-[0.35em] uppercase mb-5"
              style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}
            >
              Waterproofing Specialist
            </motion.p>
            <motion.h1
              variants={fadeUp}
              transition={{ delay: 0.35 }}
              className="text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"
              style={{ color: "#fff", fontFamily: "Noto Serif JP, serif", fontWeight: 300 }}
            >
              防水工事をはじめ、<br />
              建物に関する工事を<br />
              ワンストップで。
            </motion.h1>
            <motion.p
              variants={fadeUp}
              transition={{ delay: 0.5 }}
              className="text-sm leading-8 mb-10"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              業界歴35年以上の熟練職人が、お客様のご要望やご予算に応じた<br className="hidden md:block" />
              費用対効果が高く無理のないご提案を行ないます。
            </motion.p>
            <motion.div
              variants={fadeUp}
              transition={{ delay: 0.65 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm tracking-wider group transition-all duration-200"
                style={{ background: "#00A6D6", color: "#fff" }}
              >
                業務案内を見る
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/recruit"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm tracking-wider border transition-all duration-200 hover:bg-white/10"
                style={{ color: "#fff", borderColor: "rgba(255,255,255,0.4)" }}
              >
                求人情報を見る
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ChevronDown size={20} color="rgba(255,255,255,0.5)" />
          </motion.div>
          <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>Scroll</span>
        </motion.div>
      </section>

      {/* News Strip */}
      <section style={{ background: "#0B1F2A", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <span className="text-xs tracking-[0.3em] uppercase shrink-0" style={{ color: "#00A6D6" }}>News</span>
            <div className="flex-1 space-y-2">
              {blogPosts.slice(0, 3).map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="flex items-center gap-4 text-xs group hover:opacity-70 transition-opacity"
                >
                  <span style={{ color: "rgba(255,255,255,0.35)" }}>{post.date}</span>
                  <span style={{ color: "rgba(255,255,255,0.75)" }} className="truncate group-hover:underline">{post.title}</span>
                </Link>
              ))}
            </div>
            <Link href="/blog" className="text-xs tracking-wider shrink-0 hover:opacity-60 transition-opacity" style={{ color: "rgba(255,255,255,0.4)" }}>
              view more →
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            <MotionWrapper>
              <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
                About us
              </p>
              <h2 className="text-3xl md:text-4xl leading-snug mb-6" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#17212B" }}>
                株式会社FUKUTOSHIからの<br />ごあいさつ
              </h2>
              <div className="space-y-4 text-sm leading-8" style={{ color: "#5F6F7A" }}>
                <p>株式会社FUKUTOSHIは、東京都大田区を拠点に風雨や台風・積雪などから建物を守る防水工事をはじめ、外壁・塗装・足場・耐震補強など建物の新築や改修におけるさまざまな工事を行なっている会社です。</p>
                <p>いずれも建物の寿命を左右するとても重要な工事で、建物の構造や水の流れについて十分な経験と豊富な知識が必要になります。</p>
                <p>弊社は35年にわたる経験をもつ代表をはじめ、建物を知り尽くしたスタッフが工事を行ないますのでご安心ください。建物に関する問題点やお困りごとに対してワンストップでサービスを提供していますので、お気軽にご相談・お問い合わせください。</p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-8 text-sm group transition-colors"
                style={{ color: "#2E6F88" }}
              >
                選ばれる理由を見る
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </MotionWrapper>
            <MotionWrapper variant="fadeRight">
              <div className="relative h-72 md:h-96 overflow-hidden">
                <Image src={images[0]} alt="施工現場" fill className="object-cover" />
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="section-padding" style={{ background: "#EDF3F6" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3 text-center" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl text-center mb-14" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#17212B" }}>
              選ばれる理由
            </h2>
          </MotionWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "#D9E3E8" }}>
            {strengths.map((s, i) => (
              <MotionWrapper key={i} delay={i * 0.1}>
                <div className="p-8 h-full" style={{ background: "#F6F8FA" }}>
                  <s.icon size={22} className="mb-4" style={{ color: "#00A6D6" }} />
                  <h3 className="text-sm font-medium mb-3 leading-snug" style={{ color: "#17212B" }}>{s.title}</h3>
                  <p className="text-xs leading-7" style={{ color: "#5F6F7A" }}>{s.body}</p>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding" style={{ background: "#0B1F2A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Services
            </p>
            <h2 className="text-3xl md:text-4xl mb-12" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              業務案内
            </h2>
          </MotionWrapper>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "防水工事・止水工事・シーリング工事", body: "ウレタン塗膜防水・塩ビシート防水・改質アスファルト防水・ゴムシート防水など、現場に最適な工法を選択して施工。お客様が所有する建物の資産価値を守ります。", img: images[2] },
              { title: "建物の新築・改修工事", body: "小規模な改修工事からゴンドラ・ブランコ・特殊足場などの工事、外壁塗装工事やコンクリート剥落防止工事を含む大規模な改修工事まで多種多様な工事を手がけています。", img: images[4] },
              { title: "耐震補強工事など", body: "耐震補強工事も得意としております。地震大国日本、備えあれば憂いなしです。来たるべき日に備えて早めに対策を講じることをお勧めいたします。", img: images[6] },
            ].map((s, i) => (
              <MotionWrapper key={i} delay={i * 0.1}>
                <div className="group overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={s.img}
                      alt={s.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0" style={{ background: "rgba(11,31,42,0.45)" }} />
                  </div>
                  <div className="p-6">
                    <h3 className="text-sm font-medium mb-3 leading-snug" style={{ color: "#fff" }}>{s.title}</h3>
                    <p className="text-xs leading-7" style={{ color: "rgba(255,255,255,0.55)" }}>{s.body}</p>
                  </div>
                </div>
              </MotionWrapper>
            ))}
          </div>
          <MotionWrapper>
            <div className="mt-10 text-center">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-sm group hover:opacity-70 transition-opacity"
                style={{ color: "#00A6D6" }}
              >
                業務案内の詳細を見る
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Recruit Banner */}
      <section className="relative overflow-hidden" style={{ minHeight: "320px" }}>
        <Image src={images[8]} alt="求人募集" fill className="object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(15,76,99,0.88) 0%, rgba(11,31,42,0.75) 100%)" }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Recruit
            </p>
            <h2 className="text-2xl md:text-3xl" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              ただいま求人募集中：新しい仲間を募集しています！
            </h2>
            <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
              未経験者の方、大歓迎です。必要なのは「やる気」と「意欲」だけ！
            </p>
          </MotionWrapper>
          <MotionWrapper variant="fadeRight">
            <Link
              href="/recruit"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm tracking-wider group shrink-0 transition-all duration-200 hover:opacity-90"
              style={{ background: "#fff", color: "#0F4C63" }}
            >
              求人情報を見る
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </MotionWrapper>
        </div>
      </section>

      {/* Blog */}
      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs tracking-[0.35em] uppercase mb-2" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
                  Blog
                </p>
                <h2 className="text-2xl md:text-3xl" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#17212B" }}>
                  新着情報
                </h2>
              </div>
              <Link href="/blog" className="text-xs tracking-wider hover:opacity-60 transition-opacity" style={{ color: "#2E6F88" }}>
                すべて見る →
              </Link>
            </div>
          </MotionWrapper>
          <div style={{ borderTop: "1px solid #D9E3E8" }}>
            {blogPosts.slice(0, 5).map((post, i) => (
              <MotionWrapper key={post.id} delay={i * 0.06}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-5 group hover:opacity-70 transition-opacity px-2"
                  style={{ borderBottom: "1px solid #D9E3E8" }}
                >
                  <span className="text-xs shrink-0" style={{ color: "#5F6F7A" }}>{post.date}</span>
                  <span
                    className="text-[10px] px-2 py-0.5 border shrink-0"
                    style={{ color: "#00A6D6", borderColor: "#00A6D6" }}
                  >
                    {post.categories[0]}
                  </span>
                  <span className="text-sm group-hover:translate-x-1 transition-transform inline-block" style={{ color: "#17212B" }}>
                    {post.title}
                  </span>
                </Link>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Company */}
      <section className="section-padding" style={{ background: "#EDF3F6" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
            <MotionWrapper>
              <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
                Company
              </p>
              <h2 className="text-3xl md:text-4xl mb-6" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#17212B" }}>
                会社概要
              </h2>
              <p className="text-sm leading-8 mb-6" style={{ color: "#5F6F7A" }}>
                東京都大田区を拠点に、建物に関する各種工事においてワンストップサービスを提供しています。
              </p>
              <Link
                href="/information"
                className="inline-flex items-center gap-2 text-sm group hover:opacity-70 transition-opacity"
                style={{ color: "#2E6F88" }}
              >
                会社概要を見る
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </MotionWrapper>
            <MotionWrapper variant="fadeRight">
              <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
                <tbody>
                  {[
                    ["会社名", siteInfo.name],
                    ["代表者名", siteInfo.representative],
                    ["所在地", siteInfo.addressSimple],
                    ["電話番号", siteInfo.tel],
                    ["FAX", siteInfo.fax],
                    ["資本金", siteInfo.capital],
                  ].map(([label, val]) => (
                    <tr key={label} style={{ borderBottom: "1px solid #D9E3E8" }}>
                      <td className="py-3 pr-6 text-xs w-28" style={{ color: "#5F6F7A" }}>{label}</td>
                      <td className="py-3 text-xs" style={{ color: "#17212B" }}>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" style={{ background: "#0F4C63" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-4" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "Cormorant Garamond, serif" }}>
              Contact
            </p>
            <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              建物の不安を、お気軽にご相談ください。
            </h2>
            <p className="text-sm mb-10" style={{ color: "rgba(255,255,255,0.65)" }}>
              防水、塗装、耐震補強、足場など建物に関する工事なら、小さなことでもかまいません。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 text-sm tracking-wider transition-opacity hover:opacity-90 group"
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
