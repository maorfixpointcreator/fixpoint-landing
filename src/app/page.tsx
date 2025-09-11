// src/app/page.tsx
export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* HERO */}
      <section className="relative mt-10 sm:mt-14 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none bg-[radial-gradient(1200px_circle_at_90%_-10%,#2dd4bf,transparent),radial-gradient(900px_circle_at_0%_120%,#60a5fa,transparent)]" />
        <div className="flex items-center gap-3 text-white/70 text-sm">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
          מוביליות • ביטוח • DevOps • תמיכה טכנולוגית
        </div>

        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
          ברוכים הבאים ל־<span className="text-sky-300">FIXPOINT</span>
        </h1>
        <p className="mt-4 text-white/80 leading-7 max-w-3xl">
          אנחנו מתמחים בפתרונות מתקדמים לניהול מוסכים, ביטוח ושירותי תמיכה טכנולוגית.
          שילוב מנצח של אמינות, מהירות ודיוק—מתוך הבנה עמוקה של תהליכים עסקיים.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="tel:0528388995"
            className="inline-flex items-center gap-2 rounded-full bg-sky-500/90 hover:bg-sky-500 px-5 py-3 text-sm font-semibold shadow-lg transition"
          >
            התקשר עכשיו • 052-8388995
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 px-5 py-3 text-sm font-semibold transition"
          >
            שלח אימייל
          </a>
        </div>
      </section>

      {/* כרטיסי שירותים */}
      <section id="services" className="mt-10 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,.06)]">
          <h3 className="text-lg font-bold">תמיכה טכנולוגית</h3>
          <p className="mt-2 text-white/70 text-sm leading-6">
            Helpdesk מנוהל לעסקים, אבטחת מידע, DevOps, ניטור וניהול תצורה.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,.06)]">
          <h3 className="text-lg font-bold">פתרונות לביטוח</h3>
          <p className="mt-2 text-white/70 text-sm leading-6">
            אינטגרציות, אוטומציות ותהליכים חכמים להפחתת זמנים ועלויות—בדיוק שמבטח צריך.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,.06)]">
          <h3 className="text-lg font-bold">ניהול מוסכים</h3>
          <p className="mt-2 text-white/70 text-sm leading-6">
            מערכות ERP מותאמות, שקיפות בתהליכים ודיווחי אמת—בזמן אמת.
          </p>
        </div>
      </section>

      {/* קטע "עלינו" – החלף בתוכן מהמצגת */}
      <section id="about" className="mt-16 grid gap-6 sm:grid-cols-[1.2fr_.8fr]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h2 className="text-2xl font-bold">על FIXPOINT</h2>
          <p className="mt-3 text-white/75 leading-7">
            כאן נכניס 4-6 בולטים חזקים מהמצגת שלך (חזון, הבידול שלכם, KPIים, דוגמאות לקייסים).
            החלף את הטקסט הזה בתוכן המדויק מהגאמא.
          </p>
          <ul className="mt-4 space-y-2 text-white/80 text-sm leading-6 list-disc pe-4">
            <li>בידול 1 / תועלת עסקית</li>
            <li>בידול 2 / ערך מיידי</li>
            <li>ניסיון/שיתופי פעולה</li>
            <li>מספרים: זמני תגובה / חסכון / שיפור איכות</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <h3 className="text-lg font-bold">למי זה מתאים?</h3>
          <p className="mt-2 text-white/70 text-sm leading-6">
            מוסכים מתקדמים, חברות ביטוח, סוכנויות, יבואנים, וציי רכב.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/75">
            <div className="rounded-lg border border-white/10 p-3">ייעול תהליכים</div>
            <div className="rounded-lg border border-white/10 p-3">הטמעה מהירה</div>
            <div className="rounded-lg border border-white/10 p-3">אבטחת מידע</div>
            <div className="rounded-lg border border-white/10 p-3">שרות מנוהל</div>
          </div>
        </div>
      </section>

      {/* צור קשר */}
      <section id="contact" className="mt-16 mb-24 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10">
        <h2 className="text-2xl font-bold">בואו נדבר</h2>
        <p className="mt-2 text-white/70">
          שלחו מייל, התקשרו או פתחו שיחה בוואטסאפ — נשמח להבין את הצורך המדויק ולהציע פתרון.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3 text-sm">
          <a href="mailto:Maor.Fixpoint@gmail.com" className="rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:bg-white/[0.06] transition">
            ✉️ Maor.Fixpoint@gmail.com
          </a>
          <a href="tel:0528388995" className="rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:bg-white/[0.06] transition">
            📞 052-8388995
          </a>
          <a
            href="https://wa.me/972528388995"
            target="_blank"
            className="rounded-xl border border-white/10 bg-emerald-500/10 p-4 hover:bg-emerald-500/20 text-emerald-300 transition"
          >
            🟢 וואטסאפ מיידי
          </a>
        </div>
      </section>
    </main>
  );
}
