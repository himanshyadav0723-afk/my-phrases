import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";
import "./NotFound.css";

function NotFound() {
    usePageTitle("A Lost Page");

    return (
        <main className="not-found-page">

            <div className="not-found-content">

                <span className="error-code">404</span>

                <p className="not-found-label">
                    A LOST PAGE
                </p>

                <div className="not-found-divider" />

                <h1>
                    Somewhere between
                    <br />
                    the unwritten words.
                </h1>

                <p className="not-found-message">
                    The page you seek could not be found.
                </p>

                <Link to="/" className="not-found-link">
                    ← Return to the Library
                </Link>

            </div>

        </main>
    );
}

export default NotFound;