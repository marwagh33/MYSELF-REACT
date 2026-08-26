function About() {
  return (
    <main className="page">
      <div className="page-header">
        <p>THE STORY</p>
        <h1>About Noir</h1>
      </div>

      <section className="about">
        <div>
          <p className="small-title">EST. 2026</p>
          <h2>More Than Just A Bar.</h2>

          <p>
            NOIR is a modern nightlife destination created for
            people who appreciate great drinks, beautiful spaces
            and unforgettable moments.
          </p>

          <p>
            From carefully crafted cocktails to late-night music,
            every detail is designed to make your night different.
          </p>
        </div>

        <div className="about-box">
          <span>01</span>
          <h3>CRAFT</h3>
          <p>Every drink is carefully created.</p>

          <span>02</span>
          <h3>VIBES</h3>
          <p>Music that keeps the night alive.</p>
        </div>
      </section>
    </main>
  );
}

export default About;