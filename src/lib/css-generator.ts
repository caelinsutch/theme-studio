import type { ColorScale, ThemeState } from "@/types/store";

/**
 * Generates CSS custom properties from the current theme state.
 * These variables override the default tokens and are injected into the page.
 */
export function generateCSSVariables(state: ThemeState): string {
	const lines: string[] = [];

	// Generate primitive color variables
	const { colors } = state.primitives;

	for (const [colorName, value] of Object.entries(colors)) {
		if (typeof value === "object") {
			// Color scale (gray, blue, etc.)
			for (const [shade, hexValue] of Object.entries(value as ColorScale)) {
				lines.push(`--color-${colorName}-${shade}: ${hexValue};`);
			}
		} else {
			// Single color (white, black)
			lines.push(`--color-${colorName}: ${value};`);
		}
	}

	// Generate semantic color mappings based on accent selection
	const accent = state.semantic.accentColor;
	if (accent === "custom" && state.semantic.customAccentScale) {
		// Use custom generated scale
		const scale = state.semantic.customAccentScale;
		lines.push(`--color-brand-primary: ${scale["600"]};`);
		lines.push(`--color-brand-primary-hover: ${scale["700"]};`);
		lines.push(`--color-brand-primary-active: ${scale["800"]};`);
		lines.push(`--color-interactive-focus: ${scale["500"]};`);
		lines.push(`--color-text-link: ${scale["600"]};`);
		lines.push(`--color-text-link-hover: ${scale["700"]};`);
		lines.push(`--color-status-info: ${scale["600"]};`);
		lines.push(`--color-status-info-bg: ${scale["50"]};`);
		lines.push(`--color-status-info-border: ${scale["200"]};`);
	} else {
		// Use preset palette
		lines.push(`--color-brand-primary: var(--color-${accent}-600);`);
		lines.push(`--color-brand-primary-hover: var(--color-${accent}-700);`);
		lines.push(`--color-brand-primary-active: var(--color-${accent}-800);`);
		lines.push(`--color-interactive-focus: var(--color-${accent}-500);`);
		lines.push(`--color-text-link: var(--color-${accent}-600);`);
		lines.push(`--color-text-link-hover: var(--color-${accent}-700);`);
		lines.push(`--color-status-info: var(--color-${accent}-600);`);
		lines.push(`--color-status-info-bg: var(--color-${accent}-50);`);
		lines.push(`--color-status-info-border: var(--color-${accent}-200);`);
	}

	// UI semantic colors (using gray scale)
	lines.push(`--color-ui-background: var(--color-white);`);
	lines.push(`--color-ui-background-subtle: var(--color-gray-50);`);
	lines.push(`--color-ui-background-muted: var(--color-gray-100);`);
	lines.push(`--color-ui-surface: var(--color-white);`);
	lines.push(`--color-ui-border: var(--color-gray-200);`);
	lines.push(`--color-ui-border-strong: var(--color-gray-300);`);

	// Text semantic colors
	lines.push(`--color-text-primary: var(--color-gray-900);`);
	lines.push(`--color-text-secondary: var(--color-gray-600);`);
	lines.push(`--color-text-tertiary: var(--color-gray-500);`);
	lines.push(`--color-text-disabled: var(--color-gray-400);`);
	lines.push(`--color-text-inverse: var(--color-white);`);

	// Status colors (always use their respective palettes)
	lines.push(`--color-status-success: var(--color-green-600);`);
	lines.push(`--color-status-success-bg: var(--color-green-50);`);
	lines.push(`--color-status-error: var(--color-red-600);`);
	lines.push(`--color-status-error-bg: var(--color-red-50);`);
	lines.push(`--color-status-warning: var(--color-yellow-600);`);
	lines.push(`--color-status-warning-bg: var(--color-yellow-50);`);

	// Typography variables
	const { typography } = state.primitives;
	const semanticTypo = state.semantic?.typography;

	// Default font stacks for fallbacks
	const defaultSerif = ["Georgia", "Cambria", "Times New Roman", "Times", "serif"];

	// Primitive font families
	lines.push(`--font-sans: ${typography.fontFamily.sans.join(", ")};`);
	lines.push(`--font-serif: ${(typography.fontFamily.serif || defaultSerif).join(", ")};`);
	lines.push(`--font-mono: ${typography.fontFamily.mono.join(", ")};`);

	// Semantic font families (map to primitives) - with fallbacks for old persisted state
	const headingFont = semanticTypo?.fontFamily?.heading || "sans";
	const bodyFont = semanticTypo?.fontFamily?.body || "sans";
	const uiFont = semanticTypo?.fontFamily?.ui || "sans";
	lines.push(`--font-heading: var(--font-${headingFont});`);
	lines.push(`--font-body: var(--font-${bodyFont});`);
	lines.push(`--font-ui: var(--font-${uiFont});`);

	// Primitive font sizes
	for (const [size, value] of Object.entries(typography.fontSize)) {
		lines.push(`--text-${size}: ${value};`);
	}

	// Semantic font sizes (with fallbacks for old persisted state)
	const defaultSemanticFontSizes = {
		"heading-1": "3rem",
		"heading-2": "1.875rem",
		"heading-3": "1.25rem",
		"heading-4": "1.125rem",
		body: "1rem",
		"body-lg": "1.125rem",
		"body-sm": "0.875rem",
		ui: "0.875rem",
		"ui-sm": "0.75rem",
	};
	const semanticFontSizes = semanticTypo?.fontSize || defaultSemanticFontSizes;
	for (const [role, value] of Object.entries(semanticFontSizes)) {
		lines.push(`--text-${role}: ${value};`);
	}

	// Font weights
	for (const [weight, value] of Object.entries(typography.fontWeight)) {
		lines.push(`--font-weight-${weight}: ${value};`);
	}

	// Line heights
	for (const [name, value] of Object.entries(typography.lineHeight)) {
		lines.push(`--leading-${name}: ${value};`);
	}

	// Letter spacing
	for (const [name, value] of Object.entries(typography.letterSpacing)) {
		lines.push(`--tracking-${name}: ${value};`);
	}

	// Spacing variables
	// Output base spacing unit for Tailwind v4 (used in calc(var(--spacing) * N))
	lines.push(`--spacing: ${state.primitives.spacingUnit};`);

	// Primitive spacing tokens
	const { spacing } = state.primitives;
	for (const [key, value] of Object.entries(spacing)) {
		lines.push(`--spacing-${key}: ${value};`);
	}

	// Semantic spacing tokens (with fallbacks for old persisted state)
	const defaultSemanticSpacing = {
		ui: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px" },
		section: { sm: "48px", md: "64px", lg: "96px" },
		gap: { xs: "4px", sm: "8px", md: "16px", lg: "32px" },
	};
	const semanticSpacing = state.semantic?.spacing || defaultSemanticSpacing;

	// UI spacing
	for (const [size, value] of Object.entries(semanticSpacing.ui || defaultSemanticSpacing.ui)) {
		lines.push(`--spacing-ui-${size}: ${value};`);
	}

	// Section spacing
	for (const [size, value] of Object.entries(semanticSpacing.section || defaultSemanticSpacing.section)) {
		lines.push(`--spacing-section-${size}: ${value};`);
	}

	// Gap spacing
	for (const [size, value] of Object.entries(semanticSpacing.gap || defaultSemanticSpacing.gap)) {
		lines.push(`--spacing-gap-${size}: ${value};`);
	}

	// Effects variables
	const { effects } = state.primitives;

	// Border radius
	for (const [size, value] of Object.entries(effects.borderRadius)) {
		const varName = size === "base" ? "radius" : `radius-${size}`;
		lines.push(`--${varName}: ${value};`);
	}

	// Shadows
	for (const [size, shadow] of Object.entries(effects.shadow)) {
		const shadowCSS = `${shadow.offsetX} ${shadow.offsetY} ${shadow.blur} ${shadow.spread} ${shadow.color}`;
		lines.push(`--shadow-${size}: ${shadowCSS};`);
	}

	// Component tokens (with fallbacks for old persisted state)
	const components = state.semantic?.components;
	if (components?.button) {
		const button = components.button;

		// Button radius
		const radiusMap: Record<string, string> = {
			none: "0",
			sm: "var(--radius-sm)",
			md: "var(--radius-md)",
			lg: "var(--radius-lg)",
			full: "9999px",
		};
		lines.push(`--button-radius: ${radiusMap[button.radius] || radiusMap.md};`);

		// Button transition
		if (button.transition) {
			lines.push(`--button-transition: ${button.transition.$value};`);
		}

		// Button variant tokens
		for (const [variantName, variantTokens] of Object.entries(button.variants)) {
			const prefix = `--button-${variantName}`;

			const resolveValue = (token: { $value: string } | undefined): string => {
				if (!token) return "transparent";
				const value = token.$value;
				if (value.startsWith("{") && value.endsWith("}")) {
					const ref = value.slice(1, -1).replace(/\./g, "-");
					return `var(--${ref})`;
				}
				return value;
			};

			lines.push(`${prefix}-bg: ${resolveValue(variantTokens.background)};`);
			lines.push(`${prefix}-bg-hover: ${resolveValue(variantTokens.backgroundHover)};`);
			lines.push(`${prefix}-border: ${resolveValue(variantTokens.border)};`);
			lines.push(`${prefix}-border-hover: ${resolveValue(variantTokens.borderHover)};`);
			lines.push(`${prefix}-text: ${resolveValue(variantTokens.text)};`);
			lines.push(`${prefix}-text-hover: ${resolveValue(variantTokens.textHover)};`);
			lines.push(`${prefix}-shadow: ${resolveValue(variantTokens.shadow)};`);
			lines.push(`${prefix}-shadow-hover: ${resolveValue(variantTokens.shadowHover)};`);
			if (variantTokens.backdropFilter) {
				lines.push(`${prefix}-backdrop: ${variantTokens.backdropFilter.$value};`);
			}
		}

		// Button size tokens
		for (const [sizeName, sizeTokens] of Object.entries(button.sizes)) {
			const prefix = `--button-${sizeName}`;

			const resolveValue = (token: { $value: string } | undefined): string => {
				if (!token) return "0";
				const value = token.$value;
				if (value.startsWith("{") && value.endsWith("}")) {
					const ref = value.slice(1, -1).replace(/\./g, "-");
					return `var(--${ref})`;
				}
				return value;
			};

			lines.push(`${prefix}-px: ${resolveValue(sizeTokens.paddingX)};`);
			lines.push(`${prefix}-py: ${resolveValue(sizeTokens.paddingY)};`);
			lines.push(`${prefix}-font-size: ${resolveValue(sizeTokens.fontSize)};`);
			lines.push(`${prefix}-gap: ${resolveValue(sizeTokens.gap)};`);
		}
	}

	return `:root {\n  ${lines.join("\n  ")}\n}`;
}

/**
 * Shadow value to CSS string
 */
export function shadowToCSS(shadow: {
	offsetX: string;
	offsetY: string;
	blur: string;
	spread: string;
	color: string;
	inset?: boolean;
}): string {
	const insetPrefix = shadow.inset ? "inset " : "";
	return `${insetPrefix}${shadow.offsetX} ${shadow.offsetY} ${shadow.blur} ${shadow.spread} ${shadow.color}`;
}
