import { useState } from "react";
function portfolio() {
   const [activeCategory, setActiveCategory] = useState("ALL");
  const portfolioItems = [
    {
      title: "Portrait Photography",
      category: "PORTRAITS",
      image: "IMG_2438.JPG.jpeg",
    },
    {
      title: "Studio Sessions",
      category: "STUDIO & OUTDOOR",
      image: "IMG_2439.JPG.jpeg",
    },
    {
      title: "Corporate Events",
      category: "EVENTS",
      image: "IMG_2440.JPG.jpeg",
    },
    
  ];
  const categories = ["ALL", "PORTRAITS", "STUDIO & OUTDOOR", "EVENTS"];
  const filteredItems =
    activeCategory === "ALL"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);
  return (
    <section className="packages" id="videography">
      <div className="film-hero">
        <div className="film-content">
          <p className="section-label">PHOTOGRAPHY, VIDEOGRAPHY & FILM</p>

          <h2>Some Stories Deserve More Than a Photograph</h2>

          <p>
            We combine cinematic techniques, visual creativity and purposeful
            storytelling to create films that inform, engage and inspire
          </p>

          <button>Explore Our Films</button>
        </div>
      </div>

      <div className="documentary-feature">
        <div className="documentary-text">
          <p className="section-label">DOCUMENTARY</p>

          <h3>Stories Worth Telling</h3>

          <p>
            From compelling perspectives to impactful storytelling, we create
            documentaries that communicate ideas and preserve meaningful stories
          </p>
        </div>

        <div className="documentary-image">
          <img
            src="/images/IMG_2438.JPG.jpeg"
            alt="DAM Studios documentary production"
          />
        </div>
      </div>
     <div className="portfolio-gallery" id="portfolio">
        <div className="portfolio-heading">
          <h2 className="section-label">PORTFOLIO</h2>
         
        </div>

        <div className="portfolio-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredItems.map((item) => (
            <div className="portfolio-item" key={item.title}>
              <img src={`/images/${item.image}`} alt={item.title} />
              <div className="portfolio-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default portfolio;
