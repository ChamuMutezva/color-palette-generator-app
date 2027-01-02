import Image from "next/image";
import LogoFellside from "/public/assets/images/logo-fellside.svg";
import Moon from "/public/assets/images/icon-moon.svg";

function hexToRgba(hex: string, alpha: number) {
    const clean = hex.replace("#", "");
    const full =
        clean.length === 3
            ? clean
                  .split("")
                  .map((c) => c + c)
                  .join("")
            : clean;
    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
const walks = [
    {
        title: "Brackenfield Edge",
        meta: "12.2 km · 4 hours · circular",
        tag: "Hilly",
        illustration: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 390 195"
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
            >
                <path
                    d="M389.33 0H0v194.665h389.33z"
                    style={{ fill: "var(--lightest, #EEE8DF)" }}
                />
                <path
                    d="M87.6 87.6c13.438 0 24.332-10.895 24.332-24.334s-10.894-24.333-24.333-24.333-24.333 10.894-24.333 24.333S74.16 87.6 87.6 87.6"
                    style={{ fill: "var(--light, #D8A38C)" }}
                />
                <path
                    d="m0 145.999 85.166-60.833 48.666 31.633 85.166-75.433 97.333 80.3 72.999-36.5v109.499H0z"
                    style={{ fill: "var(--mid, #B6363F)" }}
                />
                <path
                    d="M0 165.465c97.333-29.199 206.832-24.333 291.997-4.866s73 9.733 97.333 4.866v29.2H0z"
                    style={{ fill: "var(--dark, #87294D)" }}
                />
                <path
                    d="M0 194.665v-12.167c121.666-12.166 243.331-9.733 389.33 2.434v9.733z"
                    style={{ fill: "var(--darkest, #551B45)" }}
                />
            </svg>
        ),
    },
    {
        title: "Mirsfoot Water",
        meta: "6.8 km · 2 hours · circular",
        tag: "Easy",
        illustration: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 390 195"
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
            >
                <path
                    d="M389.33 0H0v194.665h389.33z"
                    style={{ fill: "var(--lightest, #EEE8DF)" }}
                />
                <path
                    d="M0 75.433C72.999 48.666 145.999 43.8 218.998 65.7s121.666-17.033 170.332-4.866v72.999H0z"
                    style={{ fill: "var(--mid, #B6363F)" }}
                />
                <path
                    d="M0 126.532h389.33v43.8H0z"
                    style={{ fill: "var(--light, #D8A38C)" }}
                />
                <path
                    strokeLinecap="round"
                    strokeWidth="3.65"
                    d="M48.666 141.132h72.999m60.833 9.733h97.333m24.333-14.599h48.666"
                    style={{ stroke: "var(--lightest, #EEE8DF)" }}
                />
                <path
                    d="M0 163.032c85.166-7.3 182.498-2.433 255.498 7.3 72.999 9.733 97.332 7.3 133.832 2.433v21.9H0z"
                    style={{ fill: "var(--dark, #87294D)" }}
                />
                <path
                    d="M0 194.665v-9.733c109.499-7.3 267.664-4.867 389.33 4.866v4.867z"
                    style={{ fill: "var(--darkest, #551B45)" }}
                />
            </svg>
        ),
    },
    {
        title: "Hazef Clough",
        meta: "9.5 km · 3 hours · there and back",
        tag: "Shady in summer",
        illustration: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 390 195"
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
            >
                <path
                    d="M389.33 0H0v194.665h389.33z"
                    style={{ fill: "var(--lightest, #EEE8DF)" }}
                />
                <path
                    d="M0 133.832c109.499-24.333 243.331-21.9 389.33-7.3v68.133H0z"
                    style={{ fill: "var(--light, #D8A38C)" }}
                />
                <path
                    d="m36.5 158.165 38.933-97.332 38.933 97.332zm97.332 7.3 31.634-80.299 31.633 80.299zm145.999-4.866 38.933-104.633L357.697 160.6z"
                    style={{ fill: "var(--mid, #B6363F)" }}
                />
                <path
                    d="m85.166 177.632 41.366-99.766 41.367 99.766zm133.832 2.433 36.5-87.599 36.5 87.599zm109.499 2.434 34.067-80.3 31.633 80.3z"
                    style={{ fill: "var(--dark, #87294D)" }}
                />
                <path
                    d="M0 194.665v-17.033c133.832-12.167 267.664-9.734 389.33 2.433v14.6z"
                    style={{ fill: "var(--darkest, #551B45)" }}
                />
            </svg>
        ),
    },
];

export default function FellsideLanding({
    page,
    cards,
    buttons,
    footer,
    text,
}: Readonly<{
    page: string;
    cards: string;
    buttons: string;
    footer: string;
    text: string;
}>) {
    return (
        <div
            style={
                {
                    "--page": page,
                    "--cards": cards,
                    "--buttons": buttons,
                    "--footer": footer,
                    "--text": text,
                    backgroundColor: hexToRgba(page, 0.1),
                    // Map the illustration SVG variable names to the palette
                    "--lightest": "var(--page)",
                    "--light": "var(--cards)",
                    "--mid": "var(--buttons)",
                    "--dark": "var(--footer)",
                    "--darkest": "var(--text)",
                } as React.CSSProperties
            }
            className="min-h-screen bg-(--page) text-(--text) antialiased"
        >
            <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 md:py-8">
                {/* Header */}
                <header className="flex items-center justify-between">
                    <a href="#" className="flex items-center gap-2">
                        <Image
                            src={LogoFellside}
                            alt="Fellside logo"
                            width={24}
                            height={24}
                        />
                        <span className="text-preset-6-tight tracking-tight">
                            Fellside
                        </span>
                    </a>

                    {/* Desktop / Tablet Nav */}
                    <nav className="hidden items-center gap-6 text-xs font-semibold md:flex">
                        <a href="#routes" className="hover:opacity-75">
                            Routes
                        </a>
                        <a href="#maps" className="hover:opacity-75">
                            Maps
                        </a>
                        <a href="#journal" className="hover:opacity-75">
                            Journal
                        </a>
                        <button
                            type="button"
                            className="rounded-full border-2 border-(--text) px-4 py-2 text-xs font-semibold transition hover:bg-(--text) hover:text-(--page)"
                        >
                            Get the app
                        </button>
                    </nav>

                    {/* Mobile CTA only */}
                    <button
                        type="button"
                        className="rounded-full border-2 border-(--text) px-3.5 py-2 text-preset-8-bold md:hidden"
                    >
                        Get the app
                    </button>
                </header>

                {/* Hero Section */}
                <main>
                    <section className="mt-6 flex flex-col-reverse gap-6 md:mt-12 md:grid md:grid-cols-12 md:items-center md:gap-8">
                        {/* Hero Copy */}
                        <div className="md:col-span-5">
                            <h1 className="text-preset-1 leading-tight tracking-tight sm:text-3xl md:text-4xl">
                                Find a walk worth the whole weekend
                            </h1>
                            <p className="mt-3 text-preset-7 leading-relaxed opacity-80 sm:text-base">
                                Fellside plans routes that fit your legs, the
                                weather and the time you&apos;ve got, with a
                                café or a pub along the way.
                            </p>
                            <div className="mt-5 flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    className="rounded-full bg-(--buttons) px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90 sm:text-sm"
                                >
                                    Plan a walk
                                </button>
                                <button
                                    type="button"
                                    className="rounded-full border border-(--text) bg-transparent px-5 py-2.5 text-xs font-bold text-(--text) transition hover:bg-(--text)/5 sm:text-sm"
                                >
                                    See the routes
                                </button>
                            </div>
                        </div>

                        {/* Hero Illustration */}
                        <div className="relative h-44 w-full overflow-hidden rounded-2xl bg-(--cards) sm:h-56 md:col-span-7 md:h-64">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 411 206"
                                className="h-full w-full"
                                preserveAspectRatio="xMidYMid slice"
                                aria-hidden="true"
                            >
                                {/* Base sky */}
                                <path
                                    d="M411-68.5H0v274h411z"
                                    style={{ fill: "var(--light, #D8A38C)" }}
                                />
                                {/* Moon */}
                                <path
                                    d="M256.875 90.763c14.187 0 25.687-11.501 25.687-25.688s-11.5-25.687-25.687-25.687-25.687 11.5-25.687 25.687 11.5 25.688 25.687 25.688"
                                    style={{ fill: "var(--lightest, #EEE8DF)" }}
                                />
                                {/* Back hills */}
                                <path
                                    d="M0 107.888c59.938-47.95 119.875-54.8 188.375-25.688 68.5 29.113 137-41.1 222.625-11.987V205.5H0z"
                                    style={{ fill: "var(--mid, #B6363F)" }}
                                />
                                {/* Mid hill */}
                                <path
                                    d="M0 145.562c77.063-37.675 162.688-34.25 231.188-8.562 68.5 25.687 128.437-22.263 179.812-10.275V205.5H0z"
                                    style={{ fill: "var(--dark, #87294D)" }}
                                />
                                {/* Dotted trail */}
                                <path
                                    strokeDasharray="0.65 7.78"
                                    strokeLinecap="round"
                                    strokeWidth="2.592"
                                    d="M61.65 191.8c30.262-18.493 81.981-35.336 158.397-53.769"
                                    style={{
                                        stroke: "var(--lightest, #EEE8DF)",
                                    }}
                                />
                                {/* Foreground dark ridge */}
                                <path
                                    d="M0 205.5v-29.112c102.75-25.688 222.625-20.55 308.25 3.425s77.062 10.275 102.75 5.137v20.55z"
                                    style={{ fill: "var(--darkest, #551B45)" }}
                                />
                            </svg>
                        </div>
                    </section>

                    {/* Walks Section */}
                    <section className="mt-10 md:mt-14">
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                            <h2 className="text-lg font-extrabold tracking-tight sm:text-xl md:text-2xl">
                                Walks near you this weekend
                            </h2>
                            <a
                                href="#all-walks"
                                className="text-xs font-semibold underline decoration-[var(--text)]/40 underline-offset-4 hover:opacity-75 sm:no-underline"
                            >
                                See all 240 walks
                            </a>
                        </div>

                        {/* Cards Grid */}
                        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                            {walks.map((walk) => (
                                <article
                                    key={walk.title}
                                    style={{
                                        backgroundColor: hexToRgba(cards, 0.35),
                                        borderColor: hexToRgba(cards, 0.6),
                                    }}
                                    className="rounded-2xl border p-2.5 transition"
                                >
                                    {/* Card Illustration */}
                                    <div className="h-28 w-full overflow-hidden rounded-xl sm:h-32">
                                        {walk.illustration}
                                    </div>

                                    {/* Card Copy */}
                                    <div className="px-1 pb-1 pt-3">
                                        <h3 className="text-sm font-extrabold sm:text-base">
                                            {walk.title}
                                        </h3>
                                        <p className="mt-1 text-xs opacity-75">
                                            {walk.meta}
                                        </p>
                                        <span className="mt-2.5 inline-block rounded-full bg-[var(--page)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--text)]">
                                            {walk.tag}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}
