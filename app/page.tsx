import { Suspense } from "react";
import PaletteGenerator from "../components/PaletteGenerator";

async function PaletteLoader({
    searchParams,
}: Readonly<{
    searchParams: Promise<{ type?: string; colors?: string }>;
}>) {
    const params = await searchParams;

    return (
        <PaletteGenerator
            key={`${params.type ?? ""}-${params.colors ?? ""}`}
            initialType={params.type}
            initialColors={params.colors}
        />
    );
}

export default function Home({
    searchParams,
}: Readonly<{
    searchParams: Promise<{ type?: string; colors?: string }>;
}>) {
    return (
        <Suspense fallback={<PaletteSkeleton />}>
            <PaletteLoader searchParams={searchParams} />
        </Suspense>
    );
}

function PaletteSkeleton() {
    return (
        <div className="flex min-h-dvh items-center justify-center bg-[#faf7f5]">
            <div className="flex gap-3">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-40 w-16 animate-pulse rounded-2xl bg-neutral-200 lg:h-[80vh] lg:w-full"
                    />
                ))}
            </div>
        </div>
    );
}
