import { Suspense } from "react";
import PalettePreview from "@/components/PalettePreview";

async function PreviewLoader({
    searchParams,
}: Readonly<{
    searchParams: Promise<{ type?: string; colors?: string }>;
}>) {
    const params = await searchParams;
    return (
        <PalettePreview
            key={`${params.type ?? ""}-${params.colors ?? ""}`}
            initialType={params.type}
            initialColors={params.colors}
        />
    );
}

export default function Page({
    searchParams,
}: Readonly<{
    searchParams: Promise<{ type?: string; colors?: string }>;
}>) {
    return (
        <Suspense fallback={<PreviewSkeleton />}>
            <PreviewLoader searchParams={searchParams} />
        </Suspense>
    );
}

function PreviewSkeleton() {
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
