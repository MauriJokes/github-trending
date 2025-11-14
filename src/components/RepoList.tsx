import { useCallback, useRef, useState } from "react";
import { useFetchRepos } from "../hooks/useFetchRepos";
import RepoCard from "./RepoCard";

export default function RepoList() {
    const [page, setPage] = useState(1);
    const { repos, loading, hasMore, error } = useFetchRepos(page);

    const observer = useRef<IntersectionObserver | null>(null);

    // Used to track last repo card in the list
    // The last card becomes a trigger point for the infinite scrolling

    // The reason useCallback is used here is because:
    // 1. We don't want to React to render duplicate observers
    //    which could lead to multiple API calls
    // Using useCallback here ensures that the observer is cleanly disconnected and connected once
    const lastRepoRef = useCallback(
        (node: HTMLDivElement | null) => {
            if (loading) return;
            if (observer.current) observer.current.disconnect();
            observer.current = new IntersectionObserver((entries) => {
                // This observers the last repo card
                // When the last repo card is visible on screen, and there are more data (from API hook)
                // It will trigger the setPage state to add 1 page
                if (entries[0].isIntersecting && hasMore) {
                    setPage((prev) => prev + 1);
                }
            });
            if (node) observer.current.observe(node);
        },
        [loading, hasMore]
    );

    return (
        <div className="max-w-4xl mx-auto mt-8 space-y-4 px-3">
            {repos.map((repo, index) =>
                index === repos.length - 1 ? (
                    <div ref={lastRepoRef} key={repo.id}>
                        <RepoCard repo={repo} />
                    </div>
                ) : (
                    <RepoCard key={repo.id} repo={repo} />
                )
            )}

            {loading && <p className="text-center text-gray-500">Loading...</p>}
            {error && (
                <p className="text-center text-red-500">
                    Something went wrong: {error}
                </p>
            )}
            {!hasMore && (
                <p className="text-center text-gray-400">
                    No more repositories
                </p>
            )}
        </div>
    );
}
