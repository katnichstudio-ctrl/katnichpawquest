"use client";

import { useState } from "react";
import PixelIcon, { PixelIconName } from "@/components/pixel/PixelIcon";

const questCategories = [
  {
    tag: "Basic",
    title: "หมวดพื้นฐาน",
    quests: [
      { name: "Search Quest", desc: "หาสิ่งที่ชอบสุด", icon: "nose" as PixelIconName },
      { name: "It's yer choice Quest", desc: "เธอมีสิทธิ์เลือกทำ", icon: "star" as PixelIconName },
      { name: "Hand Target Quest", desc: "แตะที่มือฉัน", icon: "target" as PixelIconName },
      { name: "Collar Grab Quest", desc: "ขอจับตัวน่อย", icon: "handshake" as PixelIconName },
      { name: "Hot Zone Quest", desc: "พื้นที่รัก", icon: "heart" as PixelIconName },
      { name: "Recall Quest", desc: "ชื่อของฉัน", icon: "flag" as PixelIconName },
      { name: "Calm Quest", desc: "ฝึกความสงบ", icon: "zzz" as PixelIconName },
    ],
  },
  {
    tag: "J-Walking",
    title: "หมวดเดินดีในสายจูง",
    quests: [
      { name: "Beside Me Quest", desc: "มาอยู่ใกล้ๆฉัน", icon: "paw" as PixelIconName },
      { name: "Close Side Quest", desc: "สร้างตำแหน่งข้างตัว", icon: "paw" as PixelIconName },
      { name: "Choose Me Quest", desc: "เลือกฉัน", icon: "star" as PixelIconName },
      { name: "Go Together Quest", desc: "เดินไปด้วยกัน", icon: "flag" as PixelIconName },
    ],
  },
  {
    tag: "DogsQuest Fitness",
    title: "หมวดออกกำลังกาย",
    quests: [
      { name: "Paws Up", desc: "สร้างกล้ามเนื้อขาหลัง", icon: "paw" as PixelIconName },
      { name: "Rear Paws Up", desc: "สร้างกล้ามเนื้อขาหน้า", icon: "paw" as PixelIconName },
      { name: "Pivot", desc: "สร้างกล้ามเนื้อสะโพก", icon: "gem" as PixelIconName },
      { name: "Weight Shift", desc: "ทรงตัวให้ดี", icon: "target" as PixelIconName },
      { name: "Cavaletti Walk", desc: "ยกข้อขา", icon: "paw" as PixelIconName },
      { name: "Backing Up", desc: "เดินถอยหลัง", icon: "flag" as PixelIconName },
      { name: "Cookie Stretch", desc: "ยืดเหยียด", icon: "bone" as PixelIconName },
    ],
  },
  {
    tag: "Other",
    title: "หมวดอื่นๆ",
    quests: [
      { name: "Bring Me Quest", desc: "คาบของมาฉันหน่อย", icon: "bone" as PixelIconName },
      { name: "Get It Quest", desc: "ช่วยถือของให้หน่อย", icon: "gift" as PixelIconName },
    ],
  },
];

export default function QuestCatalog() {
  const [showAll, setShowAll] = useState(false);
  const categories = showAll
    ? questCategories
    : questCategories.filter((c) => c.tag === "Basic");

  return (
    <>
      <div className="mt-14 flex flex-col gap-10">
        {categories.map((cat) => (
          <div key={cat.tag}>
            <div className="grid gap-3 sm:grid-cols-2">
              {cat.quests.map((q) => (
                <div
                  key={q.name}
                  className="pixel-hover pixel-panel flex items-start gap-3 p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-brand-navy-dark bg-brand-cream text-brand-terracotta">
                    <PixelIcon name={q.icon} cell={1.5} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-pixel w-fit rounded-none border-2 border-brand-navy-dark bg-brand-gold px-2 py-0.5 text-[10px] font-semibold text-brand-navy">
                      {cat.tag}
                    </span>
                    <span className="font-semibold text-brand-terracotta">
                      {q.name}
                    </span>
                    <span className="text-sm text-brand-navy/60">
                      {q.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="pixel-hover font-pixel inline-flex h-12 items-center justify-center border-2 border-brand-navy-dark bg-brand-cream px-6 text-sm font-medium text-brand-navy shadow-[3px_3px_0_var(--brand-navy-dark)]"
        >
          {showAll ? "ย่อภารกิจ" : "ดูเกมอื่นเพิ่มเติม →"}
        </button>
      </div>
    </>
  );
}
