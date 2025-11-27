import type {
	ColorScale,
	ComponentTokens,
	PrimitiveColors,
	PrimitiveEffects,
	PrimitiveSpacing,
	PrimitiveTypography,
	SemanticSpacing,
	SemanticTypography,
	ThemeState,
} from "@/types/store";

// Default color scales (from @nds-design-system/tokens)
export const defaultColors: PrimitiveColors = {
	gray: {
		"50": "#fafafa",
		"100": "#f5f5f5",
		"200": "#e5e5e5",
		"300": "#d4d4d4",
		"400": "#a3a3a3",
		"500": "#737373",
		"600": "#525252",
		"700": "#404040",
		"800": "#262626",
		"900": "#171717",
		"950": "#0a0a0a",
	},
	blue: {
		"50": "#eff6ff",
		"100": "#dbeafe",
		"200": "#bfdbfe",
		"300": "#93c5fd",
		"400": "#60a5fa",
		"500": "#3b82f6",
		"600": "#2563eb",
		"700": "#1d4ed8",
		"800": "#1e40af",
		"900": "#1e3a8a",
		"950": "#172554",
	},
	green: {
		"50": "#f0fdf4",
		"100": "#dcfce7",
		"200": "#bbf7d0",
		"300": "#86efac",
		"400": "#4ade80",
		"500": "#22c55e",
		"600": "#16a34a",
		"700": "#15803d",
		"800": "#166534",
		"900": "#14532d",
		"950": "#052e16",
	},
	red: {
		"50": "#fef2f2",
		"100": "#fee2e2",
		"200": "#fecaca",
		"300": "#fca5a5",
		"400": "#f87171",
		"500": "#ef4444",
		"600": "#dc2626",
		"700": "#b91c1c",
		"800": "#991b1b",
		"900": "#7f1d1d",
		"950": "#450a0a",
	},
	yellow: {
		"50": "#fefce8",
		"100": "#fef9c3",
		"200": "#fef08a",
		"300": "#fde047",
		"400": "#facc15",
		"500": "#eab308",
		"600": "#ca8a04",
		"700": "#a16207",
		"800": "#854d0e",
		"900": "#713f12",
		"950": "#422006",
	},
	white: "#ffffff",
	black: "#000000",
};

// Default typography (from @nds-design-system/tokens)
export const defaultTypography: PrimitiveTypography = {
	fontFamily: {
		sans: [
			"Inter",
			"system-ui",
			"-apple-system",
			"BlinkMacSystemFont",
			"Segoe UI",
			"Roboto",
			"sans-serif",
		],
		serif: [
			"Georgia",
			"Cambria",
			"Times New Roman",
			"Times",
			"serif",
		],
		mono: [
			"JetBrains Mono",
			"Menlo",
			"Monaco",
			"Consolas",
			"Courier New",
			"monospace",
		],
	},
	fontSize: {
		xs: "0.75rem",
		sm: "0.875rem",
		base: "1rem",
		lg: "1.125rem",
		xl: "1.25rem",
		"2xl": "1.5rem",
		"3xl": "1.875rem",
		"4xl": "2.25rem",
		"5xl": "3rem",
		"6xl": "3.75rem",
		"7xl": "4.5rem",
		"8xl": "6rem",
		"9xl": "8rem",
	},
	fontWeight: {
		regular: 400,
		medium: 500,
		semibold: 600,
		bold: 700,
	},
	lineHeight: {
		none: 1,
		tight: 1.25,
		snug: 1.375,
		normal: 1.5,
		relaxed: 1.625,
		loose: 2,
	},
	letterSpacing: {
		tighter: "-0.05em",
		tight: "-0.025em",
		normal: "0em",
		wide: "0.025em",
		wider: "0.05em",
		widest: "0.1em",
	},
};

// Default spacing scale (from @nds-design-system/tokens)
export const defaultSpacing: PrimitiveSpacing = {
	"0": "0px",
	"1": "4px",
	"2": "8px",
	"3": "12px",
	"4": "16px",
	"5": "20px",
	"6": "24px",
	"8": "32px",
	"10": "40px",
	"12": "48px",
	"16": "64px",
	"20": "80px",
	"24": "96px",
	"32": "128px",
};

// Default effects (from @nds-design-system/tokens)
export const defaultEffects: PrimitiveEffects = {
	borderRadius: {
		none: "0px",
		sm: "0.125rem",
		base: "0.25rem",
		md: "0.375rem",
		lg: "0.5rem",
		xl: "0.75rem",
		"2xl": "1rem",
		"3xl": "1.5rem",
		full: "9999px",
	},
	shadow: {
		sm: {
			offsetX: "0px",
			offsetY: "1px",
			blur: "3px",
			spread: "0px",
			color: "rgba(0, 0, 0, 0.1)",
		},
		base: {
			offsetX: "0px",
			offsetY: "1px",
			blur: "3px",
			spread: "0px",
			color: "rgba(0, 0, 0, 0.1)",
		},
		md: {
			offsetX: "0px",
			offsetY: "4px",
			blur: "6px",
			spread: "-1px",
			color: "rgba(0, 0, 0, 0.1)",
		},
		lg: {
			offsetX: "0px",
			offsetY: "10px",
			blur: "15px",
			spread: "-3px",
			color: "rgba(0, 0, 0, 0.1)",
		},
		xl: {
			offsetX: "0px",
			offsetY: "20px",
			blur: "25px",
			spread: "-5px",
			color: "rgba(0, 0, 0, 0.1)",
		},
		"2xl": {
			offsetX: "0px",
			offsetY: "25px",
			blur: "50px",
			spread: "-12px",
			color: "rgba(0, 0, 0, 0.25)",
		},
	},
};

// Default spacing unit (Tailwind v4 base unit)
export const defaultSpacingUnit = "4px";

// Default semantic typography
export const defaultSemanticTypography: SemanticTypography = {
	fontFamily: {
		heading: "sans",
		body: "sans",
		ui: "sans",
	},
	fontSize: {
		"heading-1": "3rem",      // text-5xl
		"heading-2": "1.875rem",  // text-3xl
		"heading-3": "1.25rem",   // text-xl
		"heading-4": "1.125rem",  // text-lg
		body: "1rem",             // text-base
		"body-lg": "1.125rem",    // text-lg
		"body-sm": "0.875rem",    // text-sm
		ui: "0.875rem",           // text-sm
		"ui-sm": "0.75rem",       // text-xs
	},
};

// Default semantic spacing
export const defaultSemanticSpacing: SemanticSpacing = {
	ui: {
		xs: "4px",   // spacing-1
		sm: "8px",   // spacing-2
		md: "16px",  // spacing-4
		lg: "24px",  // spacing-6
		xl: "32px",  // spacing-8
	},
	section: {
		sm: "48px",  // spacing-12
		md: "64px",  // spacing-16
		lg: "96px",  // spacing-24
	},
	gap: {
		xs: "4px",   // spacing-1
		sm: "8px",   // spacing-2
		md: "16px",  // spacing-4
		lg: "32px",  // spacing-8
	},
};

// Default component tokens (W3C Design Token Format)
export const defaultComponentTokens: ComponentTokens = {
	button: {
		variants: {
			solid: {
				background: { $value: "{color.brand.primary}", $type: "color" },
				backgroundHover: { $value: "{color.brand.primary.hover}", $type: "color" },
				border: { $value: "transparent", $type: "color" },
				borderHover: { $value: "transparent", $type: "color" },
				text: { $value: "{color.text.inverse}", $type: "color" },
				textHover: { $value: "{color.text.inverse}", $type: "color" },
				shadow: { $value: "{shadow.sm}", $type: "shadow" },
				shadowHover: { $value: "{shadow.md}", $type: "shadow" },
			},
			outline: {
				background: { $value: "transparent", $type: "color" },
				backgroundHover: { $value: "{color.brand.primary}", $type: "color" },
				border: { $value: "{color.brand.primary}", $type: "color" },
				borderHover: { $value: "{color.brand.primary}", $type: "color" },
				text: { $value: "{color.brand.primary}", $type: "color" },
				textHover: { $value: "{color.text.inverse}", $type: "color" },
				shadow: { $value: "none", $type: "shadow" },
				shadowHover: { $value: "{shadow.sm}", $type: "shadow" },
			},
			ghost: {
				background: { $value: "transparent", $type: "color" },
				backgroundHover: { $value: "{color.ui.background.muted}", $type: "color" },
				border: { $value: "transparent", $type: "color" },
				borderHover: { $value: "transparent", $type: "color" },
				text: { $value: "{color.text.primary}", $type: "color" },
				textHover: { $value: "{color.text.primary}", $type: "color" },
				shadow: { $value: "none", $type: "shadow" },
				shadowHover: { $value: "none", $type: "shadow" },
			},
			glass: {
				background: { $value: "rgba(255, 255, 255, 0.1)", $type: "color" },
				backgroundHover: { $value: "rgba(255, 255, 255, 0.2)", $type: "color" },
				border: { $value: "rgba(255, 255, 255, 0.2)", $type: "color" },
				borderHover: { $value: "rgba(255, 255, 255, 0.3)", $type: "color" },
				text: { $value: "{color.text.primary}", $type: "color" },
				textHover: { $value: "{color.text.primary}", $type: "color" },
				shadow: { $value: "{shadow.lg}", $type: "shadow" },
				shadowHover: { $value: "{shadow.xl}", $type: "shadow" },
				backdropFilter: { $value: "blur(12px)", $type: "dimension" },
			},
			soft: {
				background: { $value: "{color.status.info.bg}", $type: "color" },
				backgroundHover: { $value: "{color.brand.primary}", $type: "color" },
				border: { $value: "transparent", $type: "color" },
				borderHover: { $value: "transparent", $type: "color" },
				text: { $value: "{color.brand.primary}", $type: "color" },
				textHover: { $value: "{color.text.inverse}", $type: "color" },
				shadow: { $value: "none", $type: "shadow" },
				shadowHover: { $value: "{shadow.sm}", $type: "shadow" },
			},
		},
		sizes: {
			sm: {
				paddingX: { $value: "{spacing.ui.sm}", $type: "dimension" },
				paddingY: { $value: "{spacing.ui.xs}", $type: "dimension" },
				fontSize: { $value: "{text.ui-sm}", $type: "dimension" },
				gap: { $value: "{spacing.gap.xs}", $type: "dimension" },
			},
			md: {
				paddingX: { $value: "{spacing.ui.md}", $type: "dimension" },
				paddingY: { $value: "{spacing.ui.sm}", $type: "dimension" },
				fontSize: { $value: "{text.ui}", $type: "dimension" },
				gap: { $value: "{spacing.gap.sm}", $type: "dimension" },
			},
			lg: {
				paddingX: { $value: "{spacing.ui.lg}", $type: "dimension" },
				paddingY: { $value: "{spacing.ui.sm}", $type: "dimension" },
				fontSize: { $value: "{text.body}", $type: "dimension" },
				gap: { $value: "{spacing.gap.sm}", $type: "dimension" },
			},
		},
		radius: "md",
		transition: { $value: "all 150ms ease", $type: "transition" },
		primaryVariant: "solid",
		secondaryVariant: "outline",
	},
};

// Complete default state
export const defaultThemeState: ThemeState = {
	primitives: {
		colors: defaultColors,
		typography: defaultTypography,
		spacing: defaultSpacing,
		spacingUnit: defaultSpacingUnit,
		effects: defaultEffects,
	},
	semantic: {
		accentColor: "blue",
		typography: defaultSemanticTypography,
		spacing: defaultSemanticSpacing,
		components: defaultComponentTokens,
	},
	ui: {
		activeTemplate: "saas-landing",
		activeTab: "colors",
		activeButtonVariant: "solid",
		trayOpen: true,
		trayHeight: 320,
	},
};

// Preset color palettes for accent selection
export const accentPresets: Record<string, { name: string; color: string }> = {
	blue: { name: "Blue", color: "#2563eb" },
	green: { name: "Green", color: "#16a34a" },
	red: { name: "Red", color: "#dc2626" },
	yellow: { name: "Yellow", color: "#ca8a04" },
};

// Helper to get the primary color value for an accent
export function getAccentPrimaryColor(
	colors: PrimitiveColors,
	accent: string,
): string {
	if (accent === "custom") return colors.blue["600"];
	const scale = colors[accent as keyof PrimitiveColors];
	if (typeof scale === "object" && "600" in scale) {
		return (scale as ColorScale)["600"];
	}
	return colors.blue["600"];
}
