import { formatHex, oklch, parse, type Oklch } from "culori";
import type { ColorScale } from "@/types/store";

/**
 * Generate a color scale from a base color using OKLCH color space
 * OKLCH provides perceptually uniform lightness, making it ideal for scale generation
 */
export function generateColorScale(baseHex: string): ColorScale {
	const base = parse(baseHex);
	if (!base) {
		throw new Error(`Invalid color: ${baseHex}`);
	}

	const baseOklch = oklch(base);
	if (!baseOklch) {
		throw new Error(`Could not convert to OKLCH: ${baseHex}`);
	}

	// Define lightness values for each shade
	// These are tuned to match Tailwind-like scales
	const lightnessMap: Record<keyof ColorScale, number> = {
		"50": 0.97,
		"100": 0.93,
		"200": 0.87,
		"300": 0.78,
		"400": 0.66,
		"500": 0.55,
		"600": 0.48,
		"700": 0.4,
		"800": 0.33,
		"900": 0.27,
		"950": 0.2,
	};

	// Define chroma adjustments (saturation)
	// Lighter shades need less chroma, darker shades need more
	const chromaMap: Record<keyof ColorScale, number> = {
		"50": 0.02,
		"100": 0.04,
		"200": 0.08,
		"300": 0.12,
		"400": 0.16,
		"500": 0.18,
		"600": 0.18,
		"700": 0.16,
		"800": 0.14,
		"900": 0.12,
		"950": 0.1,
	};

	const baseChroma = baseOklch.c ?? 0.15;
	const baseHue = baseOklch.h ?? 0;

	const scale: Partial<ColorScale> = {};

	for (const [shade, lightness] of Object.entries(lightnessMap)) {
		const chromaMultiplier = chromaMap[shade as keyof ColorScale];
		// Scale chroma relative to base, but ensure minimums for lighter shades
		const chroma = Math.max(chromaMultiplier, baseChroma * (chromaMultiplier / 0.18));

		const color: Oklch = {
			mode: "oklch",
			l: lightness,
			c: chroma,
			h: baseHue,
		};

		const hex = formatHex(color);
		scale[shade as keyof ColorScale] = hex ?? "#000000";
	}

	return scale as ColorScale;
}

/**
 * Adjust a color's lightness
 */
export function adjustLightness(hex: string, amount: number): string {
	const color = parse(hex);
	if (!color) return hex;

	const colorOklch = oklch(color);
	if (!colorOklch) return hex;

	colorOklch.l = Math.max(0, Math.min(1, (colorOklch.l ?? 0.5) + amount));

	return formatHex(colorOklch) ?? hex;
}

/**
 * Get contrast ratio between two colors (simplified)
 */
export function getContrastRatio(hex1: string, hex2: string): number {
	const getLuminance = (hex: string): number => {
		const color = parse(hex);
		if (!color) return 0;
		const o = oklch(color);
		return o?.l ?? 0;
	};

	const l1 = getLuminance(hex1);
	const l2 = getLuminance(hex2);

	const lighter = Math.max(l1, l2);
	const darker = Math.min(l1, l2);

	return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if a color is considered "light"
 */
export function isLightColor(hex: string): boolean {
	const color = parse(hex);
	if (!color) return false;

	const colorOklch = oklch(color);
	return (colorOklch?.l ?? 0) > 0.65;
}
