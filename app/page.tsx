"use client";

import FiveColumnBackdrop from "@/components/FiveColumnBackdrop";
import Image from "next/image";
import { useState } from "react";
import Logo from "/public/assets/images/logo.svg";
import Redo from "/public/assets/images/icon-redo.svg";
import Undo from "/public/assets/images/icon-undo.svg";
import Copy from "/public/assets/images/icon-copy.svg";
import CopyAll from "/public/assets/images/icon-copy-all.svg";
import Palette from "/public/assets/images/icon-palette.svg";
import Preview from "/public/assets/images/icon-preview.svg";
import LockOpen from "/public/assets/images/icon-lock-open.svg";
import LockClosed from "/public/assets/images/icon-lock-closed.svg";
import RandomMode from "/public/assets/images/icon-mode-random.svg";
import MonochromeMode from "/public/assets/images/icon-mode-monochrome.svg";
import AnalogousMode from "/public/assets/images/icon-mode-analogous.svg";
import ComplementaryMode from "/public/assets/images/icon-mode-complementary.svg";
import TriadicMode from "/public/assets/images/icon-mode-triadic.svg";
import Generate from "/public/assets/images/icon-generate.svg";
export default function Home() {
    const [selectedMode, setSelectedMode] = useState("Analogous");
    const [mobileModesOpen, setMobileModesOpen] = useState(false);
    const swatches = [
        { hex: "#EEE8DF", locked: false, translucent: true },
        { hex: "#D8A38C", locked: false, translucent: true },
        { hex: "#B6363F", locked: false, translucent: false },
        { hex: "#87294D", locked: false, translucent: false },
        { hex: "#551B45", locked: false, translucent: false },
    ];
    const paletteModes = [
        { name: "Random", icon: RandomMode },
        { name: "Monochrome", icon: MonochromeMode },
        { name: "Analogous", icon: AnalogousMode },
        { name: "Complementary", icon: ComplementaryMode },
        { name: "Triadic", icon: TriadicMode },
    ];
    return (
        <div className="relative mx-auto min-h-dvh w-full overflow-hidden bg-[#faf7f5]">
            <FiveColumnBackdrop />
            {/* 2. Foreground content on top */}
            <div className="relative z-10 flex min-h-dvh flex-col gap-4 justify-between pt-5 pb-3">
                
                    <header className="grid grid-cols-2 gap-4 md:grid-cols-3 items-center justify-between">
                        <div className="w-31 overflow-hidden sm:w-54.5 md:overflow-visible">
                            <Image
                                src={Logo}
                                alt="Paintbox logo"
                                width={218}
                                height={34}
                                loading="eager"
                                className="h-8.5 w-54.5 max-w-none"
                            />
                        </div>
                        <div className="flex items-center justify-end gap-3 md:col-start-3 md:row-start-1">
                            <button
                                type="button"
                                aria-label="Undo"
                                className="rounded-full p-2 transition-colors hover:bg-neutral-200/80"
                            >
                                <Image
                                    src={Undo}
                                    alt=""
                                    width={20}
                                    height={20}
                                />
                            </button>
                            <button
                                type="button"
                                aria-label="Redo"
                                className="rounded-full p-2 transition-colors hover:bg-neutral-200/80"
                            >
                                <Image
                                    src={Redo}
                                    alt=""
                                    width={20}
                                    height={20}
                                />
                            </button>
                            <button
                                type="button"
                                aria-label="Copy All"
                                className="rounded-full p-2 transition-colors hover:bg-neutral-200/80"
                            >
                                <Image
                                    src={CopyAll}
                                    alt=""
                                    width={20}
                                    height={20}
                                />
                            </button>
                        </div>

                        {/* Segmented control: Palette | Preview */}
                        <div className="grid col-span-2 md:col-span-1 grid-cols-2 gap-4 p-1 backdrop-blur-[1px] md:col-start-2 md:row-start-1">
                            <button
                                type="button"
                                className="rounded-full border-2 py-2 text-xs font-medium flex items-center justify-center gap-1 text-neutral-900"
                            >
                                <span className="text-preset-8-bold">
                                    Palette
                                </span>
                                <Image
                                    src={Palette}
                                    alt=""
                                    width={20}
                                    height={20}
                                />
                            </button>
                            <button
                                type="button"
                                className="rounded-full py-3 text-xs font-medium text-neutral-700 flex items-center justify-center gap-1 transition-colors hover:bg-neutral-200/80"
                            >
                                <span className="text-preset-8-bold">
                                    Preview
                                </span>
                                <Image
                                    src={Preview}
                                    alt=""
                                    width={20}
                                    height={20}
                                />
                            </button>
                        </div>
                    </header>

                    {/* Horizontal swatch cards stacked vertically */}
                    <main
                        aria-label="Color palette"
                        className="flex flex-col lg:flex-row gap-3 lg:items-stretch lg:justify-between color-palette"
                    >
                        {swatches.map((swatch, index) => (
                            <div
                                key={swatch.hex}
                                style={{ backgroundColor: swatch.hex }}
                                className={`flex items-center justify-between rounded-2xl px-4 py-5 ${
                                    swatch.translucent ? "bg-opacity-75" : ""
                                } lg:min-h-[80vh] lg:flex-1 lg:flex-col-reverse lg:items-start lg:justify-start`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center justify-center gap-2">
                                        <span
                                            className={`text-preset-4 font-medium tracking-tight ${index < 2 ? "text-neutral-900" : "text-white"}`}
                                        >
                                            {swatch.hex}
                                        </span>
                                        <button
                                            type="button"
                                            aria-label={`Copy ${swatch.hex}`}
                                            className="p-2 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-200/90"
                                        >
                                            <Image
                                                src={Copy}
                                                alt=""
                                                width={20}
                                                height={20}
                                                className={
                                                    index < 2
                                                        ? "brightness-0"
                                                        : "brightness-0 invert"
                                                }
                                            />
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    aria-label={`Lock ${swatch.hex}`}
                                    className={`flex items-center justify-center gap-2 rounded-full w-10 h-10 border ${index < 2 ? "border-neutral-900" : "border-white"} sm:w-40 sm:h-auto sm:px-4 sm:py-2 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-200/90 lg:mb-5`}
                                >
                                    <Image
                                        src={
                                            swatch.locked
                                                ? LockClosed
                                                : LockOpen
                                        }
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
                                {paletteModes.map(({ name, icon }) => (
                                    <label
                                        key={name}
                                        className={`flex min-w-19 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[10px] font-medium transition-colors hover:bg-neutral-200/70 ${
                                            selectedMode === name
                                                ? "border border-neutral-500 bg-neutral-200/70"
                                                : "border border-transparent"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="paletteMode"
                                            value={name}
                                            checked={selectedMode === name}
                                            onChange={() =>
                                                setSelectedMode(name)
                                            }
                                            className="sr-only"
                                        />
                                        <Image
                                            src={icon}
                                            alt=""
                                            aria-hidden="true"
                                            width={24}
                                            height={24}
                                        />
                                        <span className="text-preset-9">{name}</span>
                                    </label>
                                ))}
                            </nav>

                            <p className="col-span-3 px-4 text-preset-8 lg:col-start-3 lg:col-span-1">
                                Calm colours that sit side by side
                            </p>
                            <button
                                type="button"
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
                                            {selectedMode}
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
                                        {paletteModes.map(({ name }) => (
                                            <label
                                                key={name}
                                                className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs hover:bg-neutral-100 ${selectedMode === name ? "font-semibold" : ""}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="paletteMode"
                                                    value={name}
                                                    checked={
                                                        selectedMode === name
                                                    }
                                                    onChange={() => {
                                                        setSelectedMode(name);
                                                        setMobileModesOpen(
                                                            false,
                                                        );
                                                    }}
                                                    className="sr-only"
                                                />
                                                {name}
                                            </label>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <button
                                type="button"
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
