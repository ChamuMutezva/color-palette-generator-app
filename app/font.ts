import { Funnel_Sans, Funnel_Display } from "next/font/google";

export const funnelSans = Funnel_Sans({
    variable: "--font-funnel-sans",
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    display: "swap",
});

export const funnelDisplay = Funnel_Display({
    variable: "--font-funnel-display",
    weight: ["400", "500", "600", "700", "800"],
    subsets: ["latin"],
    display: "swap",
});