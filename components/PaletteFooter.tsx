"use client";

import { useState } from "react";
import Image from "next/image";
import type { StaticImageData } from "next/image";

import RandomMode from "/public/assets/images/icon-mode-random.svg";
import MonochromeMode from "/public/assets/images/icon-mode-monochrome.svg";
import AnalogousMode from "/public/assets/images/icon-mode-analogous.svg";
import ComplementaryMode from "/public/assets/images/icon-mode-complementary.svg";
import TriadicMode from "/public/assets/images/icon-mode-triadic.svg";
import Generate from "/public/assets/images/icon-generate.svg";

import { PALETTE_LABELS, type PaletteType } from "@/app/lib/palette";

const paletteModes: { type: PaletteType; icon: StaticImageData }[] = [
    { type: "random", icon: RandomMode },
    { type: "monochrome", icon: MonochromeMode },
    { type: "analogous", icon: AnalogousMode },
    { type: "complementary", icon: ComplementaryMode },
    { type: "triadic", icon: TriadicMode },
];

function getDescription(type: PaletteType): string {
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
}

interface PaletteFooterProps {
    type: PaletteType;
    onTypeChange: (type: PaletteType) => void;
    onGenerate: () => void;
}

export default function PaletteFooter({
    type,
    onTypeChange,
    onGenerate,
}: Readonly<PaletteFooterProps>) {
    const [mobileModesOpen, setMobileModesOpen] = useState(false);

    return (
        <footer className="mt-4 px-2 py-3">
            {/* ── Desktop footer ── */}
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
                                    onChange={() => onTypeChange(modeType)}
                                    className="sr-only"
                                />
                                <Image
                                    src={icon}
                                    alt=""
                                    aria-hidden="true"
                                    width={24}
                                    height={24}
                                />
                                <span className="text-preset-9">{label}</span>
                            </label>
                        );
                    })}
                </nav>

                <p className="col-span-3 px-4 text-preset-8 lg:col-start-3 lg:col-span-1">
                    {getDescription(type)}
                </p>

                <button
                    type="button"
                    onClick={onGenerate}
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

            {/* ── Mobile footer ── */}
            <div className="flex items-center gap-2 md:hidden">
                <div className="relative min-w-0 flex-1">
                    <button
                        type="button"
                        aria-expanded={mobileModesOpen}
                        aria-controls="mobile-palette-modes"
                        onClick={() => setMobileModesOpen((o) => !o)}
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
                                            onTypeChange(modeType);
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
                    onClick={onGenerate}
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
    );
}