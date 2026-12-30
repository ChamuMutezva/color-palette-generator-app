import { generateColor, randomHue, type GeneratedColor } from "./color";

export const PALETTE_TYPES = [
    "random",
    "monochrome",
    "analogous",
    "complementary",
    "triadic",
] as const;

export type PaletteType = (typeof PALETTE_TYPES)[number];

export const PALETTE_LABELS: Record<PaletteType, string> = {
    random: "Random",
    monochrome: "Monochrome",
    analogous: "Analogous",
    complementary: "Complementary",
    triadic: "Triadic",
};

const norm = (h: number) => ((h % 360) + 360) % 360;

function huesFor(type: PaletteType, startHue: number): number[] {
    const h = startHue;

    switch (type) {
        case "monochrome":
            return [h, h, h, h, h];

        case "analogous":
            // neighbors, 20° apart
            return [h - 40, h - 20, h, h + 20, h + 40].map(norm);

        case "complementary":
            // 3 on the start hue, 2 on the opposite
            return [h, h + 180, h, h + 180, h].map(norm);

        case "triadic":
            // 3 hues 120° apart, two used twice
            return [h, h + 120, h + 240, h + 120, h + 240].map(norm);

        case "random": {
            // spread out: pick 5 hues with a minimum gap
            const MIN_GAP = 25;
            const hues: number[] = [];
            let attempts = 0;
            while (hues.length < 5 && attempts < 1000) {
                const candidate = Math.random() * 360;
                const tooClose = hues.some((x) => {
                    const d = Math.abs(x - candidate);
                    return Math.min(d, 360 - d) < MIN_GAP;
                });
                if (!tooClose) hues.push(candidate);
                attempts++;
            }
            return hues;
        }
    }
}

export function generatePalette(
    type: PaletteType,
    startHue: number = randomHue(),
): GeneratedColor[] {
    const hues = huesFor(type, startHue);
    return hues.map((hue, i) => generateColor(hue, i));
}
