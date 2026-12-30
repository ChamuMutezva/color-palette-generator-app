import Image from "next/image";
import Link from "next/link";
import Logo from "/public/assets/images/logo.svg";
import Undo from "/public/assets/images/icon-undo.svg";
import Redo from "/public/assets/images/icon-redo.svg";
import CopyAll from "/public/assets/images/icon-copy-all.svg";
import Palette from "/public/assets/images/icon-palette.svg";
import Preview from "/public/assets/images/icon-preview.svg";

function Header() {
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
            </div>
            <div className="flex items-center justify-end gap-3 md:col-start-3 md:row-start-1">
                <button
                    type="button"
                    aria-label="Undo"
                    className="rounded-full p-2 transition-colors hover:bg-neutral-200/80"
                >
                    <Image src={Undo} alt="" width={20} height={20} />
                </button>
                <button
                    type="button"
                    aria-label="Redo"
                    className="rounded-full p-2 transition-colors hover:bg-neutral-200/80"
                >
                    <Image src={Redo} alt="" width={20} height={20} />
                </button>
                <button
                    type="button"
                    aria-label="Copy All"
                    className="rounded-full p-2 transition-colors hover:bg-neutral-200/80"
                >
                    <Image src={CopyAll} alt="" width={20} height={20} />
                </button>
            </div>

            {/* Segmented control: Palette | Preview */}
            <div className="grid col-span-2 md:col-span-1 grid-cols-2 gap-4 p-1 backdrop-blur-[1px] md:col-start-2 md:row-start-1">
                <Link
                    href="/"
                    className="rounded-full border-2 py-2 text-xs font-medium flex items-center justify-center gap-1 text-neutral-900"
                >
                    <span className="text-preset-8-bold">Palette</span>
                    <Image src={Palette} alt="" width={20} height={20} />
                </Link>
                <Link
                    href="/preview"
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
