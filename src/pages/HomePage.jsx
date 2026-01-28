import heroHome from "../assets/hero-home.jpeg";

function HomePage() {
  return (
    <section className="page page--home" aria-labelledby="home-title">
      <h1 id="home-title" className="page__title">
        Welcome to Elnaz Clay Studio
      </h1>
      <p className="page__intro">
        A cozy corner of the web where Persian-inspired pottery meets modern
        design. Learn how clay, water, and fire can become something you use
        every day.
      </p>

      <div className="home-grid">
        <article className="home-hero">
          <p className="home-hero__eyebrow">
            <span aria-hidden="true">✨</span>
            Beginner friendly
          </p>
          <h2 className="home-hero__title">
            Start your first wheel or hand-built piece
          </h2>
          <p className="home-hero__text">
            You do not need any art background. We walk through each step
            slowly, with clear checklists you can repeat at home or in a shared
            studio.
          </p>
          <ul className="home-hero__list">
            <li>Short lessons you can review after class</li>
            <li>Simple vocabulary for English learners</li>
            <li>Examples inspired by traditional Iranian forms</li>
          </ul>
          <p className="home-hero__note">
            Tip: bring a small notebook. Clay is messy, but your notes do not
            have to be.
          </p>
        </article>

        <figure className="home-hero-image">
          <img
            src={heroHome}
            alt="Deep blue Persian ceramic dish with gold calligraphy on a patterned textile"
            className="home-hero-image__img"
          />
          <figcaption className="home-hero-image__caption">
            The studio palette comes from pieces like this: navy, turquoise, and
            warm gold.
          </figcaption>
        </figure>
      </div>

      <aside className="home-highlight" aria-label="Workshop highlights">
        <p className="home-highlight__label">Workshop rhythm</p>
        <h2 className="home-highlight__title">Center, shape, decorate, share</h2>
        <p className="home-highlight__line">
          We begin with centering the clay, then forming simple bowls and cups,
          and finally exploring carving and underglaze patterns.
        </p>
        <p className="home-highlight__line">
          Many patterns come from Persian tiles and textiles, so you can
          connect your pieces to stories from home.
        </p>
      </aside>
    </section>
  );
}

export default HomePage;
