"use client";

import { useState } from "react";

import FiveColumnBackdrop from "@/components/FiveColumnBackdrop";
import Header from "@/components/header";
import PaletteFooter from "@/components/PaletteFooter";
import { usePalette } from "@/app/hooks/usePalette";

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
        canUndo,
        canRedo,
        showLockedMessage,
    } = usePalette(initialType, initialColors);

    const [toast, setToast] = useState<Toast | null>(null);

    const showToast = (message: string, t: "success" | "error") => {
        setToast({ message, type: t });
        setTimeout(() => setToast(null), 5000);
    };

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
                await navigator.clipboard.writeText(colors.map((c) => c.hex).join(", "));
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
                        toast.type === "success" ? "bg-green-600 text-white" : "bg-red-600 text-white"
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

                <main className="flex flex-1 flex-col gap-4 px-4 py-6">
                    {/* Horizontal preview strip */}
                    <div className="flex h-32 overflow-hidden rounded-2xl shadow-sm lg:h-48">
                        {colors.map((c, i) => (
                            <div
                                key={`${c.hex}-${i}`}
                                className="flex-1"
                                style={{ backgroundColor: c.hex }}
                            />
                        ))}
                    </div>

                    {/* Per-color cards with copy */}
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                        {colors.map((c, i) => (
                            <button
                                key={`${c.hex}-${i}`}
                                type="button"
                                onClick={() => handleCopyHex(c.hex)}
                                className="flex flex-col items-start gap-1 rounded-xl border border-neutral-200 bg-white p-3 text-left transition-colors hover:bg-neutral-50"
                            >
                                <div
                                    className="h-12 w-full rounded-lg"
                                    style={{ backgroundColor: c.hex }}
                                />
                                <span className="text-xs font-medium text-neutral-900">
                                    {c.hex}
                                </span>
                            </button>
                        ))}
                    </div>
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