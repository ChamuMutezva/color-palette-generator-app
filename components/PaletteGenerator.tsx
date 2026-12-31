"use client";

import { useState } from "react";
import Image from "next/image";

import FiveColumnBackdrop from "@/components/FiveColumnBackdrop";
import Header from "@/components/header";
import PaletteFooter from "@/components/PaletteFooter";
import { usePalette } from "@/app/hooks/usePalette";

import Copy from "/public/assets/images/icon-copy.svg";
import LockOpen from "/public/assets/images/icon-lock-open.svg";
import LockClosed from "/public/assets/images/icon-lock-closed.svg";

import type { CopyFormat } from "@/components/header";

type Toast = { message: string; type: "success" | "error" };

interface PaletteGeneratorProps {
    initialType?: string;
    initialColors?: string;
}

export default function PaletteGenerator({
    initialType,
    initialColors,
}: Readonly<PaletteGeneratorProps>) {
    const {
        colors,
        type,
        handleGenerate,
        handleTypeChange,
        handleToggleLock,
        handleUndo,
        handleRedo,
        canUndo,
        canRedo,
        showLockedMessage,
    } = usePalette(initialType, initialColors);

    const [toast, setToast] = useState<Toast | null>(null);

    const showToast = (message: string, toastType: "success" | "error") => {
        setToast({ message, type: toastType });
        setTimeout(() => setToast(null), 5000);
    };

    const handleCopyHex = async (hex: string) => {
        try {
            await navigator.clipboard.writeText(hex);
            showToast(`Copied as hex codes - ${hex}`, "success");
        } catch {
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
                    .map((c, i) => `--color-${i + 1}: ${c.hex}`)
                    .join(", ");
                showToast(`Copied as CSS variables - ${names}`, "success");
            } else if (format === "hex") {
                const hexes = colors.map((c) => c.hex);
                await navigator.clipboard.writeText(hexes.join(", "));
                showToast(`Copied as hex codes - ${hexes.join(", ")}`, "success");
            } else {
                await navigator.clipboard.writeText(window.location.href);
                showToast("Copied a link to this palette", "success");
            }
        } catch {
            showToast("Couldn't copy the palette. Try again.", "error");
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
                    <span>{toast.message}</span>
                </div>
            )}

            {showLockedMessage && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium">
                    All colors are locked! Unlock a color to generate.
                </div>
            )}

            <div className="relative z-10 flex min-h-dvh flex-col gap-4 justify-between pt-5 pb-3">
                <Header
                    onCopyAll={handleCopyAll}
                    onUndo={handleUndo}
                    onRedo={handleRedo}
                    canUndo={canUndo}
                    canRedo={canRedo}
                />

                <main
                    aria-label="Color palette"
                    className="flex flex-col lg:flex-row gap-3 lg:items-stretch lg:justify-between color-palette"
                >
                    {colors.map((color, index) => (
                        <div
                            key={color.hex + index}
                            style={{ backgroundColor: color.hex }}
                            className={`flex items-center justify-between rounded-2xl px-4 py-5 lg:min-h-[80vh] lg:flex-1 lg:flex-col-reverse lg:items-start lg:justify-start`}
                        >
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
                                    className={`rounded-full border border-transparent p-1 transition-colors ${index < 2 ? "group-hover:border-neutral-900" : "group-hover:border-white"}`}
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

                            <button
                                type="button"
                                aria-label={
                                    color.locked
                                        ? `Unlock ${color.hex}`
                                        : `Lock ${color.hex}`
                                }
                                onClick={() => handleToggleLock(index)}
                                className={`flex items-center justify-center gap-2 rounded-full w-10 h-10 border ${index < 2 ? "border-neutral-900" : "border-white"} sm:w-40 sm:h-auto sm:px-4 sm:py-2 text-xs font-medium transition-colors hover:bg-neutral-200/90 lg:mb-5`}
                            >
                                <Image
                                    src={color.locked ? LockClosed : LockOpen}
                                    alt=""
                                    width={20}
                                    height={20}
                                    className={index < 2 ? "brightness-0" : "brightness-0 invert"}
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

                <PaletteFooter
                    type={type}
                    onTypeChange={handleTypeChange}
                    onGenerate={handleGenerate}
                />
            </div>
        </div>
    );
}