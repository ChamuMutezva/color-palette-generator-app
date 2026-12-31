"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "/public/assets/images/logo.svg";
import Undo from "/public/assets/images/icon-undo.svg";
import Redo from "/public/assets/images/icon-redo.svg";
import CopyAll from "/public/assets/images/icon-copy-all.svg";
import Palette from "/public/assets/images/icon-palette.svg";
import Preview from "/public/assets/images/icon-preview.svg";

export type CopyFormat = "css" | "hex" | "link";

interface HeaderProps {
    onCopyAll?: (format: CopyFormat) => void;
    onUndo?: () => void;
    onRedo?: () => void;
    canUndo?: boolean;
    canRedo?: boolean;
}

function Header({
    onCopyAll,
    onUndo,
    onRedo,
    canUndo = false,
    canRedo = false,
}: Readonly<HeaderProps>) {
    const [copyMenuOpen, setCopyMenuOpen] = useState(false);
    const copyMenuRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    // Preserve query string (?type=…&colors=…) when navigating between pages.
    const handleLinkClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        path: string,
    ) => {
        const search = window.location.search;
        const current = window.location.pathname + search;
        const target = path + search;

        if (current === target) {
            e.preventDefault(); // no-op navigation
            return;
        }
        if (search) {
            e.preventDefault();
            router.push(target);
        }
        // If there are no search params, let the default <Link> behavior run.
    };

    useEffect(() => {
        if (!copyMenuOpen) return;
        const handleClickOutside = (e: MouseEvent) => {
            if (
                copyMenuRef.current &&
                !copyMenuRef.current.contains(e.target as Node)
            ) {
                setCopyMenuOpen(false);
            }
        };
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") setCopyMenuOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [copyMenuOpen]);

    return (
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
                <span className="sr-only">Paintbox</span>
            </div>
            <div className="flex items-center justify-end gap-3 md:col-start-3 md:row-start-1">
                <button
                    type="button"
                    aria-label="Undo"
                    onClick={onUndo}
                    disabled={!canUndo}
                    className="rounded-full p-2 transition-colors hover:bg-neutral-200/80 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                >
                    <Image src={Undo} alt="" width={20} height={20} />
                </button>
                <button
                    type="button"
                    aria-label="Redo"
                    onClick={onRedo}
                    disabled={!canRedo}
                    className="rounded-full p-2 transition-colors hover:bg-neutral-200/80 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                >
                    <Image src={Redo} alt="" width={20} height={20} />
                </button>
                <div className="relative" ref={copyMenuRef}>
                    <button
                        type="button"
                        aria-label="Copy palette"
                        aria-haspopup="menu"
                        aria-expanded={copyMenuOpen}
                        onClick={() => setCopyMenuOpen((o) => !o)}
                        className="rounded-full p-2 transition-colors hover:bg-neutral-200/80"
                    >
                        <Image src={CopyAll} alt="" width={20} height={20} />
                    </button>
                    {copyMenuOpen && (
                        <div
                            role="menu"
                            aria-label="Copy options"
                            className="absolute right-0 top-full z-50 mt-1 min-w-56 rounded-xl border border-neutral-200 bg-white p-1 shadow-lg"
                        >
                            <button
                                role="menuitem"
                                type="button"
                                onClick={() => {
                                    onCopyAll?.("css");
                                    setCopyMenuOpen(false);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-neutral-900 hover:bg-neutral-100"
                            >
                                Copy as CSS variables
                            </button>
                            <button
                                role="menuitem"
                                type="button"
                                onClick={() => {
                                    onCopyAll?.("hex");
                                    setCopyMenuOpen(false);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-neutral-900 hover:bg-neutral-100"
                            >
                                Copy as hex codes
                            </button>
                            <button
                                role="menuitem"
                                type="button"
                                onClick={() => {
                                    onCopyAll?.("link");
                                    setCopyMenuOpen(false);
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-neutral-900 hover:bg-neutral-100"
                            >
                                Copy link to palette
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Segmented control: Palette | Preview */}
            <div className="grid col-span-2 md:col-span-1 grid-cols-2 gap-4 p-1 backdrop-blur-[1px] md:col-start-2 md:row-start-1">
                <Link
                    href="/"
                    onClick={(e) => handleLinkClick(e, "/")}
                    className="rounded-full border-2 py-2 text-xs font-medium flex items-center justify-center gap-1 text-neutral-900"
                >
                    <span className="text-preset-8-bold">Palette</span>
                    <Image src={Palette} alt="" width={20} height={20} />
                </Link>
                <Link
                    href="/preview"
                    onClick={(e) => handleLinkClick(e, "/preview")}
                    className="rounded-full py-3 text-xs font-medium text-neutral-700 flex items-center justify-center gap-1 transition-colors hover:bg-neutral-200/80"
                >
                    <span className="text-preset-8-bold">Preview</span>
                    <Image src={Preview} alt="" width={20} height={20} />
                </Link>
            </div>
        </header>
    );
}

export default Header;
