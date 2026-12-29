import { useEffect } from "react";

function usePageTitle(title) {
    useEffect(() => {
        document.title = title
            ? `${title} — My Phrases`
            : "My Phrases — A Collection of Poems";
    }, [title]);
}

export default usePageTitle;