import type { ThemeState } from "@/types/store";
import { generateCSSVariables } from "./css-generator";

/**
 * Export theme as CSS custom properties file
 */
export function exportAsCSS(state: ThemeState): string {
	const cssVars = generateCSSVariables(state);

	return `/*
 * Theme Studio - Generated CSS Variables
 * Generated: ${new Date().toISOString()}
 *
 * Usage: Include this file in your project and the CSS variables
 * will override the default theme values.
 */

${cssVars}
`;
}

/**
 * Export theme as W3C Design Tokens JSON
 */
export function exportAsDesignTokens(state: ThemeState): object {
	const { primitives, semantic } = state;

	return {
		$schema: "https://design-tokens.github.io/community-group/format/",
		$description: "Theme Studio - Generated Design Tokens",
		$generated: new Date().toISOString(),

		color: {
			// Primitive color scales
			...Object.fromEntries(
				Object.entries(primitives.colors).map(([name, value]) => {
					if (typeof value === "object") {
						return [
							name,
							Object.fromEntries(
								Object.entries(value).map(([shade, hex]) => [
									shade,
									{ $value: hex, $type: "color" },
								])
							),
						];
					}
					return [name, { $value: value, $type: "color" }];
				})
			),
			// Semantic colors
			brand: {
				primary: { $value: `{color.${semantic.accentColor}.600}`, $type: "color" },
				"primary-hover": { $value: `{color.${semantic.accentColor}.700}`, $type: "color" },
				"primary-active": { $value: `{color.${semantic.accentColor}.800}`, $type: "color" },
			},
		},

		typography: {
			fontFamily: {
				sans: { $value: primitives.typography.fontFamily.sans.join(", "), $type: "fontFamily" },
				serif: { $value: (primitives.typography.fontFamily.serif || ["Georgia", "serif"]).join(", "), $type: "fontFamily" },
				mono: { $value: primitives.typography.fontFamily.mono.join(", "), $type: "fontFamily" },
				// Semantic font families
				heading: { $value: `{typography.fontFamily.${semantic.typography?.fontFamily?.heading || "sans"}}`, $type: "fontFamily" },
				body: { $value: `{typography.fontFamily.${semantic.typography?.fontFamily?.body || "sans"}}`, $type: "fontFamily" },
				ui: { $value: `{typography.fontFamily.${semantic.typography?.fontFamily?.ui || "sans"}}`, $type: "fontFamily" },
			},
			fontSize: {
				// Primitive sizes
				...Object.fromEntries(
					Object.entries(primitives.typography.fontSize).map(([name, value]) => [
						name,
						{ $value: value, $type: "dimension" },
					])
				),
				// Semantic sizes
				...(semantic.typography?.fontSize && Object.fromEntries(
					Object.entries(semantic.typography.fontSize).map(([name, value]) => [
						name,
						{ $value: value, $type: "dimension" },
					])
				)),
			},
			fontWeight: Object.fromEntries(
				Object.entries(primitives.typography.fontWeight).map(([name, value]) => [
					name,
					{ $value: value, $type: "fontWeight" },
				])
			),
			lineHeight: Object.fromEntries(
				Object.entries(primitives.typography.lineHeight).map(([name, value]) => [
					name,
					{ $value: value, $type: "number" },
				])
			),
			letterSpacing: Object.fromEntries(
				Object.entries(primitives.typography.letterSpacing).map(([name, value]) => [
					name,
					{ $value: value, $type: "dimension" },
				])
			),
		},

		spacing: {
			unit: { $value: primitives.spacingUnit, $type: "dimension" },
			// Primitive spacing scale
			scale: Object.fromEntries(
				Object.entries(primitives.spacing).map(([name, value]) => [
					name,
					{ $value: value, $type: "dimension" },
				])
			),
			// Semantic spacing
			ui: semantic.spacing?.ui && Object.fromEntries(
				Object.entries(semantic.spacing.ui).map(([name, value]) => [
					name,
					{ $value: value, $type: "dimension" },
				])
			),
			section: semantic.spacing?.section && Object.fromEntries(
				Object.entries(semantic.spacing.section).map(([name, value]) => [
					name,
					{ $value: value, $type: "dimension" },
				])
			),
			gap: semantic.spacing?.gap && Object.fromEntries(
				Object.entries(semantic.spacing.gap).map(([name, value]) => [
					name,
					{ $value: value, $type: "dimension" },
				])
			),
		},

		effects: {
			borderRadius: Object.fromEntries(
				Object.entries(primitives.effects.borderRadius).map(([name, value]) => [
					name,
					{ $value: value, $type: "dimension" },
				])
			),
			shadow: Object.fromEntries(
				Object.entries(primitives.effects.shadow).map(([name, shadow]) => [
					name,
					{
						$value: {
							offsetX: shadow.offsetX,
							offsetY: shadow.offsetY,
							blur: shadow.blur,
							spread: shadow.spread,
							color: shadow.color,
						},
						$type: "shadow",
					},
				])
			),
		},

		components: {
			button: semantic.components?.button,
		},
	};
}

/**
 * Trigger a file download in the browser
 */
export function downloadFile(content: string, filename: string, mimeType: string) {
	const blob = new Blob([content], { type: mimeType });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	URL.revokeObjectURL(url);
}

/**
 * Export theme as CSS file
 */
export function downloadCSS(state: ThemeState) {
	const css = exportAsCSS(state);
	downloadFile(css, "theme-variables.css", "text/css");
}

/**
 * Export theme as JSON design tokens file
 */
export function downloadDesignTokens(state: ThemeState) {
	const tokens = exportAsDesignTokens(state);
	const json = JSON.stringify(tokens, null, 2);
	downloadFile(json, "design-tokens.json", "application/json");
}
