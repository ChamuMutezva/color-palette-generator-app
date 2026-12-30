"use client";

import FiveColumnBackdrop from "@/components/FiveColumnBackdrop";
import Image from "next/image";
import { startTransition, useEffect, useState } from "react";
import Copy from "/public/assets/images/icon-copy.svg";
import LockOpen from "/public/assets/images/icon-lock-open.svg";
import LockClosed from "/public/assets/images/icon-lock-closed.svg";
import RandomMode from "/public/assets/images/icon-mode-random.svg";
import MonochromeMode from "/public/assets/images/icon-mode-monochrome.svg";
import AnalogousMode from "/public/assets/images/icon-mode-analogous.svg";
import ComplementaryMode from "/public/assets/images/icon-mode-complementary.svg";
import TriadicMode from "/public/assets/images/icon-mode-triadic.svg";
import Generate from "/public/assets/images/icon-generate.svg";
import Header from "@/components/header";
import type { StaticImageData } from "next/image";
import { GeneratedColor } from "./lib/color";
import {
    generatePalette,
    PALETTE_LABELS,
    type PaletteType,
} from "./lib/palette";

export default function Home() {
    const [colors, setColors] = useState<GeneratedColor[]>([]);
    const [type, setType] = useState<PaletteType>("analogous");   
    const [mobileModesOpen, setMobileModesOpen] = useState(false);
  
    const paletteModes: { type: PaletteType; icon: StaticImageData }[] = [
        { type: "random", icon: RandomMode },
        { type: "monochrome", icon: MonochromeMode },
        { type: "analogous", icon: AnalogousMode },
        { type: "complementary", icon: ComplementaryMode },
        { type: "triadic", icon: TriadicMode },
    ];

    const handleGenerate = () => {
        setColors(generatePalette(type));
    };

    // Generate the initial palette after mount.
    useEffect(() => {
        startTransition(() => {
            setColors(generatePalette(type));
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.code === "Space") {
                e.preventDefault();
                handleGenerate();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [type]);

    return (
        <div className="relative mx-auto min-h-dvh w-full overflow-hidden bg-[#faf7f5]">
            <FiveColumnBackdrop />
            {/* 2. Foreground content on top */}
            <div className="relative z-10 flex min-h-dvh flex-col gap-4 justify-between pt-5 pb-3">
                <Header />
                {/* Horizontal swatch cards stacked vertically */}
                <main
                    aria-label="Color palette"
                    className="flex flex-col lg:flex-row gap-3 lg:items-stretch lg:justify-between color-palette"
                >
                    {colors.map((color, index) => (
                        <div
                            key={color.hex}
                            style={{ backgroundColor: color.hex }}
                            className={`flex items-center justify-between rounded-2xl px-4 py-5 ${
                                color.translucent ? "bg-opacity-75" : ""
                            } lg:min-h-[80vh] lg:flex-1 lg:flex-col-reverse lg:items-start lg:justify-start`}
                        >
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    aria-label={`Copy ${color.hex}`}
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
                                aria-label={`Lock ${color.hex}`}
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
                                    Lock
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
                                            onChange={() => setType(modeType)}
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
                            Calm colours that sit side by side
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
                                            className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-neutral-100 `}
                                        >
                                            <input
                                                type="radio"
                                                name="paletteMode"
                                                value={modeType}
                                                checked={type === modeType}
                                                onChange={() => {
                                                    setType(modeType);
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
