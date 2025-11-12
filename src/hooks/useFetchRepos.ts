import { useEffect, useState, useRef } from "react";
import axios from "axios";
import type { Repo } from "../types/github";
import { getTenDaysAgo } from "../utils/getDate";

const DEBOUNCE_DELAY = 500; // Wait 0.5ms after scroll settles before fetching

export function useFetchRepos(page: number) {
    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchedPages = useRef<Set<number>>(new Set());
    const debounceTimeout = useRef<number | null>(null);

    useEffect(() => {
        if (fetchedPages.current.has(page)) return; // Avoid duplicate fetches

        // Debounce logic: clear previous timer before setting a new one
        if (debounceTimeout.current) {
            clearTimeout(debounceTimeout.current);
        }

        debounceTimeout.current = window.setTimeout(async () => {
            setLoading(true);
            setError(null);
            try {
                const date = getTenDaysAgo();
                const res = await axios.get<{ items: Repo[] }>(
                    `https://api.github.com/search/repositories?q=created:>${date}&sort=stars&order=desc&page=${page}`
                );

                fetchedPages.current.add(page);
                setRepos((prev) => [...prev, ...res.data.items]);
                setHasMore(res.data.items.length > 0);
            } catch (err: any) {
                if (err.response?.status === 429) {
                    setError(
                        "Rate limit exceeded. Please wait a moment before retrying."
                    );
                } else {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
        }, DEBOUNCE_DELAY);

        // Cleanup when component unmounts or page changes
        return () => {
            if (debounceTimeout.current) {
                clearTimeout(debounceTimeout.current);
            }
        };
    }, [page]);

    return { repos, loading, hasMore, error };
}
