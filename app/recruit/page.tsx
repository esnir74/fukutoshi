import type { Metadata } from "next";
import MotionWrapper from "@/components/MotionWrapper";
import RecruitForm from "./RecruitForm";

export const metadata: Metadata = {
  title: "求人募集 | 株式会社FUKUTOSHI",
  description: "株式会社FUKUTOSHIでは、ただいま業務拡大につき、新しい仲間を募集しています。未経験者歓迎。",
};

const details = [
  ["職種", "工事スタッフ"],
  ["業務内容", "防水工事をはじめ、建物の新築工事・改築工事を行なっていただきます"],
  ["雇用形態", "正社員(試用期間3ヶ月)"],
  ["勤務地", "東京都大田区"],
  ["募集資格", "18歳～　自動車免許所有者大歓迎"],
  ["就業時間", "8:00〜17:00　現場によって異なる場合があります"],
  ["給与", "10,000円/日〜　能力に応じて　※昇給随時"],
  ["諸手当", "職長手当　精勤手当"],
  ["休日・休暇等", "日曜日・GW・夏季休暇・年末年始"],
  ["保険・福利厚生等", "社会保険完備　資格取得支援制度　直行・直帰あり"],
  ["選考プロセス", "[応募]→[面接日決定]→[面接]→[内定]"],
];

export default function RecruitPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20" style={{ background: "#0B1F2A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <p className="text-xs tracking-[0.35em] uppercase mb-3" style={{ color: "#00A6D6", fontFamily: "Cormorant Garamond, serif" }}>
              Recruit
            </p>
            <h1 className="text-4xl md:text-5xl" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#fff" }}>
              求人募集
            </h1>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <h2 className="text-2xl md:text-3xl mb-6" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 300, color: "#17212B" }}>
              私たちと一緒に働きませんか！
            </h2>
            <p className="text-sm leading-8 mb-8" style={{ color: "#5F6F7A" }}>
              株式会社FUKUTOSHIは、防水工事をはじめとする、建物の新築・改修工事のスペシャリスト集団です。ただいま業務拡大につき、新しい仲間を募集しています。
            </p>
            <ul className="space-y-2 text-sm mb-8" style={{ color: "#5F6F7A" }}>
              {[
                "会社としての一体感があり、楽しく仕事することができます！",
                "安定した仕事量があるから長く安心して働けます！",
                "能力主義です！能力のある方は随時昇給あり！",
                "未経験者歓迎！必要なのは「やる気」と「意欲」だけです！",
                "気が良くて楽しい仲間があなたをお待ちしています！",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span style={{ color: "#00A6D6" }}>・</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm leading-8 mb-2" style={{ color: "#5F6F7A" }}>以下のエリアにお住まいの方、大歓迎です！</p>
            <ul className="space-y-1 text-sm mb-8" style={{ color: "#5F6F7A" }}>
              <li className="flex items-start gap-2"><span style={{ color: "#00A6D6" }}>・</span>大田区を中心とした東京都内全域</li>
              <li className="flex items-start gap-2"><span style={{ color: "#00A6D6" }}>・</span>神奈川県川崎市及び近郊</li>
              <li className="flex items-start gap-2"><span style={{ color: "#00A6D6" }}>・</span>千葉県市川市及び近郊</li>
            </ul>
            <p className="text-sm leading-8" style={{ color: "#5F6F7A" }}>
              あなたからのご応募を心よりお待ちしております。
            </p>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#EDF3F6" }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <h2 className="text-xl md:text-2xl mb-8" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 400, color: "#17212B" }}>
              募集概要
            </h2>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <tbody>
                {details.map(([label, val]) => (
                  <tr key={label} style={{ borderBottom: "1px solid #D9E3E8" }}>
                    <td className="py-4 pr-6 text-xs w-36 align-top shrink-0" style={{ color: "#5F6F7A" }}>{label}</td>
                    <td className="py-4 text-xs leading-7" style={{ color: "#17212B" }}>{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </MotionWrapper>
        </div>
      </section>

      <section className="section-padding" style={{ background: "#F6F8FA" }}>
        <div className="max-w-2xl mx-auto px-6 lg:px-10">
          <MotionWrapper>
            <h2 className="text-xl md:text-2xl mb-4" style={{ fontFamily: "Noto Serif JP, serif", fontWeight: 400, color: "#17212B" }}>
              応募フォーム
            </h2>
            <p className="text-sm mb-8" style={{ color: "#5F6F7A" }}>
              応募フォームからご応募いただくか、<a href="tel:0337306161" style={{ color: "#2E6F88" }}>03-3730-6161</a>（採用担当まで）お気軽にお問い合わせください。
            </p>
            <RecruitForm />
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
