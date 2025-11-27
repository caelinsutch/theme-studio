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
	const defaultButton = {
		radius: "md",
		transition: { $value: "all 150ms ease" },
		variants: {
			solid: {
				background: { $value: "{color.brand.primary}" },
				backgroundHover: { $value: "{color.brand.primary.hover}" },
				border: { $value: "transparent" },
				borderHover: { $value: "transparent" },
				text: { $value: "{color.text.inverse}" },
				textHover: { $value: "{color.text.inverse}" },
				shadow: { $value: "{shadow.sm}" },
				shadowHover: { $value: "{shadow.md}" },
			},
			outline: {
				background: { $value: "transparent" },
				backgroundHover: { $value: "{color.brand.primary}" },
				border: { $value: "{color.brand.primary}" },
				borderHover: { $value: "{color.brand.primary}" },
				text: { $value: "{color.brand.primary}" },
				textHover: { $value: "{color.text.inverse}" },
				shadow: { $value: "none" },
				shadowHover: { $value: "{shadow.sm}" },
			},
			ghost: {
				background: { $value: "transparent" },
				backgroundHover: { $value: "{color.ui.background.muted}" },
				border: { $value: "transparent" },
				borderHover: { $value: "transparent" },
				text: { $value: "{color.text.primary}" },
				textHover: { $value: "{color.text.primary}" },
				shadow: { $value: "none" },
				shadowHover: { $value: "none" },
			},
			glass: {
				background: { $value: "rgba(255, 255, 255, 0.1)" },
				backgroundHover: { $value: "rgba(255, 255, 255, 0.2)" },
				border: { $value: "rgba(255, 255, 255, 0.2)" },
				borderHover: { $value: "rgba(255, 255, 255, 0.3)" },
				text: { $value: "{color.text.primary}" },
				textHover: { $value: "{color.text.primary}" },
				shadow: { $value: "{shadow.lg}" },
				shadowHover: { $value: "{shadow.xl}" },
				backdropFilter: { $value: "blur(12px)" },
			},
			soft: {
				background: { $value: "{color.status.info.bg}" },
				backgroundHover: { $value: "{color.brand.primary}" },
				border: { $value: "transparent" },
				borderHover: { $value: "transparent" },
				text: { $value: "{color.brand.primary}" },
				textHover: { $value: "{color.text.inverse}" },
				shadow: { $value: "none" },
				shadowHover: { $value: "{shadow.sm}" },
			},
		},
		sizes: {
			sm: { paddingX: { $value: "8px" }, paddingY: { $value: "4px" }, fontSize: { $value: "0.75rem" }, gap: { $value: "4px" } },
			md: { paddingX: { $value: "16px" }, paddingY: { $value: "8px" }, fontSize: { $value: "0.875rem" }, gap: { $value: "8px" } },
			lg: { paddingX: { $value: "24px" }, paddingY: { $value: "10px" }, fontSize: { $value: "1rem" }, gap: { $value: "8px" } },
		},
	};

	const button = state.semantic?.components?.button || defaultButton;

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
	lines.push(`--button-transition: ${button.transition?.$value || "all 150ms ease"};`);

	// Helper to resolve token references
	const resolveValue = (token: { $value: string } | undefined, fallback: string): string => {
		if (!token) return fallback;
		const value = token.$value;
		if (value.startsWith("{") && value.endsWith("}")) {
			const ref = value.slice(1, -1).replace(/\./g, "-");
			return `var(--${ref})`;
		}
		return value;
	};

	// Button variant tokens
	const variants = { ...defaultButton.variants, ...button.variants };
	for (const [variantName, variantTokens] of Object.entries(variants)) {
		const prefix = `--button-${variantName}`;
		const defaultVariant = defaultButton.variants[variantName as keyof typeof defaultButton.variants];

		lines.push(`${prefix}-bg: ${resolveValue(variantTokens.background, resolveValue(defaultVariant?.background, "transparent"))};`);
		lines.push(`${prefix}-bg-hover: ${resolveValue(variantTokens.backgroundHover, resolveValue(defaultVariant?.backgroundHover, "transparent"))};`);
		lines.push(`${prefix}-border: ${resolveValue(variantTokens.border, resolveValue(defaultVariant?.border, "transparent"))};`);
		lines.push(`${prefix}-border-hover: ${resolveValue(variantTokens.borderHover, resolveValue(defaultVariant?.borderHover, "transparent"))};`);
		lines.push(`${prefix}-text: ${resolveValue(variantTokens.text, resolveValue(defaultVariant?.text, "inherit"))};`);
		lines.push(`${prefix}-text-hover: ${resolveValue(variantTokens.textHover, resolveValue(defaultVariant?.textHover, "inherit"))};`);
		lines.push(`${prefix}-shadow: ${resolveValue(variantTokens.shadow, resolveValue(defaultVariant?.shadow, "none"))};`);
		lines.push(`${prefix}-shadow-hover: ${resolveValue(variantTokens.shadowHover, resolveValue(defaultVariant?.shadowHover, "none"))};`);
		if (variantTokens.backdropFilter || defaultVariant?.backdropFilter) {
			lines.push(`${prefix}-backdrop: ${variantTokens.backdropFilter?.$value || defaultVariant?.backdropFilter?.$value || "none"};`);
		}
	}

	// Button size tokens
	const sizes = { ...defaultButton.sizes, ...button.sizes };
	for (const [sizeName, sizeTokens] of Object.entries(sizes)) {
		const prefix = `--button-${sizeName}`;
		const defaultSize = defaultButton.sizes[sizeName as keyof typeof defaultButton.sizes];

		lines.push(`${prefix}-px: ${resolveValue(sizeTokens.paddingX, defaultSize?.paddingX?.$value || "16px")};`);
		lines.push(`${prefix}-py: ${resolveValue(sizeTokens.paddingY, defaultSize?.paddingY?.$value || "8px")};`);
		lines.push(`${prefix}-font-size: ${resolveValue(sizeTokens.fontSize, defaultSize?.fontSize?.$value || "0.875rem")};`);
		lines.push(`${prefix}-gap: ${resolveValue(sizeTokens.gap, defaultSize?.gap?.$value || "8px")};`);
	}

	// Primary and secondary button variant mappings
	const primaryVariant = button.primaryVariant || "solid";
	const secondaryVariant = button.secondaryVariant || "outline";

	// Map primary button to selected variant
	lines.push(`--button-primary-bg: var(--button-${primaryVariant}-bg);`);
	lines.push(`--button-primary-bg-hover: var(--button-${primaryVariant}-bg-hover);`);
	lines.push(`--button-primary-border: var(--button-${primaryVariant}-border);`);
	lines.push(`--button-primary-border-hover: var(--button-${primaryVariant}-border-hover);`);
	lines.push(`--button-primary-text: var(--button-${primaryVariant}-text);`);
	lines.push(`--button-primary-text-hover: var(--button-${primaryVariant}-text-hover);`);
	lines.push(`--button-primary-shadow: var(--button-${primaryVariant}-shadow);`);
	lines.push(`--button-primary-shadow-hover: var(--button-${primaryVariant}-shadow-hover);`);
	if (primaryVariant === "glass") {
		lines.push(`--button-primary-backdrop: var(--button-glass-backdrop);`);
	}

	// Map secondary button to selected variant
	lines.push(`--button-secondary-bg: var(--button-${secondaryVariant}-bg);`);
	lines.push(`--button-secondary-bg-hover: var(--button-${secondaryVariant}-bg-hover);`);
	lines.push(`--button-secondary-border: var(--button-${secondaryVariant}-border);`);
	lines.push(`--button-secondary-border-hover: var(--button-${secondaryVariant}-border-hover);`);
	lines.push(`--button-secondary-text: var(--button-${secondaryVariant}-text);`);
	lines.push(`--button-secondary-text-hover: var(--button-${secondaryVariant}-text-hover);`);
	lines.push(`--button-secondary-shadow: var(--button-${secondaryVariant}-shadow);`);
	lines.push(`--button-secondary-shadow-hover: var(--button-${secondaryVariant}-shadow-hover);`);
	if (secondaryVariant === "glass") {
		lines.push(`--button-secondary-backdrop: var(--button-glass-backdrop);`);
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
