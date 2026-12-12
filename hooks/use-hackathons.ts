"use client";

import { useEffect, useState } from "react";
import { INITIAL_HACKATHONS } from "@/lib/mock-data";
import { Hackathon } from "@/types/database.types";

export function useHackathons() {
    const [hackathons, setHackathons] = useState<Hackathon[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isLive, setIsLive] = useState(false);

    useEffect(() => {
        let cancelled = false;

        fetch("/api/hackathons")
            .then((r) => (r.ok ? r.json() : Promise.reject(new Error("feed failed"))))
            .then((data) => {
                if (cancelled) return;
                const live: Hackathon[] = data.hackathons ?? [];
                if (live.length) {
                    setHackathons(live);
                    setIsLive(true);
                } else {
                    setHackathons(INITIAL_HACKATHONS); // never leave the page empty
                }
            })
            .catch(() => !cancelled && setHackathons(INITIAL_HACKATHONS))
            .finally(() => !cancelled && setIsLoading(false));

        return () => {
            cancelled = true;
        };
    }, []);

    return { hackathons, isLoading, isLive };
}