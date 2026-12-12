"use client";

import { useEffect, useState } from "react";

export type Registration = {
    status: "started" | "registered";
    at: string;
    proof?: string; // optional confirmation ID / email subject the student pastes
};

const KEY = "nestora_registrations";

// Stored in localStorage for now. Move to a Supabase table (user_id, hackathon_id, status, proof)
// when you want it to follow the student across devices.
export function useRegistrations() {
    const [regs, setRegs] = useState<Record<string, Registration>>({});

    useEffect(() => {
        try {
            setRegs(JSON.parse(localStorage.getItem(KEY) || "{}"));
        } catch {
            /* ignore corrupt data */
        }
    }, []);

    const save = (next: Record<string, Registration>) => {
        setRegs(next);
        try {
            localStorage.setItem(KEY, JSON.stringify(next));
        } catch {
            /* storage full or blocked */
        }
    };

    const start = (id: string) => {
        if (regs[id]?.status === "registered") return;
        save({ ...regs, [id]: { status: "started", at: new Date().toISOString() } });
    };

    const confirm = (id: string, proof?: string) =>
        save({ ...regs, [id]: { status: "registered", at: new Date().toISOString(), proof: proof?.trim() || undefined } });

    const clear = (id: string) => {
        const next = { ...regs };
        delete next[id];
        save(next);
    };

    return { regs, start, confirm, clear };
}