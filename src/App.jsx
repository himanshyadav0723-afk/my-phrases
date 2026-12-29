
import { useState } from "react";
import { Link, Routes, Route, useLocation } from "react-router-dom";

import { chapters } from "./data/chapters";
import Chapter from "./pages/Chapter";
import Poem from "./pages/Poem";
import NotFound from "./pages/NotFound";
import usePageTitle from "./hooks/usePageTitle";

import "./App.css";

function Home() {
  usePageTitle();
  const [activeTheme, setActiveTheme] = useState(null);
  const [activeText, setActiveText] = useState(null);  

  return (
    <div
      className="library"
      style={{
        backgroundColor: activeTheme || "#DCD8CF",
        "--heading-color": activeText || "#625F59",
        "--intro-color": activeText ? "#CBC6BE" : "#77736B",
        "--eyebrow-color": activeText ? "#BDB8B0" : "#89847B",
        transition: "background-color 0.5s ease",
      }}
    >
      <img
          src="/niffler.svg"
          alt="Niffler"
          className="brand-logo"
      />
      <header className="heading">
        <p className="eyebrow">A COLLECTION OF POEMS</p>

        <h1>My Phrases</h1>

        <p className="intro">
          Five chapters. Countless feelings.
          A journey through the words left behind.
        </p>
      </header>

      <main className="chapter-container">
        {chapters.map((chapter) => (
          <Link
            to={`/chapter/${chapter.slug}`}
            className="chapter-card"
            key={chapter.id}
            style={{
              "--card-bg": chapter.theme.background,
              "--hover-bg": chapter.theme.hoverBackground,
              "--card-text": chapter.theme.text,
              "--card-accent": chapter.theme.accent,
            }}
            onMouseEnter={() => {
              setActiveTheme(chapter.theme.hoverBackground);
              setActiveText(
                chapter.id === 3 || chapter.id === 4
                  ? "#E8E4DC"
                  : "#625F59"
              );
            }}
            onMouseLeave={() => {
              setActiveTheme(null);
              setActiveText(null);
            }}
          >
            <span className="chapter-number">
              Chapter {chapter.id}
            </span>

            <h2>{chapter.title}</h2>

            <p>{chapter.subtitle}</p>

            <span className="explore">
              Explore chapter →
            </span>
          </Link>
        ))}
      </main>
    </div>
  );
}

function App() {
  const location = useLocation();

  return (
    <div className="page-transition" key={location.pathname}>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/chapter/:slug"
          element={<Chapter />}
        />

        <Route
          path="/poem/:slug"
          element={<Poem />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
