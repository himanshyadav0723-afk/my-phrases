
import { useParams, Link } from "react-router-dom";
import { poems } from "../data/poems";
import { chapters } from "../data/chapters";
import { poemContent } from "../data/poemContent";
import { useEffect, useState, useRef } from "react";
import NotFound from "./NotFound";
import usePageTitle from "../hooks/usePageTitle";
import "./Poem.css";

function Poem() {
    const { slug } = useParams();
    
    const [showInterpretation, setShowInterpretation] = useState(false);
    const [showClosing, setShowClosing] = useState(false);
    const interpretationButtonRef = useRef(null);
    const closeButtonRef = useRef(null);

    useEffect(() => {
        if (!showInterpretation) return;

        function handleKeyDown(event) {
            if (event.key === "Escape") {
                setShowInterpretation(false);
            }

            if (event.key === "Tab") {
                event.preventDefault();
                closeButtonRef.current?.focus();
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };

    }, [showInterpretation]);

    useEffect(() => {
        if (!showInterpretation) return;

        closeButtonRef.current?.focus();

        return () => {
            interpretationButtonRef.current?.focus();
        };
    }, [showInterpretation]);

    useEffect(() => {
    setShowClosing(false);
    }, [slug]);


    const poem = poems.find(
        (item) => item.slug === slug
    );

    usePageTitle(
        showClosing ? "The Last Page" : poem?.title || "A Lost Page"
    );

    if (!poem) {
        return <NotFound />;
    }
    
    const currentPoem = poemContent[poem.slug];

    const chapter = chapters.find(
        (item) => item.id === poem.chapterId
    );

    const currentIndex = poems.findIndex(
        (item) => item.id === poem.id
    );

    const previousPoem = poems[currentIndex - 1];
    const nextPoem = poems[currentIndex + 1];

    const isLastPoem = currentIndex === poems.length - 1;
    const firstPoem = poems[0];

    return (
        <>
            {/* POEM PAGE */}
            <div
                className={`poem-page ${showClosing ? "page-hidden" : ""} ${
                poem.atmosphere ? `poem-atmosphere-${poem.atmosphere}` : ""
                }`}
                style={{
                    backgroundColor: chapter.theme.hoverBackground,
                    color: chapter.theme.text,
                }}
            >
                <Link
                    to={`/chapter/${chapter.slug}`}
                    className="back-link"
                >
                    ← Back to {chapter.title}
                </Link>

                <main className="poem-reading">
                    {poem.atmosphere === "moon-bloom" && (
                        <div className="moon-bloom-atmosphere" aria-hidden="true">
                            <div className="moon-bloom-moon"></div>

                            <div className="moon-bloom-cloud cloud-one"></div>
                            <div className="moon-bloom-cloud cloud-two"></div>
                        </div>
                    )}

                    <header className="poem-header">
                        <p className="chapter-label">
                            CHAPTER {String(chapter.id).padStart(2, "0")}
                        </p>

                        <h1>{poem.title}</h1>

                        <div className="poem-divider"></div>
                    </header>

                    <article className="poem-text">
                        {currentPoem ? (
                            currentPoem.content.split("\n").map((line, index) => (
                                <p
                                    key={index}
                                    className={line ? "poem-line" : "stanza-space"}
                                >
                                    {line || "\u00A0"}
                                </p>
                            ))
                        ) : (
                            <p>Poem coming soon...</p>
                        )}
                    </article>

                    {/* Interpretation button */}
                    {currentPoem?.interpretation && (
                        <button
                            ref={interpretationButtonRef}
                            className="interpretation-button"
                            onClick={() => setShowInterpretation(true)}
                        >
                            Explore the meaning
                        </button>
                    )}

                    {/* Close the Book button */}
                    {isLastPoem && (
                        <div className="close-book-wrapper">
                            <button
                                className="close-book-button"
                                onClick={() => setShowClosing(true)}
                            >
                                Close the Book
                                <span>→</span>
                            </button>
                        </div>
                    )}

                    <nav className="poem-navigation">
                        {previousPoem ? (
                            <Link to={`/poem/${previousPoem.slug}`}>
                                ← Previous Poem
                                <span>{previousPoem.title}</span>
                            </Link>
                        ) : (
                            <span className="nav-disabled">
                                ← Previous Poem
                                <span>Beginning of collection</span>
                            </span>
                        )}

                        {nextPoem ? (
                            <Link to={`/poem/${nextPoem.slug}`}>
                                Next Poem →
                                <span>{nextPoem.title}</span>
                            </Link>
                        ) : (
                            <span className="nav-disabled">
                                Next Poem →
                                <span>End of collection</span>
                            </span>
                        )}
                    </nav>

                </main>

                {/* Interpretation drawer */}
                {currentPoem?.interpretation && (
                    <>
                        <div
                            className={`interpretation-overlay ${
                                showInterpretation ? "visible" : ""
                            }`}
                            onClick={() => setShowInterpretation(false)}
                        />

                        <aside
                            role="dialog"
                            aria-modal={showInterpretation ? true : undefined}
                            aria-label="Poem interpretation"
                            inert={!showInterpretation}
                            className={`interpretation-drawer ${
                                showInterpretation ? "open" : ""
                            }`}
                        >
                            <button
                                ref={closeButtonRef}
                                className="interpretation-close"
                                onClick={() => setShowInterpretation(false)}
                                aria-label="Close interpretation"
                            >
                                ×
                            </button>

                            <p className="interpretation-label">
                                BEHIND THE WORDS
                            </p>

                            <h2>{poem.title}</h2>

                            <div className="interpretation-divider" />

                            <p className="interpretation-text">
                                {currentPoem.interpretation}
                            </p>
                        </aside>
                    </>
                )}

            </div>

            {/* THE LAST PAGE */}
            {showClosing && (
                <div className="closing-page">

                    <div className="closing-atmosphere">
                        <span className="closing-particle particle-one"></span>
                        <span className="closing-particle particle-two"></span>
                        <span className="closing-particle particle-three"></span>
                        <span className="closing-particle particle-four"></span>
                        <span className="closing-moon"></span>
                    </div>

                    <main className="closing-content">

                        <p className="closing-label">THE LAST PAGE</p>

                        <div className="closing-divider"></div>

                        <h1>
                            And so, the pages
                            <br />
                            come to rest.
                        </h1>

                        <p className="closing-message">
                            Perhaps the words end here,
                            <br />
                            but what they leave behind does not.
                        </p>

                        <div className="closing-divider"></div>

                        <p className="closing-thanks">
                            THANK YOU FOR READING
                        </p>

                        <p className="closing-book-title">MY PHRASES</p>

                        <div className="closing-actions">

                            <Link to="/">
                                Return to the Library
                            </Link>

                            <Link to={`/poem/${firstPoem.slug}`}>
                                Read Again
                            </Link>

                            <button
                                onClick={() => setShowClosing(false)}
                            >
                                Stay a Little Longer
                            </button>

                        </div>

                    </main>
                </div>
            )}
            
            
        </>
    );
}

export default Poem;
