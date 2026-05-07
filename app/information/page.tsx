import type { Metadata } from "next";
import MotionWrapper from "@/components/MotionWrapper";
import { siteInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "会社概要 | 株式会社FUKUTOSHI",
  description: "株式会社FUKUTOSHIの会社概要です。東京都大田区南六郷3-16-16。",
};

const rows = [
  ["会社名", siteInfo.name],
  ["代表者名", siteInfo.representative],
  ["電話番号", siteInfo.tel],
  ["FAX", siteInfo.fax],
  ["住所", siteInfo.address],
  ["メールアドレス", siteInfo.email],
  ["サイトURL", siteInfo.url],
  ["業務内容", `・総合防水工事：ウレタン塗膜防水、塗り床工事、浸透型防水、塩ビシート防水、改質アスファルト防水、ゴムシート防水、各種止水工事、シーリング工事
・大規模改修工事
・外壁改修工事
・各種塗装工事
・耐震補強工事
・コンクリート剥落防止工事
・ゴンドラ、ブランコ、特殊足場工事`],
  ["資本金", siteInfo.capital],
  ["建設許可", siteInfo.license],
];

export default function InformationPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20" style={{ background: "#0B1F2A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Company
            </p>
            <h1 className="text-4xl md:text-5xl" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              会社概要
            </h1>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <h2 className="text-xl md:text-2xl mb-8" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 400, color: "#17212B" }}>
              会社案内
            </h2>
            <table className="w-full" style={{ borderCollapse: "collapse" }}>
              <tbody>
                {rows.map(([label, val]) => (
                  <tr key={label} style={{ borderBottom: "1px solid #D9E3E8" }}>
                    <td className="py-4 pr-6 text-xs w-32 align-top" style={{ color: "#5F6F7A" }}>{label}</td>
                    <td className="py-4 text-xs leading-7" style={{ color: "#17212B", whiteSpace: "pre-line" }}>
                      {label === "電話番号" ? (
                        <a href={`tel:${val.replace(/-/g, "")}`} style={{ color: "#2E6F88" }}>{val}</a>
                      ) : label === "FAX" ? (
                        val
                      ) : (
                        val
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </MotionWrapper>

          <MotionWrapper>
            <div className="mt-12">
              <h2 className="text-xl md:text-2xl mb-6" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 400, color: "#17212B" }}>
                アクセス
              </h2>
              <div className="w-full h-64" style={{ background: "#D9E3E8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <p className="text-xs" style={{ color: "#5F6F7A" }}>〒144-0045 東京都大田区南六郷3-16-16</p>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
