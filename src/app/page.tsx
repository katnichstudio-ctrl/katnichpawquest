import Gallery from "@/components/Gallery";
import QuestCatalog from "@/components/QuestCatalog";
import TrainerAbout from "@/components/TrainerAbout";
import Packages from "@/components/Packages";
import Reviews from "@/components/Reviews";
import BlogPreview from "@/components/BlogPreview";
import PixelIcon from "@/components/pixel/PixelIcon";
import PixelBadge from "@/components/pixel/PixelBadge";
import { LINE_URL } from "@/lib/constants";

const pastAttemptProblems = [
  {
    icon: "bone" as const,
    title: "ลองมาหมดแล้ว",
    desc: "ฝึกเอง อ่านมาเยอะ ดูคลิปนับไม่ถ้วน",
  },
  {
    icon: "handshake" as const,
    title: "จ้างครูฝึกหลายคน",
    desc: "หลายสำนัก แต่ละคนก็มีสูตรของตัวเอง",
  },
  {
    icon: "target" as const,
    title: "พฤติกรรมเดิมวนกลับมา",
    desc: "เหตุการณ์เดิมที่เจอซ้ำแล้วซ้ำเล่า",
  },
  {
    icon: "zzz" as const,
    title: "เหนื่อยกับการคอยสั่ง",
    desc: "คอยสั่ง คอยห้าม คอยเตือนอยู่ตลอดเวลา",
  },
];

export default function Home() {
  return (
    <main className="flex flex-col">
      <section className="relative overflow-hidden px-6 py-16 sm:px-10 sm:py-24">
        <div
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand-terracotta/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-brand-gold/20 blur-3xl"
          aria-hidden
        />
        <PixelIcon
          name="star"
          cell={3}
          className="pixel-sparkle pointer-events-none absolute left-6 top-6 text-brand-gold sm:left-10 sm:top-10"
        />
        <PixelIcon
          name="paw"
          cell={3}
          className="pixel-sparkle pointer-events-none absolute bottom-10 right-8 text-brand-terracotta/60 [animation-delay:0.6s] sm:right-16"
        />

        <div className="relative mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <PixelBadge icon="flag">QUEST START</PixelBadge>

            <h1 className="text-4xl font-bold leading-tight text-brand-terracotta sm:text-6xl sm:leading-tight">
              The DogsQuest Method
              <span className="align-super text-xl sm:text-2xl">™</span>
            </h1>

            <p className="text-xl font-semibold leading-relaxed text-brand-navy sm:text-2xl">
              ทุกเกมคือบทเรียนที่สุนัขเลือกเอง
            </p>

            <p className="font-pixel text-xs text-brand-navy/70 sm:text-sm">
              🐾 สำหรับสุนัขทุกสายพันธุ์ ทุกช่วงวัย
            </p>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-hover flex h-12 items-center justify-center gap-2 border-2 border-brand-navy-dark bg-brand-gold px-6 text-base font-semibold text-brand-navy shadow-[4px_4px_0_var(--brand-navy-dark)]"
              >
                💬 แอด LINE ปรึกษาฟรี
              </a>
              <a
                href="#features"
                className="pixel-hover flex h-12 items-center justify-center border-2 border-brand-navy-dark bg-brand-cream px-6 text-base font-medium text-brand-navy shadow-[4px_4px_0_var(--brand-navy-dark)]"
              >
                ดูฟีเจอร์
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <img
              src="/about/katnich-tommam.jpg"
              alt="ครูฝึกและน้องหมากำลังฝึกด้วยกัน"
              className="pixel-border aspect-[4/5] w-full object-cover"
            />
            <PixelIcon
              name="heart"
              cell={3}
              className="pixel-sparkle absolute -right-3 -top-3 text-brand-terracotta [animation-delay:0.3s]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-3xl font-bold text-brand-navy sm:text-4xl">
              เคยลองมาหมดแล้วใช่ไหม?
            </h2>
            <p className="mt-3 text-xl font-bold text-brand-navy sm:text-2xl">
              ลองมาหลายวิธี แต่ปัญหาก็ยังวนกลับมาเดิม
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pastAttemptProblems.map((p) => (
              <div
                key={p.title}
                className="pixel-hover pixel-panel flex flex-col p-5"
              >
                <PixelIcon name={p.icon} cell={3} className="text-brand-terracotta" />
                <h3 className="mt-3 font-bold text-brand-navy">{p.title}</h3>
                <p className="mt-1 text-sm text-brand-navy/60">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-brand-gold/40 bg-brand-gold/10 px-6 py-4 text-center">
            <p className="font-semibold text-brand-navy">
              ปัญหาไม่ได้อยู่ที่คุณหรือสุนัข — แต่อยู่ที่วิธีที่ผ่านมาแก้แค่
              &ldquo;พฤติกรรมที่เห็น&rdquo; ไม่ได้แก้ที่ต้นเหตุ
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-2xl text-center">
            <p className="text-xl font-bold text-brand-terracotta">
              นี่คือจุดที่ DogsQuest แตกต่าง
            </p>

            <p className="mt-4 text-lg leading-8 text-brand-navy/80">
              เราไม่ได้สอนให้สุนัข &ldquo;เชื่อฟังตอนมีคุณอยู่&rdquo;
              แต่สร้างความเข้าใจให้สุนัขเลือกทำเองได้แม้ไม่มีใครสั่ง
              ด้วยแนวทาง Positive Reinforcement ที่วางรากฐานอย่างเป็นระบบ
              เพื่อผลลัพธ์ที่ยั่งยืนในระยะยาว ไม่ใช่แค่การกดพฤติกรรมไว้ชั่วคราว
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-cream px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <TrainerAbout />
        </div>
      </section>

      <section className="bg-white px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <PixelBadge icon="gem">QUEST LOG</PixelBadge>
          <h2 className="mt-4 text-2xl font-bold text-brand-navy sm:text-3xl">
            โมเมนต์จากการฝึกจริง
          </h2>
          <p className="mt-3 text-brand-navy/60">
            บรรยากาศการเล่นภารกิจของน้องหมาและครูฝึก
          </p>
        </div>
        <div className="mt-10">
          <Gallery />
        </div>
      </section>

      <section id="features" className="bg-brand-cream/40 px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-xl text-center">
            <PixelBadge icon="target">MISSION BOARD</PixelBadge>
            <h2 className="mt-4 text-3xl font-bold text-brand-navy sm:text-4xl">
              รวมภารกิจในเกม DogsQuest
            </h2>
            <p className="mt-3 text-brand-navy/60">
              ทุกภารกิจถูกออกแบบเป็นเกม เพื่อฝึกสุนัขผ่านการเล่นที่สนุกและได้ผลจริง
            </p>
          </div>

          <QuestCatalog />
        </div>
      </section>

      <section id="pricing" className="bg-brand-navy px-6 py-20 sm:px-10 sm:py-28">
        <Packages />
      </section>

      <section id="why" className="bg-white px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-2xl">
          <PixelBadge icon="heart">WHY DOGSQUEST</PixelBadge>
          <h2 className="mt-4 text-3xl font-bold text-brand-terracotta sm:text-4xl">
            ทำไมต้อง DogsQuest
          </h2>

          <p className="mt-6 text-xl font-semibold text-brand-navy">
            เราเชื่อว่า...
          </p>

          <p className="mt-4 text-lg leading-8 text-brand-navy/80">
            สุนัขไม่ได้เรียนรู้ดีที่สุดจากการถูกบังคับ
            <br />
            แต่เรียนรู้ดีที่สุดเมื่อเขา
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {["รู้สึกปลอดภัย", "เข้าใจ", "และสนุกกับการเรียน"].map((word) => (
              <span
                key={word}
                className="font-pixel border-2 border-brand-navy-dark bg-brand-gold/40 px-4 py-1.5 text-sm font-semibold text-brand-navy shadow-[3px_3px_0_var(--brand-navy-dark)]"
              >
                {word}
              </span>
            ))}
          </div>

          <p className="mt-8 text-lg leading-8 text-brand-navy/80">
            ทุกบทเรียนของเราจึงถูกออกแบบเป็น{" "}
            <span className="font-semibold text-brand-terracotta">
              &ldquo;เกม&rdquo;
            </span>
            <br />
            เพื่อให้สุนัขเลือกที่จะร่วมมือด้วยตัวเอง
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-xl text-center">
            <PixelBadge icon="gift">QUEST COMPLETE</PixelBadge>
            <h2 className="mt-4 text-3xl font-bold text-brand-navy sm:text-4xl">
              รีวิวจากผู้ปกครอง
            </h2>
            <p className="mt-3 text-brand-navy/60">
              ความประทับใจจริงจากครอบครัวที่มาฝึกกับเรา
            </p>
          </div>

          <Reviews />
        </div>
      </section>

      <section className="bg-brand-cream px-6 py-20 sm:px-10 sm:py-28">
        <BlogPreview />
      </section>
    </main>
  );
}
