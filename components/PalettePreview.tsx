"use client";

import { useState } from "react";
import Image from "next/image";

import FiveColumnBackdrop from "@/components/FiveColumnBackdrop";
import Header from "@/components/header";
import PaletteFooter from "@/components/PaletteFooter";
import { usePalette } from "@/app/hooks/usePalette";
import LockOpen from "/public/assets/images/icon-lock-open.svg";
import LockClosed from "/public/assets/images/icon-lock-closed.svg";
import FellsideLanding from "./PalettePreviewMain";

type Toast = { message: string; type: "success" | "error" };

interface PalettePreviewProps {
    initialType?: string;
    initialColors?: string;
}

export default function PalettePreview({
    initialType,
    initialColors,
}: Readonly<PalettePreviewProps>) {
    const {
        colors,
        type,
        handleGenerate,
        handleTypeChange,
        handleUndo,
        handleRedo,
        handleToggleLock,
        canUndo,
        canRedo,
        showLockedMessage,
    } = usePalette(initialType, initialColors);

    const [toast, setToast] = useState<Toast | null>(null);

    const showToast = (message: string, t: "success" | "error") => {
        setToast({ message, type: t });
        setTimeout(() => setToast(null), 5000);
    };
    const guide = ["Page", "Cards", "Buttons", "Footer", "Text"];

    const handleCopyHex = async (hex: string) => {
        try {
            await navigator.clipboard.writeText(hex);
            showToast(`Copied - ${hex}`, "success");
        } catch {
            showToast("Couldn't copy. Try again.", "error");
        }
    };

    const handleCopyAll = async (format: "css" | "hex" | "link") => {
        try {
            if (format === "css") {
                const css = `:root {\n${colors.map((c, i) => `  --color-${i + 1}: ${c.hex};`).join("\n")}\n}`;
                await navigator.clipboard.writeText(css);
                showToast("Copied as CSS variables", "success");
            } else if (format === "hex") {
                await navigator.clipboard.writeText(
                    colors.map((c) => c.hex).join(", "),
                );
                showToast("Copied as hex codes", "success");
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
                    className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-[90vw] md:max-w-md px-6 py-3 rounded-2xl shadow-lg text-sm font-medium flex items-center gap-2 text-center ${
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

            <div className="relative z-10 opacity-90 flex min-h-dvh flex-col gap-4 justify-between pt-5 pb-3">
                <Header
                    onCopyAll={handleCopyAll}
                    onUndo={handleUndo}
                    onRedo={handleRedo}
                    canUndo={canUndo}
                    canRedo={canRedo}
                />

                <main className="flex flex-1 flex-col gap-4 py-6">
                    {/* Horizontal preview strip */}
                    <div className="flex flex-row justify-between gap-2">
                        {colors.map((color, index) => (
                            <div
                                key={`${color.hex}-${index}`}
                                className="flex-1 flex flex-col gap-2 justify-center"
                            >
                                <div
                                    className="flex flex-col lg:flex-row lg:justify-around items-center justify-center rounded-2xl min-h-14 md:min-h-16"
                                    style={{ backgroundColor: color.hex }}
                                >
                                    {/* Hex inside swatch (Desktop only) */}
                                    <span
                                        className={`hidden lg:inline text-preset-6-bold uppercase ${
                                            index < 2
                                                ? "text-neutral-900"
                                                : "text-white"
                                        }`}
                                    >
                                        {color.hex}
                                    </span>
                                    <button
                                        type="button"
                                        aria-label={
                                            color.locked
                                                ? `Unlock ${color.hex}`
                                                : `Lock ${color.hex}`
                                        }
                                        onClick={() => handleToggleLock(index)}
                                        className={`flex items-center justify-center p-2 rounded-full  md:border ${index < 2 ? "border-neutral-900" : "border-white"}  transition-colors hover:bg-neutral-200/90`}
                                    >
                                        <Image
                                            src={
                                                color.locked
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
                                            className={`text-preset-6-bold sr-only ${index < 2 ? "text-neutral-900" : "text-white"}`}
                                        >
                                            {color.locked ? "Unlock" : "Lock"}
                                        </span>
                                    </button>
                                </div>
                                <p className="text-preset-9 text-center lg:hidden">
                                    {guide[index]}{" "}
                                    <span className="sr-only md:not-sr-only uppercase">
                                        {color.hex}
                                    </span>
                                </p>
                            </div>
                        ))}
                    </div>

                    <FellsideLanding
                        page={colors[0].hex}
                        cards={colors[1].hex}
                        buttons={colors[2].hex}
                        footer={colors[3].hex}
                        text={colors[4].hex}
                    />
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
