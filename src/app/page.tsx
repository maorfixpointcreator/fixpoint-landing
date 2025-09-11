// src/app/page.tsx
export default function Page() {
  return (
    <main className="container">
      <header className="header">
        <div className="brand">
          <img src="/fixpoint-logo.svg" alt="FIXPOINT" />
          <h1>FIXPOINT</h1>
        </div>
        <nav className="nav">
          <a href="#services">שירותים</a>
          <a href="#contact">צור קשר</a>
        </nav>
      </header>

      <section className="hero">
        <h2>ברוכים הבאים ל-FIXPOINT</h2>
        <p>
          אנחנו מתמחים בפתרונות מתקדמים לניהול מוסכים, ביטוח ושירותי תמיכה טכנולוגית.
        </p>
        <div className="cta">
          <a className="btn" href="tel:+972528388995">התקשר עכשיו • 052-8388995</a>
          <a className="btn ghost" href="mailto:Maor.Fixpoint@gmail.com">שלח אימייל</a>
        </div>
      </section>

      <section id="services" className="cards">
        <article className="card">
          <h3>ניהול מוסכים</h3>
          <p>מערכות ERP מותאמות, זרימות עבודה חכמות ודוחות בזמן אמת.</p>
        </article>
        <article className="card">
          <h3>פתרונות לביטוח</h3>
          <p>אינטגרציות, אוטומציות ותהליכי תביעה מהירים ומדויקים.</p>
        </article>
        <article className="card">
          <h3>תמיכה טכנולוגית</h3>
          <p>DevOps, ענן, אבטחת מידע ו-Helpdesk מנוהל לעסקים.</p>
        </article>
      </section>

      <section id="contact" className="contact">
        <h3>דברו איתנו</h3>
        <ul>
          <li><strong>טלפון:</strong> <a href="tel:+972528388995">052-8388995</a></li>
          <li><strong>אימייל:</strong> <a href="mailto:Maor.Fixpoint@gmail.com">Maor.Fixpoint@gmail.com</a></li>
        </ul>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} FIXPOINT • כל הזכויות שמורות
      </footer>
    </main>
  );
}
