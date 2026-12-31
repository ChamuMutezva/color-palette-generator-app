"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GeneratedColor } from "@/app/lib/color";
import {
    generatePalette,
    PALETTE_TYPES,
    type PaletteType,
} from "@/app/lib/palette";

type PaletteSnapshot = { type: PaletteType; colors: GeneratedColor[] };

const MAX_HISTORY = 50;

function parseColorsFromURL(colorsParam: string): GeneratedColor[] {
    return colorsParam.split(",").map((hex) => ({
        hue: 0,
        saturation: 0,
        lightness: 0,
        hsl: "hsl(0, 0%, 0%)",
        hex: `#${hex}`,
        locked: false,
        translucent: true,
    }));
}

function serializeColorsToURL(colors: GeneratedColor[]): string {
    return colors.map((c) => c.hex.replace("#", "")).join(",");
}

function getInitialState(
    initialType?: string,
    initialColors?: string,
): PaletteSnapshot {
    if (
        initialType &&
        initialColors &&
        PALETTE_TYPES.includes(initialType as PaletteType)
    ) {
        return {
            type: initialType as PaletteType,
            colors: parseColorsFromURL(initialColors),
        };
    }
    const type: PaletteType = "analogous";
    return { type, colors: generatePalette(type) };
}

export function usePalette(initialType?: string, initialColors?: string) {
    const [current, setCurrent] = useState<PaletteSnapshot>(() =>
        getInitialState(initialType, initialColors),
    );
    const [history, setHistory] = useState<PaletteSnapshot[]>([]);
    const [future, setFuture] = useState<PaletteSnapshot[]>([]);
    const [showLockedMessage, setShowLockedMessage] = useState(false);
    const lockedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Clean up the locked-message timer on unmount
    useEffect(
        () => () => {
            if (lockedTimerRef.current) clearTimeout(lockedTimerRef.current);
        },
        [],
    );

    // ---- URL sync (state → URL) --------------------------------------------
    useEffect(() => {
        if (current.colors.length === 0) return;
        const url = new URL(window.location.href);
        url.searchParams.set("type", current.type);
        url.searchParams.set("colors", serializeColorsToURL(current.colors));
        window.history.replaceState({}, "", url.toString());
    }, [current]);

    // ---- URL sync (URL → state, for back/forward) --------------------------
    useEffect(() => {
        const handlePopState = () => {
            const url = new URL(window.location.href);
            const paramType = url.searchParams.get("type");
            const paramColors = url.searchParams.get("colors");

            setCurrent((prev) => {
                const nextType =
                    paramType &&
                    PALETTE_TYPES.includes(paramType as PaletteType)
                        ? (paramType as PaletteType)
                        : prev.type;
                const nextColors = paramColors
                    ? parseColorsFromURL(paramColors)
                    : prev.colors;
                return { type: nextType, colors: nextColors };
            });
        };
        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, []);

    // ---- Actions ----------------------------------------------------------
    const handleGenerate = useCallback(() => {
        const { colors, type } = current;
        if (colors.length === 0) return;

        if (colors.every((c) => c.locked)) {
            setShowLockedMessage(true);
            if (lockedTimerRef.current) clearTimeout(lockedTimerRef.current);
            lockedTimerRef.current = setTimeout(
                () => setShowLockedMessage(false),
                3000,
            );
            return;
        }

        const firstLocked = colors.find((c) => c.locked);
        const startHue = firstLocked ? firstLocked.hue : undefined;
        const newPalette = generatePalette(type, startHue);
        const newColors = colors.map((color, i) =>
            color.locked ? color : newPalette[i],
        );

        setHistory((h) => [...h, current].slice(-MAX_HISTORY));
        setFuture([]);
        setCurrent({ type, colors: newColors });
    }, [current]);

    const handleTypeChange = useCallback(
        (newType: PaletteType) => {
            if (newType === current.type) return;
            setHistory((h) => [...h, current].slice(-MAX_HISTORY));
            setFuture([]);
            setCurrent({ ...current, type: newType });
        },
        [current],
    );

    const handleToggleLock = useCallback(
        (index: number) => {
            const newColors = current.colors.map((c, i) =>
                i === index ? { ...c, locked: !c.locked } : c,
            );
            setHistory((h) => [...h, current].slice(-MAX_HISTORY));
            setFuture([]);
            setCurrent({ ...current, colors: newColors });
        },
        [current],
    );

    const handleUndo = useCallback(() => {
        if (history.length === 0) return;
        const prev = history[history.length - 1];
        setHistory((h) => h.slice(0, -1));
        setFuture((f) => [...f, current]);
        setCurrent(prev);
    }, [history, current]);

    const handleRedo = useCallback(() => {
        if (future.length === 0) return;
        const next = future[future.length - 1];
        setFuture((f) => f.slice(0, -1));
        setHistory((h) => [...h, current].slice(-MAX_HISTORY));
        setCurrent(next);
    }, [future, current]);

    // ---- Keyboard shortcuts ----------------------------------------------
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement | null;
            const isTextInput =
                !!target &&
                (target.tagName === "INPUT" ||
                    target.tagName === "TEXTAREA" ||
                    target.isContentEditable);

            if (e.code === "Space") {
                if (isTextInput || target?.tagName === "BUTTON") return;
                e.preventDefault();
                handleGenerate();
                return;
            }

            const mod = e.metaKey || e.ctrlKey;
            if (mod && e.key.toLowerCase() === "z") {
                if (isTextInput) return;
                e.preventDefault();
                if (e.shiftKey) handleRedo();
                else handleUndo();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [handleGenerate, handleUndo, handleRedo]);

    return {
        colors: current.colors,
        type: current.type,
        handleGenerate,
        handleTypeChange,
        handleToggleLock,
        handleUndo,
        handleRedo,
        canUndo: history.length > 0,
        canRedo: future.length > 0,
        showLockedMessage,
    };
}
