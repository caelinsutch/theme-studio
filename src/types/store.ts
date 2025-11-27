// W3C Design Token Format types
export type TokenType =
	| "color"
	| "dimension"
	| "fontFamily"
	| "fontWeight"
	| "duration"
	| "cubicBezier"
	| "number"
	| "shadow"
	| "border"
	| "transition"
	| "gradient";

export interface DesignToken<T = string> {
	$value: T;
	$type: TokenType;
	$description?: string;
}

export interface TokenReference {
	$value: string; // e.g., "{color.brand.primary}"
	$type: TokenType;
	$description?: string;
}

// Component variant types
export type ButtonVariant = "solid" | "outline" | "ghost" | "glass" | "soft";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonRadius = "none" | "sm" | "md" | "lg" | "full";

export interface ButtonVariantTokens {
	background: DesignToken<string> | TokenReference;
	backgroundHover: DesignToken<string> | TokenReference;
	border: DesignToken<string> | TokenReference;
	borderHover: DesignToken<string> | TokenReference;
	text: DesignToken<string> | TokenReference;
	textHover: DesignToken<string> | TokenReference;
	shadow: DesignToken<string> | TokenReference;
	shadowHover: DesignToken<string> | TokenReference;
	backdropFilter?: DesignToken<string>;
}

export interface ButtonSizeTokens {
	paddingX: DesignToken<string> | TokenReference;
	paddingY: DesignToken<string> | TokenReference;
	fontSize: DesignToken<string> | TokenReference;
	gap: DesignToken<string> | TokenReference;
}

export interface ComponentTokens {
	button: {
		variants: Record<ButtonVariant, ButtonVariantTokens>;
		sizes: Record<ButtonSize, ButtonSizeTokens>;
		radius: ButtonRadius;
		transition: DesignToken<string>;
		// Which variant to use for primary/secondary buttons site-wide
		primaryVariant: ButtonVariant;
		secondaryVariant: ButtonVariant;
	};
}

// Color scale type (50-950 shades)
export interface ColorScale {
	"50": string;
	"100": string;
	"200": string;
	"300": string;
	"400": string;
	"500": string;
	"600": string;
	"700": string;
	"800": string;
	"900": string;
	"950": string;
}

// Shadow value structure
export interface ShadowValue {
	offsetX: string;
	offsetY: string;
	blur: string;
	spread: string;
	color: string;
	inset?: boolean;
}

// Primitive color palettes
export interface PrimitiveColors {
	gray: ColorScale;
	blue: ColorScale;
	green: ColorScale;
	red: ColorScale;
	yellow: ColorScale;
	white: string;
	black: string;
}

// Typography primitives
export interface PrimitiveTypography {
	fontFamily: {
		sans: string[];
		serif: string[];
		mono: string[];
	};
	fontSize: {
		xs: string;
		sm: string;
		base: string;
		lg: string;
		xl: string;
		"2xl": string;
		"3xl": string;
		"4xl": string;
		"5xl": string;
		"6xl": string;
		"7xl": string;
		"8xl": string;
		"9xl": string;
	};
	fontWeight: {
		regular: number;
		medium: number;
		semibold: number;
		bold: number;
	};
	lineHeight: {
		none: number;
		tight: number;
		snug: number;
		normal: number;
		relaxed: number;
		loose: number;
	};
	letterSpacing: {
		tighter: string;
		tight: string;
		normal: string;
		wide: string;
		wider: string;
		widest: string;
	};
}

// Semantic typography mappings
export interface SemanticTypography {
	fontFamily: {
		heading: "sans" | "serif" | "mono";
		body: "sans" | "serif" | "mono";
		ui: "sans" | "serif" | "mono";
	};
	fontSize: {
		"heading-1": string;
		"heading-2": string;
		"heading-3": string;
		"heading-4": string;
		body: string;
		"body-lg": string;
		"body-sm": string;
		ui: string;
		"ui-sm": string;
	};
}

// Semantic spacing mappings
export interface SemanticSpacing {
	ui: {
		xs: string;
		sm: string;
		md: string;
		lg: string;
		xl: string;
	};
	section: {
		sm: string;
		md: string;
		lg: string;
	};
	gap: {
		xs: string;
		sm: string;
		md: string;
		lg: string;
	};
}

// Spacing scale
export interface PrimitiveSpacing {
	"0": string;
	"1": string;
	"2": string;
	"3": string;
	"4": string;
	"5": string;
	"6": string;
	"8": string;
	"10": string;
	"12": string;
	"16": string;
	"20": string;
	"24": string;
	"32": string;
}

// Effects primitives
export interface PrimitiveEffects {
	borderRadius: {
		none: string;
		sm: string;
		base: string;
		md: string;
		lg: string;
		xl: string;
		"2xl": string;
		"3xl": string;
		full: string;
	};
	shadow: {
		sm: ShadowValue;
		base: ShadowValue;
		md: ShadowValue;
		lg: ShadowValue;
		xl: ShadowValue;
		"2xl": ShadowValue;
	};
}

// All primitive tokens
export interface PrimitiveTokens {
	colors: PrimitiveColors;
	typography: PrimitiveTypography;
	spacing: PrimitiveSpacing;
	spacingUnit: string; // Base spacing unit for Tailwind v4 (e.g., "4px" or "0.25rem")
	effects: PrimitiveEffects;
}

// Accent color options
export type AccentColor = "blue" | "green" | "red" | "yellow" | "custom";

// Semantic configuration
export interface SemanticConfig {
	accentColor: AccentColor;
	customAccentBase?: string; // Hex color for custom accent generation
	customAccentScale?: ColorScale; // Generated scale from custom base
	typography: SemanticTypography;
	spacing: SemanticSpacing;
	components: ComponentTokens;
}

// UI state
export interface UIState {
	activeTemplate: string;
	activeTab: "colors" | "typography" | "spacing" | "effects" | "components";
	activeButtonVariant: ButtonVariant;
	trayOpen: boolean;
	trayHeight: number;
}

// Complete theme state
export interface ThemeState {
	primitives: PrimitiveTokens;
	semantic: SemanticConfig;
	ui: UIState;
}

// Store actions
export interface ThemeActions {
	// Color actions
	setAccentColor: (color: AccentColor) => void;
	setCustomAccentBase: (hex: string) => void;
	setColorValue: (
		palette: keyof PrimitiveColors,
		shade: keyof ColorScale | null,
		value: string,
	) => void;
	generateColorScale: (baseColor: string, paletteName: string) => void;

	// Typography actions (primitive)
	setFontFamily: (type: "sans" | "serif" | "mono", families: string[]) => void;
	setFontSize: (size: keyof PrimitiveTypography["fontSize"], value: string) => void;
	setFontWeight: (weight: keyof PrimitiveTypography["fontWeight"], value: number) => void;
	setLineHeight: (name: keyof PrimitiveTypography["lineHeight"], value: number) => void;
	setLetterSpacing: (name: keyof PrimitiveTypography["letterSpacing"], value: string) => void;

	// Typography actions (semantic)
	setSemanticFontFamily: (role: keyof SemanticTypography["fontFamily"], value: "sans" | "serif" | "mono") => void;
	setSemanticFontSize: (role: keyof SemanticTypography["fontSize"], value: string) => void;

	// Spacing actions (primitive)
	setSpacingUnit: (value: string) => void;
	setSpacingValue: (key: keyof PrimitiveSpacing, value: string) => void;

	// Spacing actions (semantic)
	setSemanticSpacing: (
		category: keyof SemanticSpacing,
		size: string,
		value: string,
	) => void;

	// Component actions
	setButtonVariant: (variant: ButtonVariant, tokens: Partial<ButtonVariantTokens>) => void;
	setButtonSize: (size: ButtonSize, tokens: Partial<ButtonSizeTokens>) => void;
	setButtonRadius: (radius: ButtonRadius) => void;
	setActiveButtonVariant: (variant: ButtonVariant) => void;
	setPrimaryButtonVariant: (variant: ButtonVariant) => void;
	setSecondaryButtonVariant: (variant: ButtonVariant) => void;

	// Effects actions
	setBorderRadius: (size: keyof PrimitiveEffects["borderRadius"], value: string) => void;
	setShadow: (size: keyof PrimitiveEffects["shadow"], value: ShadowValue) => void;

	// UI actions
	setActiveTemplate: (id: string) => void;
	setActiveTab: (tab: UIState["activeTab"]) => void;
	toggleTray: () => void;
	setTrayHeight: (height: number) => void;

	// Persistence actions
	resetToDefaults: () => void;
}

// Combined store type
export type ThemeStore = ThemeState & ThemeActions;
