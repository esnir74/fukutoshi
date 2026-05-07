import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MotionWrapper from "@/components/MotionWrapper";

export const metadata: Metadata = {
  title: "業務案内 | 株式会社FUKUTOSHI",
  description: "防水工事をはじめとする建物の新築・改修工事を行なっている株式会社FUKUTOSHIの業務案内ページです。",
};

export default function WorkPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20" style={{ background: "#0B1F2A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Services
            </p>
            <h1 className="text-4xl md:text-5xl" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              業務案内
            </h1>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-sm leading-8 mb-12" style={{ color: "#5F6F7A" }}>
              防水工事をはじめとする建物の新築・改修工事を行なっている会社です。弊社は35年以上にわたる長い経験と圧倒的な技術をもとに、安心・丁寧な工事を常に念頭に置きながら、お客様と末永くお付き合いができる会社を目指しています。建物に関する問題点やお困りごとがございましたら、お気軽にご相談・お問い合わせください。
            </p>
          </MotionWrapper>

          <div className="space-y-14">
            {/* Section 1 */}
            <MotionWrapper>
              <div style={{ borderTop: "2px solid #00A6D6", paddingTop: "2rem" }}>
                <h2 className="text-xl md:text-2xl mb-6" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 400, color: "#17212B" }}>
                  防水工事・止水工事・シーリング工事
                </h2>
                <p className="text-sm leading-8 mb-6" style={{ color: "#5F6F7A" }}>
                  防水工事、止水工事、漏水工事は、いずれもお客様が所有する建物の資産価値を守る大切な工事です。
                </p>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-sm font-medium mb-3 pb-2" style={{ color: "#17212B", borderBottom: "1px solid #D9E3E8" }}>
                      ◆防水工事：主な工法
                    </h3>
                    <div className="space-y-4 text-sm leading-8" style={{ color: "#5F6F7A" }}>
                      <div>
                        <p className="font-medium mb-1" style={{ color: "#2E6F88" }}>・ウレタン塗膜防水</p>
                        <p>「主剤：ポリイソシアネートを主成分」と「硬化剤：ポリオールを主成分」を一定の割合で撹拌(かくはん)して塗布する防水工法です。下地の形状になじみやすく、水密性が高い連続皮膜が得られるのが特徴です。安価に施工できることもあり、さまざまな建物で広く使われています。</p>
                      </div>
                      <div>
                        <p className="font-medium mb-1" style={{ color: "#2E6F88" }}>・塩ビシート防水</p>
                        <p>塩化ビニル樹脂系シート1枚を使用した防水工法です。塩ビシートは屋外における日光による紫外線や熱、オゾン等に対して優れた耐久性をもっています。素材そのものがあらかじめ着色されていて、高い耐久性があります。</p>
                      </div>
                      <div>
                        <p className="font-medium mb-1" style={{ color: "#2E6F88" }}>・改質アスファルト防水</p>
                        <p>改質アスファルトシートと呼ばれる、温度特性や耐候性を強化した合成繊維不織布を直接、躯体(くたい)に接着する防水工法です。亀裂の発生を防ぎ、少ない積層で防水効果を確保しています。</p>
                      </div>
                      <div>
                        <p className="font-medium mb-1" style={{ color: "#2E6F88" }}>・ゴムシート防水</p>
                        <p>シート状に成形した合成ゴム系の防水シートを、接着剤等を使って下地に貼付する防水工法です。温度変化に強く、施工地域の制約が少ないこと、耐用年数が長いことがメリットとしてあげられます。</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-3 pb-2" style={{ color: "#17212B", borderBottom: "1px solid #D9E3E8" }}>
                      ◆止水工事
                    </h3>
                    <p className="text-sm leading-8" style={{ color: "#5F6F7A" }}>
                      建物において漏水している部分の補修を行ない水漏れを止める工事のことを止水工事といいます。防水工事が建築の新築・改修工事の時に行なわれるのに対し、止水工事は建物の竣工(しゅんこう)後、水漏れが発生してから行なわれます。そのため、止水工事の方が原因の調査や対処・修理工事を行なうにあたって高度な技術と経験が必要とされます。
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-3 pb-2" style={{ color: "#17212B", borderBottom: "1px solid #D9E3E8" }}>
                      ◆シーリング工事
                    </h3>
                    <p className="text-sm leading-8" style={{ color: "#5F6F7A" }}>
                      水密・気密状態を得る目的で、外壁やガラス・サッシなどのすき間を埋める合成樹脂・合成ゴム製のペーストを充填(じゅうてん)する工事のことをシーリング工事と言います。シーリングは建物の寿命を左右する非常に重要な役割を担っており、現代建築にはなくてはならない存在です。
                    </p>
                  </div>
                </div>
              </div>
            </MotionWrapper>

            {/* Section 2 */}
            <MotionWrapper>
              <div style={{ borderTop: "2px solid #00A6D6", paddingTop: "2rem" }}>
                <h2 className="text-xl md:text-2xl mb-6" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 400, color: "#17212B" }}>
                  建物の新築・改修工事、その他工事
                </h2>
                <div className="space-y-4 text-sm leading-8" style={{ color: "#5F6F7A" }}>
                  <p>どんな建物でも経年劣化や雨・風・台風・雪・紫外線などの影響を受けて劣化していきます。建物も人間の体と同様に、小さな予兆を見逃してしまうと大きな病気(修繕)になってしまいます。大きくなればなるほど費用も時間もかかってしまいますので、早めのケア・早めのフォローがとても重要になってきます。</p>
                  <p>弊社は小規模な改修工事からゴンドラ・ブランコ・特殊足場などの工事、さらには外壁塗装工事やコンクリート剥落防止工事などを含む大規模な改修工事まで多種多様な工事を手がけてきました。改修工事のことなら、小規模な建物から大規模建造物まで工事経験豊富な弊社にお任せください。</p>
                  <p>その他、耐震補強工事も得意としております。地震大国日本、備えあれば憂いなしです。来たるべき日に備えて早めに対策を講じることをお勧めいたします。</p>
                </div>
              </div>
            </MotionWrapper>

            {/* Section 3 */}
            <MotionWrapper>
              <div style={{ borderTop: "2px solid #00A6D6", paddingTop: "2rem" }}>
                <h2 className="text-xl md:text-2xl mb-6" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 400, color: "#17212B" }}>
                  建物に関するワンストップサービスを提供しています
                </h2>
                <div className="space-y-4 text-sm leading-8" style={{ color: "#5F6F7A" }}>
                  <p>株式会社FUKUTOSHIは、お客様のお困りごとを解決していくことで成長してきた会社です。</p>
                  <p>「まずはやってみる。障害になることがあっても必ずクリアする。」と言う強い信念のもと、お客様の問題点やお困りごとの解決についてワンストップサービスを提供しています。</p>
                  <p>仮に弊社だけでは対応できないことがあったとしても、弊社ネットワークを通じて解決していきますのでご安心ください。建物に関する問題点やお困りごとがございましたら、お気軽に弊社までご相談・お問い合わせください。</p>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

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
