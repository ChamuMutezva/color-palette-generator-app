import FiveColumnBackdrop from "@/components/FiveColumnBackdrop";
import Image from "next/image";
import Logo from "/public/assets/images/logo.svg";
import Redo from "/public/assets/images/icon-redo.svg";
import Undo from "/public/assets/images/icon-undo.svg";
import Copy from "/public/assets/images/icon-copy.svg";
import CopyAll from "/public/assets/images/icon-copy-all.svg";

export default function Home() {
    const swatches = [
        { hex: "#EEE8DF", locked: false, translucent: true },
        { hex: "#D8A38C", locked: false, translucent: true },
        { hex: "#B6363F", locked: false, translucent: false },
        { hex: "#87294D", locked: false, translucent: false },
        { hex: "#551B45", locked: false, translucent: false },
    ];
    return (
        <div className="relative mx-auto min-h-dvh w-full overflow-hidden bg-[#faf7f5]">
            <FiveColumnBackdrop />
            {/* 2. Foreground content on top */}
            <div className="relative z-10 flex min-h-dvh flex-col justify-between p-4">
                <div className="space-y-3">
                    <header className="flex items-center justify-between">
                        <Image
                            src={Logo}
                            alt="Paintbox logo"
                            width={218}
                            height={34}
                            loading="eager"
                        />
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                aria-label="Undo"
                                className="rounded-full p-2 transition-colors hover:bg-neutral-200/80"
                            >
                                <Image
                                    src={Undo}
                                    alt=""
                                    width={16}
                                    height={16}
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
                                    width={16}
                                    height={16}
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
                                    width={16}
                                    height={16}
                                />
                            </button>
                        </div>
                    </header>

                    {/* Segmented control: Palette | Preview */}
                    <div className="grid grid-cols-2 rounded-full border border-neutral-300/80 bg-white/60 p-1 backdrop-blur-[1px]">
                        <button
                            type="button"
                            className="rounded-full bg-stone-200/80 py-1.5 text-xs font-medium"
                        >
                            Palette
                        </button>
                        <button
                            type="button"
                            className="rounded-full py-1.5 text-xs font-medium text-neutral-700"
                        >
                            Preview
                        </button>
                    </div>

                    {/* Horizontal swatch cards stacked vertically */}
                    <section
                        aria-label="Color palette"
                        className="flex flex-col gap-3"
                    >
                        {swatches.map((swatch) => (
                            <div
                                key={swatch.hex}
                                style={{ backgroundColor: swatch.hex }}
                                className={`flex h-20 items-center justify-between rounded-2xl px-4 ${
                                    swatch.translucent ? "bg-opacity-75" : ""
                                }`}
                            >
                                <span className="text-lg font-medium tracking-tight text-neutral-900">
                                    {swatch.hex}
                                </span>
                                <div className="flex items-center gap-3">
                                    <button
                                        type="button"
                                        aria-label={`Copy ${swatch.hex}`}
                                    >
                                        Copy
                                    </button>
                                    <button
                                        type="button"
                                        aria-label={`Lock ${swatch.hex}`}
                                    >
                                        Lock
                                    </button>
                                </div>
                            </div>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );
}
