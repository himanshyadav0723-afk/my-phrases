import { useParams, Link } from "react-router-dom";
import { chapters } from "../data/chapters";
import { poems } from "../data/poems";
import Atmosphere from "../components/Atmosphere";
import NotFound from "./NotFound";
import usePageTitle from "../hooks/usePageTitle";
import "./Chapter.css";

function Chapter() {
  const { slug } = useParams();

  const chapter = chapters.find(
    (item) => item.slug === slug
  );
  usePageTitle(chapter?.title || "A Lost Page");

  if (!chapter) {
    return <NotFound />;
  }

  const chapterPoems = poems.filter(
    (poem) => poem.chapterId === chapter.id
  );

  const currentIndex = chapters.findIndex(
    (item) => item.id === chapter.id
  );

  const previousChapter = chapters[currentIndex - 1]; 
  const nextChapter = chapters[currentIndex + 1];

  return (
    <div
      className="chapter-page"
      style={{
        backgroundColor: chapter.theme.hoverBackground,
        color: chapter.theme.text,
      }}
    >
    <Atmosphere
      type={chapter.atmosphere}
      className="chapter-atmosphere"
    />
    <Link to="/" className="back-link">
        ← Back to Library
    </Link>

    <div className="chapter-layout">

    <section className="chapter-intro">

    <div className="chapter-heading">
        <span className="chapter-label">
        CHAPTER {String(chapter.id).padStart(2, "0")}
        </span>

        <div className="chapter-divider"></div>

        <h1>{chapter.title}</h1>

        <p className="chapter-subtitle">
        {chapter.subtitle}
        </p>
    </div>

    <div className="chapter-description-wrapper">
        <span className="description-mark">❝</span>

        <p className="chapter-description">
        {chapter.description}
        </p>
    </div>

    <p className="chapter-footer">
        A COLLECTION OF POEMS
        <span> · </span>
        {String(chapterPoems.length).padStart(2, "0")} POEMS
    </p>

    </section>

    <section className="poem-panel">
      <p className="poem-panel-label">
          THE COLLECTION
      </p>

      <h2>Contents</h2>

      <div className="poem-grid">
        {chapterPoems.map((poem, index) => (
        <Link
        to={`/poem/${poem.slug}`}
        className="poem-card"
        key={poem.id}
        >
          <span>
              {String(index + 1).padStart(2, "0")}
          </span>

          <h3>{poem.title}</h3>

          <span className="poem-arrow">↗</span>
        </Link>
        ))}
      </div>
    </section>
    </div>

      {/* Chapter navigation */}
      <nav className="chapter-navigation"
         aria-label="Chapter navigation">

        {previousChapter ? (
          <Link to={`/chapter/${previousChapter.slug}`}>
            <span className="chapter-nav-label">
              ← Previous Chapter
            </span>

            <span className="chapter-nav-title">
              {previousChapter.title}
            </span>
          </Link>
        ) : (
          <div className="chapter-nav-disabled">
            <span className="chapter-nav-label">
              ← Previous Chapter
            </span>

            <span className="chapter-nav-title">
              Beginning of the book
            </span>
          </div>
        )}

        {nextChapter ? (
          <Link to={`/chapter/${nextChapter.slug}`}>
            <span className="chapter-nav-label">
              Next Chapter →
            </span>

            <span className="chapter-nav-title">
              {nextChapter.title}
            </span>
          </Link>
        ) : (
          <div className="chapter-nav-disabled">
            <span className="chapter-nav-label">
              Next Chapter →
            </span>

            <span className="chapter-nav-title">
              End of the book
            </span>
          </div>
        )}

      </nav>

    </div>
  );
}

export default Chapter;