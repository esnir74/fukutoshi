"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const prefectures = [
  "北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県",
  "茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県",
  "新潟県","富山県","石川県","福井県","山梨県","長野県",
  "岐阜県","静岡県","愛知県","三重県",
  "滋賀県","京都府","大阪府","兵庫県","奈良県","和歌山県",
  "鳥取県","島根県","岡山県","広島県","山口県",
  "徳島県","香川県","愛媛県","高知県",
  "福岡県","佐賀県","長崎県","熊本県","大分県","宮崎県","鹿児島県","沖縄県",
];

const inputStyle = {
  background: "#F6F8FA",
  border: "1px solid #D9E3E8",
  color: "#17212B",
  borderRadius: 0,
  padding: "10px 14px",
  fontSize: "13px",
  width: "100%",
  outline: "none",
};

const labelStyle = {
  display: "block",
  fontSize: "12px",
  color: "#5F6F7A",
  marginBottom: "6px",
};

const requiredBadge = (
  <span style={{ fontSize: "9px", color: "#F6F8FA", background: "#00A6D6", padding: "1px 6px", marginLeft: "8px" }}>
    必須
  </span>
);

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="p-10 text-center border" style={{ borderColor: "#D9E3E8", background: "#EDF3F6" }}>
        <p className="text-base mb-3" style={{ fontFamily: "Noto Serif JP, serif", color: "#17212B", fontWeight: 300 }}>
          送信が完了しました
        </p>
        <p className="text-xs" style={{ color: "#5F6F7A" }}>
          お問い合わせ内容を確認後、担当者より折り返しご連絡いたします。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label style={labelStyle}>お名前{requiredBadge}</label>
        <input type="text" required style={inputStyle} />
      </div>
      <div>
        <label style={labelStyle}>ふりがな{requiredBadge}</label>
        <input type="text" required style={inputStyle} />
      </div>
      <div>
        <label style={labelStyle}>メールアドレス{requiredBadge}</label>
        <input type="email" required style={inputStyle} />
      </div>
      <div>
        <label style={labelStyle}>メールアドレス（確認用）{requiredBadge}</label>
        <input type="email" required style={inputStyle} />
      </div>
      <div>
        <label style={labelStyle}>お電話番号{requiredBadge}</label>
        <input type="tel" required style={inputStyle} />
      </div>
      <div>
        <label style={labelStyle}>ご住所</label>
        <div className="space-y-2">
          <div className="flex gap-2 items-center">
            <span className="text-xs" style={{ color: "#5F6F7A" }}>〒</span>
            <input type="text" placeholder="000-0000" style={{ ...inputStyle, maxWidth: "160px" }} />
          </div>
          <select style={inputStyle}>
            <option value="">都道府県を選択</option>
            {prefectures.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <input type="text" placeholder="市区町村" style={inputStyle} />
          <input type="text" placeholder="番地以下" style={inputStyle} />
        </div>
      </div>
      <div>
        <label style={labelStyle}>お問い合わせ内容{requiredBadge}</label>
        <textarea required rows={6} style={inputStyle} />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 px-10 py-4 text-sm tracking-wide hover:opacity-90 transition-opacity group"
        style={{ background: "#0F4C63", color: "#fff", border: "none", cursor: "pointer" }}
      >
        送信する
        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </form>
  );
}
