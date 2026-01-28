import aboutMe from "../assets/about-me.jpeg";
import heroWorkspace from "../assets/hero-workspace.jpeg";

function AboutPage() {
  return (
    <section className="page" aria-labelledby="about-title">
      <h1 id="about-title" className="page__title">
        About Elnaz Clay Studio
      </h1>
      <p className="page__intro">
        This studio grows from two places: community studios in the Bay Area and
        the visual language of Iranian tiles, carpets, and metalwork.
      </p>

      <div className="about-layout">
        <div className="about-column">
          <div className="about-text">
            <p>
              Clay is slow on purpose. It gives time to think in two languages,
              to practice measuring and timing, and to make something useful
              with your hands.
            </p>
            <p>
              In many workshops we begin with repeating simple forms, then add{" "}
              <span className="about-accent">Esfahan-style curves</span> or{" "}
              <span className="about-accent">geometric Mashhad borders</span>.
              The goal is not perfect copies but personal versions of familiar
              patterns.
            </p>
          </div>

          <div className="accordion" aria-label="Studio details">
            <details>
              <summary>How classes are structured</summary>
              <div className="accordion__content">
                Sessions usually begin with a short demo, followed by quiet
                practice. At the end we circle back, look at a few pieces
                together, and name one small skill you want to repeat next time.
              </div>
            </details>

            <details>
              <summary>Why pottery for beginners</summary>
              <div className="accordion__content">
                Clay is forgiving. You can recycle failed pieces, try again, and
                still learn something each time. This is helpful if you are also
                juggling work, school, or a new language.
              </div>
            </details>

            <details>
              <summary>Persian influences</summary>
              <div className="accordion__content">
                We borrow ideas from Iranian architecture, miniature painting,
                and everyday objects such as copper trays and tea glasses. The
                patterns become starting points for your own designs.
              </div>
            </details>
          </div>
        </div>

        <div className="about-photos">
          <figure className="about-photo">
            <img
              src={aboutMe}
              alt="Table with brushes, paints, and tea in front of a bright window with plants"
              className="about-photo__img"
            />
            <figcaption className="about-photo__caption">
              Sketching color ideas with tea and sunlight before heading to the
              studio.
            </figcaption>
          </figure>

          <figure className="about-photo about-photo--secondary">
            <img
              src={heroWorkspace}
              alt="Row of pottery wheels with wet clay bowls in a shared studio"
              className="about-photo__img"
            />
            <figcaption className="about-photo__caption">
              Community wheels in San Jose where many of these pieces begin.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
