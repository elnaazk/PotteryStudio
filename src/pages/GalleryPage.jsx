import React from "react";
import wheel1 from "../assets/wheel-1.jpeg";
import wheel2 from "../assets/wheel-2.jpeg";
import handbuilt1 from "../assets/handbuilt-1.jpeg";
import handbuilt2 from "../assets/handbuilt-2.jpeg";
import persian1 from "../assets/persian-1.jpeg";
import persian2 from "../assets/persian-2.jpeg";

const pieces = [
  {
    id: "wheel-bowl-1",
    title: "First centered bowl",
    technique: "Wheel thrown",
    style: "Practice form",
    category: "wheel",
    image: wheel1,
  },
  {
    id: "wheel-bowl-2",
    title: "Set of small bowls",
    technique: "Wheel thrown",
    style: "Everyday tableware",
    category: "wheel",
    image: wheel2,
  },
  {
    id: "handbuilt-cup-1",
    title: "Speckled tea bowl",
    technique: "Hand-built",
    style: "Quiet neutral glaze",
    category: "handbuilt",
    image: handbuilt1,
  },
  {
    id: "handbuilt-cup-2",
    title: "Soft lilac cup",
    technique: "Hand-built",
    style: "Layered glaze",
    category: "handbuilt",
    image: handbuilt2,
  },
  {
    id: "persian-dish-1",
    title: "Calligraphy dish",
    technique: "Thrown and carved",
    style: "Gold on deep navy",
    category: "persian",
    image: persian1,
  },
  {
    id: "persian-dish-2",
    title: "Patterned lid",
    technique: "Thrown with lid",
    style: "Text over turquoise field",
    category: "persian",
    image: persian2,
  },
];

const filters = [
  { id: "all", label: "All pieces" },
  { id: "wheel", label: "Wheel work" },
  { id: "handbuilt", label: "Hand-built" },
  { id: "persian", label: "Persian-inspired" },
];

function GalleryPage() {
  const [activeFilter, setActiveFilter] = React.useState("all");

  const visiblePieces =
    activeFilter === "all"
      ? pieces
      : pieces.filter((piece) => piece.category === activeFilter);

  return (
    <section className="page" aria-labelledby="gallery-title">
      <h1 id="gallery-title" className="page__title">
        Learning gallery
      </h1>
      <p className="page__intro">
        Each piece connects to a specific skill: centering, forming walls,
        attaching handles, or decorating with simple Persian-inspired patterns.
      </p>

      <div className="gallery-controls" aria-label="Filter gallery">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={`gallery-filter ${
              activeFilter === filter.id ? "gallery-filter--active" : ""
            }`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {visiblePieces.map((piece) => (
          <article key={piece.id} className="card">
            <div className="card__image-wrapper">
              <img
                src={piece.image}
                alt={`${piece.title} pottery example`}
                className="card__image"
              />
            </div>
            <h2 className="card__title">{piece.title}</h2>
            <p className="card__meta">
              Technique: {piece.technique} · Style: {piece.style}
            </p>
            <p className="card__tag">
              {piece.category === "wheel" && "Wheel practice"}
              {piece.category === "handbuilt" && "Hand-built practice"}
              {piece.category === "persian" && "Persian pattern study"}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default GalleryPage;
