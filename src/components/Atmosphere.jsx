import "./Atmosphere.css";


function Atmosphere({ type }) {
    if (type == "petals") {

        const petalColors = [
            "rgba(174, 126, 119, 0.45)",
            "rgba(190, 145, 135, 0.38)",
            "rgba(157, 112, 108, 0.40)",
            "rgba(205, 169, 155, 0.42)",
        ];

        return (
            <div className="atmosphere petals-atmosphere" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, index) => (
                <span
                    className="petal"
                    key={index}
                    style={{
                        left: `${(index * 17 + 5) % 100}%`,
                        animationDelay: `${(index % 8) * 1.5}s`,
                        animationDuration: `${14 + (index % 5) * 3}s`,
                        backgroundColor: petalColors[index % petalColors.length],
                        width: `${8 + (index % 4) * 2}px`,
                        height: `${12 + (index % 4) * 3}px`,
                        "--drift": `${(index % 2 === 0 ? 1 : -1) * (30 + (index % 4) * 15)}px`,
                        "--sway": `${(index % 2 === 0 ? -1 : 1) * (15 + (index % 3) * 10)}px`,
                    }}
                />
            ))}
            </div>
        );
    }

    if (type === "leaves") {
        return (
            <div className="atmosphere leaves-atmosphere" aria-hidden="true">
            {Array.from({ length: 14 }).map((_, index) => (
                <svg
                    className="leaf"
                    key={index}
                    viewBox="0 0 40 50"
                    style={{
                        left: `${(index * 23 + 8) % 100}%`,
                        animationDelay: `${(index % 7) * 1.8}s`,
                        animationDuration: `${16 + (index % 5) * 3}s`,
                        width: `${16 + (index % 4) * 3}px`,
                        height: `${20 + (index % 4) * 4}px`,
                        "--drift": `${(index % 2 === 0 ? 1 : -1) * (35 + (index % 4) * 12)}px`,
                        "--sway": `${(index % 2 === 0 ? -1 : 1) * (18 + (index % 3) * 12)}px`,
                    }}
                    >
                    <path
                        d="M20 48 C15 39 2 35 5 24 C-1 15 9 8 16 11 C17 2 28 2 29 12 C40 10 43 23 34 29 C37 40 26 42 20 48Z"
                        fill={["#92734F", "#A8875D", "#777D62", "#B18B61"][index % 4]}
                    />
                    <path
                        d="M20 46 Q21 27 20 8 M20 30 L10 19 M20 25 L30 16"
                        stroke="rgba(75, 62, 43, 0.5)"
                        strokeWidth="1"
                        fill="none"
                    />
                </svg>
            ))}
            </div>
        );
    }

    if (type === "ash") {
        return (
            <div className="atmosphere ash-atmosphere" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, index) => (
                <svg
                    className="ash"
                    key={index}
                    viewBox="0 0 20 16"
                    style={{
                        left: `${(index * 31 + 9) % 100}%`,
                        animationDelay: `${(index % 6) * 2}s`,
                        animationDuration: `${14 + (index % 5) * 4}s`,
                        width: `${12 + (index % 4) * 4}px`,
                        height: `${9 + (index % 3) * 4}px`,
                        "--drift": `${(index % 2 === 0 ? 1 : -1) * (25 + (index % 4) * 12)}px`,
                        "--rotation": `${(index % 2 === 0 ? 1 : -1) * (120 + (index % 4) * 60)}deg`,
                    }}
                    >
                    <path
                        d="M3 4 L8 2 L11 5 L17 3 L16 8 L19 11 L13 14 L8 12 L4 15 L2 10 L5 7 Z"
                        fill={["#665C50", "#817467", "#4E4B46", "#938778"][index % 4]}
                    />
                    <path
                        d="M3 4 L8 2 L11 5 L17 3 L16 8 L19 11 L13 14 L8 12 L4 15 L2 10"
                        fill="none"
                        stroke="#393837"
                        strokeWidth="0"
                    />
                </svg>
            ))}
            </div>
        );
    }
    
    if (type === "mist") {
        return (
            <div className="atmosphere mist-atmosphere" aria-hidden="true">
            <span className="mist-layer mist-one"></span>
            <span className="mist-layer mist-two"></span>
            <span className="mist-layer mist-three"></span>
            </div>
        );
    }

    if (type === "drift") {
        return (
            <div className="atmosphere drift-atmosphere" aria-hidden="true">
            {Array.from({ length: 70 }).map((_, index) => (
                <span
                className={`drift-particle ${
                    index % 3 === 0 ? "snow-flake" : "snow-dust"
                }`}
                key={index}
                style={{
                    left: `${(index * 37 + 3) % 100}%`,
                    "--size": `${2 + (index % 3)}px`,
                    "--scatter": `${(index % 2 === 0 ? 1 : -1) * (35 + (index % 6) * 18)}px`,
                    "--lift": `${70 + (index % 6) * 22}px`,
                    animationDelay: `${(index % 8) * 1.1}s`,
                    animationDuration: `${12 + (index % 5) * 2}s`,
                }}
                />
            ))}
            </div>
        );
    }
    return null;
}

export default Atmosphere;
