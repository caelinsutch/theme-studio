import { create } from "zustand";
import { persist } from "zustand/middleware";
import { generateColorScale } from "@/lib/color-utils";
import { defaultThemeState } from "./defaults";
import type {
	AccentColor,
	ButtonRadius,
	ButtonSize,
	ButtonSizeTokens,
	ButtonVariant,
	ButtonVariantTokens,
	ColorScale,
	PrimitiveColors,
	PrimitiveEffects,
	PrimitiveTypography,
	ShadowValue,
	ThemeStore,
	PrimitiveSpacing,
	SemanticTypography,
	SemanticSpacing,
} from "@/types/store";

export const useThemeStore = create<ThemeStore>()(
	persist(
		(set, get) => ({
			// Initial state from defaults
			...defaultThemeState,

			// Color actions
			setAccentColor: (color: AccentColor) => {
				set((state) => ({
					semantic: {
						...state.semantic,
						accentColor: color,
					},
				}));
			},

			setCustomAccentBase: (hex: string) => {
				const scale = generateColorScale(hex);
				set((state) => ({
					semantic: {
						...state.semantic,
						accentColor: "custom",
						customAccentBase: hex,
						customAccentScale: scale,
					},
				}));
			},

			setColorValue: (
				palette: keyof PrimitiveColors,
				shade: keyof ColorScale | null,
				value: string,
			) => {
				set((state) => {
					const colors = { ...state.primitives.colors };

					if (shade === null) {
						// Single color (white, black)
						(colors[palette] as string) = value;
					} else {
						// Color scale
						const scale = { ...(colors[palette] as ColorScale) };
						scale[shade] = value;
						colors[palette] = scale;
					}

					return {
						primitives: {
							...state.primitives,
							colors,
						},
					};
				});
			},

			generateColorScale: (baseColor: string, paletteName: string) => {
				const scale = generateColorScale(baseColor);
				set((state) => {
					const colors = { ...state.primitives.colors };
					if (paletteName in colors && typeof colors[paletteName as keyof PrimitiveColors] === "object") {
						(colors as Record<string, ColorScale>)[paletteName] = scale;
					}
					return {
						primitives: {
							...state.primitives,
							colors,
						},
					};
				});
			},

			// Typography actions
			setFontFamily: (type: "sans" | "serif" | "mono", families: string[]) => {
				set((state) => ({
					primitives: {
						...state.primitives,
						typography: {
							...state.primitives.typography,
							fontFamily: {
								...state.primitives.typography.fontFamily,
								[type]: families,
							},
						},
					},
				}));
			},

			setFontSize: (size: keyof PrimitiveTypography["fontSize"], value: string) => {
				set((state) => ({
					primitives: {
						...state.primitives,
						typography: {
							...state.primitives.typography,
							fontSize: {
								...state.primitives.typography.fontSize,
								[size]: value,
							},
						},
					},
				}));
			},

			setFontWeight: (weight: keyof PrimitiveTypography["fontWeight"], value: number) => {
				set((state) => ({
					primitives: {
						...state.primitives,
						typography: {
							...state.primitives.typography,
							fontWeight: {
								...state.primitives.typography.fontWeight,
								[weight]: value,
							},
						},
					},
				}));
			},

			setLineHeight: (name: keyof PrimitiveTypography["lineHeight"], value: number) => {
				set((state) => ({
					primitives: {
						...state.primitives,
						typography: {
							...state.primitives.typography,
							lineHeight: {
								...state.primitives.typography.lineHeight,
								[name]: value,
							},
						},
					},
				}));
			},

			setLetterSpacing: (name: keyof PrimitiveTypography["letterSpacing"], value: string) => {
				set((state) => ({
					primitives: {
						...state.primitives,
						typography: {
							...state.primitives.typography,
							letterSpacing: {
								...state.primitives.typography.letterSpacing,
								[name]: value,
							},
						},
					},
				}));
			},

			// Spacing actions
			setSpacingUnit: (value: string) => {
				set((state) => ({
					primitives: {
						...state.primitives,
						spacingUnit: value,
					},
				}));
			},

			setSpacingValue: (key: keyof PrimitiveSpacing, value: string) => {
				set((state) => ({
					primitives: {
						...state.primitives,
						spacing: {
							...state.primitives.spacing,
							[key]: value,
						},
					},
				}));
			},

			// Semantic typography actions
			setSemanticFontFamily: (
				role: keyof SemanticTypography["fontFamily"],
				value: "sans" | "serif" | "mono",
			) => {
				set((state) => ({
					semantic: {
						...state.semantic,
						typography: {
							...state.semantic.typography,
							fontFamily: {
								...state.semantic.typography.fontFamily,
								[role]: value,
							},
						},
					},
				}));
			},

			setSemanticFontSize: (
				role: keyof SemanticTypography["fontSize"],
				value: string,
			) => {
				set((state) => ({
					semantic: {
						...state.semantic,
						typography: {
							...state.semantic.typography,
							fontSize: {
								...state.semantic.typography.fontSize,
								[role]: value,
							},
						},
					},
				}));
			},

			// Semantic spacing actions
			setSemanticSpacing: (
				category: keyof SemanticSpacing,
				size: string,
				value: string,
			) => {
				set((state) => ({
					semantic: {
						...state.semantic,
						spacing: {
							...state.semantic.spacing,
							[category]: {
								...(state.semantic.spacing[category] as Record<string, string>),
								[size]: value,
							},
						},
					},
				}));
			},

			// Component actions
			setButtonVariant: (variant: ButtonVariant, tokens: Partial<ButtonVariantTokens>) => {
				set((state) => {
					const components = state.semantic.components || defaultThemeState.semantic.components;
					const button = components?.button || defaultThemeState.semantic.components.button;
					return {
						semantic: {
							...state.semantic,
							components: {
								...components,
								button: {
									...button,
									variants: {
										...button.variants,
										[variant]: {
											...button.variants[variant],
											...tokens,
										},
									},
								},
							},
						},
					};
				});
			},

			setButtonSize: (size: ButtonSize, tokens: Partial<ButtonSizeTokens>) => {
				set((state) => {
					const components = state.semantic.components || defaultThemeState.semantic.components;
					const button = components?.button || defaultThemeState.semantic.components.button;
					return {
						semantic: {
							...state.semantic,
							components: {
								...components,
								button: {
									...button,
									sizes: {
										...button.sizes,
										[size]: {
											...button.sizes[size],
											...tokens,
										},
									},
								},
							},
						},
					};
				});
			},

			setButtonRadius: (radius: ButtonRadius) => {
				set((state) => {
					const components = state.semantic.components || defaultThemeState.semantic.components;
					const button = components?.button || defaultThemeState.semantic.components.button;
					return {
						semantic: {
							...state.semantic,
							components: {
								...components,
								button: {
									...button,
									radius,
								},
							},
						},
					};
				});
			},

			setActiveButtonVariant: (variant: ButtonVariant) => {
				set((state) => ({
					ui: { ...state.ui, activeButtonVariant: variant || "solid" },
				}));
			},

			setPrimaryButtonVariant: (variant: ButtonVariant) => {
				set((state) => {
					const components = state.semantic.components || defaultThemeState.semantic.components;
					const button = components?.button || defaultThemeState.semantic.components.button;
					return {
						semantic: {
							...state.semantic,
							components: {
								...components,
								button: {
									...button,
									primaryVariant: variant,
								},
							},
						},
					};
				});
			},

			setSecondaryButtonVariant: (variant: ButtonVariant) => {
				set((state) => {
					const components = state.semantic.components || defaultThemeState.semantic.components;
					const button = components?.button || defaultThemeState.semantic.components.button;
					return {
						semantic: {
							...state.semantic,
							components: {
								...components,
								button: {
									...button,
									secondaryVariant: variant,
								},
							},
						},
					};
				});
			},

			// Effects actions
			setBorderRadius: (size: keyof PrimitiveEffects["borderRadius"], value: string) => {
				set((state) => ({
					primitives: {
						...state.primitives,
						effects: {
							...state.primitives.effects,
							borderRadius: {
								...state.primitives.effects.borderRadius,
								[size]: value,
							},
						},
					},
				}));
			},

			setShadow: (size: keyof PrimitiveEffects["shadow"], value: ShadowValue) => {
				set((state) => ({
					primitives: {
						...state.primitives,
						effects: {
							...state.primitives.effects,
							shadow: {
								...state.primitives.effects.shadow,
								[size]: value,
							},
						},
					},
				}));
			},

			// UI actions
			setActiveTemplate: (id: string) => {
				set((state) => ({
					ui: { ...state.ui, activeTemplate: id },
				}));
			},

			setActiveTab: (tab) => {
				set((state) => ({
					ui: { ...state.ui, activeTab: tab },
				}));
			},

			toggleTray: () => {
				set((state) => ({
					ui: { ...state.ui, trayOpen: !state.ui.trayOpen },
				}));
			},

			setTrayHeight: (height: number) => {
				set((state) => ({
					ui: { ...state.ui, trayHeight: height },
				}));
			},

			// Persistence actions
			resetToDefaults: () => {
				set(defaultThemeState);
			},
		}),
		{
			name: "theme-studio-storage",
			partialize: (state) => ({
				primitives: state.primitives,
				semantic: state.semantic,
				ui: {
					activeTemplate: state.ui.activeTemplate,
					trayOpen: state.ui.trayOpen,
					trayHeight: state.ui.trayHeight,
				},
			}),
		},
	),
);

// Selector hooks for better performance
export const useAccentColor = () => useThemeStore((s) => s.semantic.accentColor);
export const usePrimitiveColors = () => useThemeStore((s) => s.primitives.colors);
export const usePrimitiveTypography = () => useThemeStore((s) => s.primitives.typography);
export const usePrimitiveSpacing = () => useThemeStore((s) => s.primitives.spacing);
export const useSpacingUnit = () => useThemeStore((s) => s.primitives.spacingUnit);
export const usePrimitiveEffects = () => useThemeStore((s) => s.primitives.effects);
export const useSemanticTypography = () => useThemeStore((s) => s.semantic.typography);
export const useSemanticSpacing = () => useThemeStore((s) => s.semantic.spacing);
export const useComponentTokens = () => useThemeStore((s) => s.semantic.components);
export const useActiveButtonVariant = () => useThemeStore((s) => s.ui.activeButtonVariant);
export const useUIState = () => useThemeStore((s) => s.ui);
