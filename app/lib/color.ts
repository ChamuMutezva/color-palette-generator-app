export type ColorBand = {
    lightness: [number, number];
    saturation: [number, number];
};

// The five bands, lightest → darkest.
// Index 0 = color 1 (lightest), index 4 = color 5 (darkest).
export const BANDS: ColorBand[] = [
    { lightness: [85, 91], saturation: [22, 50] }, // 1
    { lightness: [68, 76], saturation: [34, 70] }, // 2
    { lightness: [46, 54], saturation: [42, 72] }, // 3
    { lightness: [32, 40], saturation: [42, 80] }, // 4
    { lightness: [17, 25], saturation: [30, 66] }, // 5
];

const rand = (min: number, max: number) => min + Math.random() * (max - min);
export const randomHue = () => Math.random() * 360;

// HSL → hex, so the color is usable as a CSS color / swatch value.
function hslToHex(h: number, s: number, l: number): string {
    s /= 100;
    l /= 100;
    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) =>
        l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const hex = (x: number) =>
        Math.round(x * 255)
            .toString(16)
            .padStart(2, "0");
    return `#${hex(f(0))}${hex(f(8))}${hex(f(4))}`;
}

export type GeneratedColor = {
    hue: number;
    saturation: number;
    lightness: number;
    hsl: string;
    hex: string;
    locked: boolean;
    translucent: boolean;
};

/**
 * Generate a single color for a given slot.
 * @param hue       0–360
 * @param bandIndex 0 = lightest … 4 = darkest
 */
export function generateColor(hue: number, bandIndex: number): GeneratedColor {
    const band = BANDS[bandIndex];
    const lightness = rand(band.lightness[0], band.lightness[1]);
    const saturation = rand(band.saturation[0], band.saturation[1]);

    return {
        hue,
        saturation,
        lightness,
        hsl: `hsl(${hue.toFixed(0)}, ${saturation.toFixed(0)}%, ${lightness.toFixed(0)}%)`,
        hex: hslToHex(hue, saturation, lightness),
        locked: false,
        translucent: true,
    };
}
