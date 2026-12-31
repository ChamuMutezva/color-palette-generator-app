"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import type { StaticImageData } from "next/image";

import FiveColumnBackdrop from "@/components/FiveColumnBackdrop";
import Header from "@/components/header";

import Copy from "/public/assets/images/icon-copy.svg";
import LockOpen from "/public/assets/images/icon-lock-open.svg";
import LockClosed from "/public/assets/images/icon-lock-closed.svg";
import RandomMode from "/public/assets/images/icon-mode-random.svg";
import MonochromeMode from "/public/assets/images/icon-mode-monochrome.svg";
import AnalogousMode from "/public/assets/images/icon-mode-analogous.svg";
import ComplementaryMode from "/public/assets/images/icon-mode-complementary.svg";
import TriadicMode from "/public/assets/images/icon-mode-triadic.svg";
import Generate from "/public/assets/images/icon-generate.svg";
import type { CopyFormat } from "@/components/header";
import { GeneratedColor } from "../app/lib/color";
import {
    generatePalette,
    PALETTE_LABELS,
    PALETTE_TYPES,
    type PaletteType,
} from "../app/lib/palette";

type Toast = {
    message: string;
    type: "success" | "error";
};

type PaletteSnapshot = {
    type: PaletteType;
    colors: GeneratedColor[];
};

const MAX_HISTORY = 50;

interface PaletteGeneratorProps {
    initialType?: string;
    initialColors?: string;
}

export default function PaletteGenerator({
    initialType,
    initialColors,
}: Readonly<PaletteGeneratorProps>) {
    // 1. Helper functions
    const parseColorsFromURL = (colorsParam: string): GeneratedColor[] => {
        return colorsParam.split(",").map((hex) => ({
            hue: 0,
            saturation: 0,
            lightness: 0,
            hsl: "hsl(0, 0%, 0%)",
            hex: `#${hex}`,
            locked: false,
            translucent: true,
        }));
    };

    const serializeColorsToURL = (colors: GeneratedColor[]): string => {
        return colors.map((c) => c.hex.replace("#", "")).join(",");
    };

    // 2. Compute initial state synchronously to avoid setState in useEffect
    const getInitialState = () => {
        let initialPaletteType: PaletteType = "analogous";
        let initialPaletteColors: GeneratedColor[] = [];

        if (
            initialType &&
            initialColors &&
            PALETTE_TYPES.includes(initialType as PaletteType)
        ) {
            initialPaletteType = initialType as PaletteType;
            initialPaletteColors = parseColorsFromURL(initialColors);
        } else {
            initialPaletteColors = generatePalette(initialPaletteType);
        }

        return { initialPaletteType, initialPaletteColors };
    };

    const { initialPaletteType, initialPaletteColors } = getInitialState();

    // 3. Initialize state directly with the computed values
    const [colors, setColors] =
        useState<GeneratedColor[]>(initialPaletteColors);
    const [type, setType] = useState<PaletteType>(initialPaletteType);
    const [history, setHistory] = useState<PaletteSnapshot[]>([]);
    const [future, setFuture] = useState<PaletteSnapshot[]>([]);
    const [mobileModesOpen, setMobileModesOpen] = useState(false);
    const [toast, setToast] = useState<Toast | null>(null);
    const [showLockedMessage, setShowLockedMessage] = useState(false);

    const paletteModes: { type: PaletteType; icon: StaticImageData }[] = [
        { type: "random", icon: RandomMode },
        { type: "monochrome", icon: MonochromeMode },
        { type: "analogous", icon: AnalogousMode },
        { type: "complementary", icon: ComplementaryMode },
        { type: "triadic", icon: TriadicMode },
    ];

    const showToast = useCallback(
        (message: string, type: "success" | "error") => {
            setToast({ message, type });
            setTimeout(() => setToast(null), 5000);
        },
        [],
    );

    const handleCopyHex = async (hex: string) => {
        try {
            await navigator.clipboard.writeText(hex);
            showToast(`Copied as hex codes - ${hex}`, "success");
        } catch (err) {
            showToast("Couldn't copy the palette. Try again.", "error");
        }
    };

    const handleCopyAll = async (format: CopyFormat) => {
        try {
            if (format === "css") {
                const variables = colors
                    .map((c, i) => `  --color-${i + 1}: ${c.hex};`)
                    .join("\n");
                const css = `:root {\n${variables}\n}`;
                await navigator.clipboard.writeText(css);
                const names = colors
                    .map((color, i) => `--color-${i + 1}: ${color.hex}`)
                    .join(", ");
                showToast(`Copied as CSS variables - ${names}`, "success");
            } else if (format === "hex") {
                const hexes = colors.map((c) => c.hex);
                await navigator.clipboard.writeText(hexes.join(", "));
                showToast(
                    `Copied as hex codes - ${hexes.join(", ")}`,
                    "success",
                );
            } else {
                await navigator.clipboard.writeText(window.location.href);
                showToast("Copied a link to this palette", "success");
            }
        } catch {
            showToast("Couldn't copy the palette. Try again.", "error");
        }
    };

    // Sync state changes to URL (this will also run once on mount to ensure URL is correct)
    useEffect(() => {
        if (colors.length > 0) {
            const url = new URL(window.location.href);
            url.searchParams.set("type", type);
            url.searchParams.set("colors", serializeColorsToURL(colors));
            window.history.replaceState({}, "", url.toString());
        }
    }, [colors, type]);
    

    // Sync URL → state for external navigations (browser back/forward).
    // Self-triggered replaceState won't fire popstate, so this is safe.
    useEffect(() => {
        const handlePopState = () => {
            const url = new URL(window.location.href);
            const paramType = url.searchParams.get("type");
            const paramColors = url.searchParams.get("colors");

            if (paramType && PALETTE_TYPES.includes(paramType as PaletteType)) {
                setType(paramType as PaletteType);
            }
            if (paramColors) {
                setColors(parseColorsFromURL(paramColors));
            }
        };
        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, []);

    // Wrapped in useCallback to prevent stale closures in the keydown effect
    const handleGenerate = useCallback(() => {
        if (colors.length === 0) return;

        const allLocked = colors.every((c) => c.locked);
        if (allLocked) {
            setShowLockedMessage(true);
            setTimeout(() => setShowLockedMessage(false), 3000);
            return;
        }

        const firstLocked = colors.find((c) => c.locked);
        const startHue = firstLocked ? firstLocked.hue : undefined;
        const newPalette = generatePalette(type, startHue);
        const newColors = colors.map((color, index) =>
            color.locked ? color : newPalette[index],
        );

        setHistory((h) => [...h, { type, colors }].slice(-MAX_HISTORY));
        setFuture([]);
        setColors(newColors);
    }, [colors, type]);

    const handleTypeChange = useCallback((newType: PaletteType) => {
    if (newType === type) return;
    setHistory((h) => [...h, { type, colors }].slice(-MAX_HISTORY));
    setFuture([]);
    setType(newType);
  }, [type, colors]);

  const handleToggleLock = useCallback((index: number) => {
    const newColors = colors.map((c, i) =>
      i === index ? { ...c, locked: !c.locked } : c
    );
    setHistory((h) => [...h, { type, colors }].slice(-MAX_HISTORY));
    setFuture([]);
    setColors(newColors);
  }, [type, colors]);

   // ---- Undo / redo ----
  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setFuture((f) => [...f, { type, colors }]);
    setColors(prev.colors);
    setType(prev.type);
  }, [history, type, colors]);

   const handleRedo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[future.length - 1];
    setFuture((f) => f.slice(0, -1));
    setHistory((h) => [...h, { type, colors }].slice(-MAX_HISTORY));
    setColors(next.colors);
    setType(next.type);
  }, [future, type, colors]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTextInput =
        !!target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
           if (e.code === "Space") {
        // Don't hijack space when typing or when a button is focused
        // (browser will activate the button normally).
        if (isTextInput || target?.tagName === "BUTTON") return;
        e.preventDefault();
        handleGenerate();
        return;
      }
       const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "z") {
        if (isTextInput) return;
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      }
    };
       window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleGenerate, handleUndo, handleRedo]);

    const getDescription = () => {
        switch (type) {
            case "analogous":
                return "Calm colours that sit side by side";
            case "complementary":
                return "Colors opposite each other on the wheel";
            case "triadic":
                return "Three colors evenly spaced on the wheel";
            case "monochrome":
                return "Variations of a single base hue";
            default:
                return "Completely random, well-spaced colors";
        }
    };

    return (
        <div className="relative mx-auto min-h-dvh w-full overflow-hidden bg-[#faf7f5]">
            <FiveColumnBackdrop />

            {toast && (
                <div
                    className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] md:max-w-md px-6 py-3 rounded-2xl shadow-lg text-sm font-medium flex items-center gap-2 text-center animate-in fade-in slide-in-from-top-2 ${
                        toast.type === "success"
                            ? "bg-green-600 text-white"
                            : "bg-red-600 text-white"
                    }`}
                >
                    {toast.type === "success" && (
                        <svg
                            className="h-5 w-5 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    )}
                    <span>{toast.message}</span>
                </div>
            )}

            {/* Locked message */}
            {showLockedMessage && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium">
                    All colors are locked! Unlock a color to generate.
                </div>
            )}

            <div className="relative z-10 flex min-h-dvh flex-col gap-4 justify-between pt-5 pb-3">
                <Header onCopyAll={handleCopyAll}
                 onUndo={handleUndo}
          onRedo={handleRedo}
          canUndo={history.length > 0}
          canRedo={future.length > 0}
                 />

                <main
                    aria-label="Color palette"
                    className="flex flex-col lg:flex-row gap-3 lg:items-stretch lg:justify-between color-palette"
                >
                    {colors.map((color, index) => (
                        <div
                            key={color.hex + index}
                            style={{ backgroundColor: color.hex }}
                            className={`flex items-center justify-between rounded-2xl px-4 py-5 ${
                                color.translucent ? "bg-opacity-75" : ""
                            } lg:min-h-[80vh] lg:flex-1 lg:flex-col-reverse lg:items-start lg:justify-start`}
                        >
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    aria-label={`Copy ${color.hex}`}
                                    onClick={() => handleCopyHex(color.hex)}
                                    className="group flex items-center justify-center gap-2 p-2 text-xs font-medium text-neutral-900 transition-colors"
                                >
                                    <span
                                        className={`text-preset-4 font-medium tracking-tight group-hover:underline group-focus:underline ${index < 2 ? "text-neutral-900" : "text-white"}`}
                                    >
                                        {color.hex}
                                    </span>
                                    <span
                                        className={`rounded-full border border-transparent p-1 transition-colors ${index < 2 ? "group-hover:border-neutral-900 group-focus:border-neutral-900" : "group-hover:border-white group-focus:border-white"}`}
                                    >
                                        <Image
                                            src={Copy}
                                            alt=""
                                            width={20}
                                            height={20}
                                            className={`rounded-full ${index < 2 ? "brightness-0" : "brightness-0 invert"}`}
                                        />
                                    </span>
                                </button>
                            </div>

                            <button
                                type="button"
                                aria-label={
                                    color.locked
                                        ? `Unlock ${color.hex}`
                                        : `Lock ${color.hex}`
                                }
                                onClick={() => handleToggleLock(index)}
                                className={`flex items-center justify-center gap-2 rounded-full w-10 h-10 border ${index < 2 ? "border-neutral-900" : "border-white"} sm:w-40 sm:h-auto sm:px-4 sm:py-2 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-200/90 lg:mb-5`}
                            >
                                <Image
                                    src={color.locked ? LockClosed : LockOpen}
                                    alt=""
                                    width={20}
                                    height={20}
                                    className={
                                        index < 2
                                            ? "brightness-0"
                                            : "brightness-0 invert"
                                    }
                                />
                                <span
                                    className={`text-preset-6-bold sr-only sm:not-sr-only ${index < 2 ? "text-neutral-900" : "text-white"}`}
                                >
                                    {color.locked ? "Unlock" : "Lock"}
                                </span>
                            </button>
                        </div>
                    ))}
                </main>

                <footer className="mt-4 px-2 py-3">
                    <div className="hidden md:grid md:grid-cols-10 lg:grid-cols-5 items-center gap-4">
                        <nav
                            aria-label="Palette type"
                            className="col-span-10 flex shrink-0 items-center justify-between gap-1 lg:col-span-2"
                        >
                            {paletteModes.map(({ type: modeType, icon }) => {
                                const label = PALETTE_LABELS[modeType];
                                const active = type === modeType;
                                return (
                                    <label
                                        key={modeType}
                                        className={`flex min-w-19 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[10px] font-medium transition-colors hover:bg-neutral-200/70 ${
                                            active
                                                ? "border border-neutral-500 bg-neutral-200/70"
                                                : "border border-transparent"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="paletteMode"
                                            value={modeType}
                                            checked={active}
                                            onChange={() => handleTypeChange(modeType)}
                                            className="sr-only"
                                        />
                                        <Image
                                            src={icon}
                                            alt=""
                                            aria-hidden="true"
                                            width={24}
                                            height={24}
                                        />
                                        <span className="text-preset-9">
                                            {label}
                                        </span>
                                    </label>
                                );
                            })}
                        </nav>

                        <p className="col-span-3 px-4 text-preset-8 lg:col-start-3 lg:col-span-1">
                            {getDescription()}
                        </p>

                        <button
                            type="button"
                            onClick={handleGenerate}
                            className="col-span-2 col-start-9 flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#292225] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#44373d] lg:col-start-5 lg:col-span-1"
                        >
                            <Image
                                src={Generate}
                                alt=""
                                aria-hidden="true"
                                width={20}
                                height={20}
                                className="brightness-0 invert"
                            />
                            Generate{" "}
                            <span className="hidden lg:block rounded border border-white/60 px-1.5 py-0.5 text-[10px]">
                                Space
                            </span>
                        </button>
                    </div>

                    <div className="flex items-center gap-2 md:hidden">
                        <div className="relative min-w-0 flex-1">
                            <button
                                type="button"
                                aria-expanded={mobileModesOpen}
                                aria-controls="mobile-palette-modes"
                                onClick={() =>
                                    setMobileModesOpen((open) => !open)
                                }
                                className="flex w-full cursor-pointer items-center gap-3 rounded-full bg-neutral-100 px-4 py-2.5 text-left"
                            >
                                <span
                                    aria-hidden="true"
                                    className="text-base leading-none text-[#82718a]"
                                >
                                    ◉
                                </span>
                                <span className="min-w-0 flex-1 leading-tight">
                                    <span className="block text-preset-9">
                                        Palette type
                                    </span>
                                    <span className="block text-preset-8-bold">
                                        {PALETTE_LABELS[type]}
                                    </span>
                                </span>
                                <span
                                    aria-hidden="true"
                                    className={`text-lg leading-none transition-transform ${mobileModesOpen ? "rotate-180" : ""}`}
                                >
                                    ⌃
                                </span>
                            </button>
                            {mobileModesOpen && (
                                <div
                                    id="mobile-palette-modes"
                                    role="radiogroup"
                                    aria-label="Palette type"
                                    className="absolute bottom-full left-0 z-20 mb-2 w-full rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg"
                                >
                                    {paletteModes.map(({ type: modeType }) => (
                                        <label
                                            key={modeType}
                                            className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-neutral-100"
                                        >
                                            <input
                                                type="radio"
                                                name="paletteMode"
                                                value={modeType}
                                                checked={type === modeType}
                                                onChange={() => {
                                                     handleTypeChange(modeType);
                                                    setMobileModesOpen(false);
                                                }}
                                                className="sr-only"
                                            />
                                            {PALETTE_LABELS[modeType]}
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={handleGenerate}
                            className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#292225] px-5 py-3 text-preset-7-bold text-white transition-colors hover:bg-[#44373d]"
                        >
                            <Image
                                src={Generate}
                                alt=""
                                aria-hidden="true"
                                width={20}
                                height={20}
                                className="brightness-0 invert"
                            />
                            Generate
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
}
