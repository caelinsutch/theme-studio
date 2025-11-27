"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/store/theme-store";
import { FontPicker } from "@/components/controls/FontPicker";
import { loadGoogleFont } from "@/lib/google-fonts";

const fontSizeLabels = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"] as const;

const semanticFontSizes = [
	{ key: "heading-1", label: "Heading 1" },
	{ key: "heading-2", label: "Heading 2" },
	{ key: "heading-3", label: "Heading 3" },
	{ key: "heading-4", label: "Heading 4" },
	{ key: "body", label: "Body" },
	{ key: "body-lg", label: "Body Large" },
	{ key: "body-sm", label: "Body Small" },
	{ key: "ui", label: "UI" },
	{ key: "ui-sm", label: "UI Small" },
] as const;

const fontStackOptions = [
	{ value: "sans", label: "Sans-Serif" },
	{ value: "serif", label: "Serif" },
	{ value: "mono", label: "Monospace" },
] as const;

const defaultSemanticTypography = {
	fontFamily: { heading: "sans" as const, body: "sans" as const, ui: "sans" as const },
	fontSize: {
		"heading-1": "3rem",
		"heading-2": "1.875rem",
		"heading-3": "1.25rem",
		"heading-4": "1.125rem",
		body: "1rem",
		"body-lg": "1.125rem",
		"body-sm": "0.875rem",
		ui: "0.875rem",
		"ui-sm": "0.75rem",
	},
};

export function TypographyPanel() {
	const typography = useThemeStore((s) => s.primitives.typography);
	const rawSemanticTypography = useThemeStore((s) => s.semantic.typography);
	const semanticTypography = rawSemanticTypography || defaultSemanticTypography;
	const setFontFamily = useThemeStore((s) => s.setFontFamily);
	const setFontSize = useThemeStore((s) => s.setFontSize);
	const setSemanticFontFamily = useThemeStore((s) => s.setSemanticFontFamily);
	const setSemanticFontSize = useThemeStore((s) => s.setSemanticFontSize);

	const currentSansFont = typography.fontFamily.sans[0] || "Inter";
	const currentSerifFont = typography.fontFamily.serif?.[0] || "Georgia";
	const currentMonoFont = typography.fontFamily.mono[0] || "JetBrains Mono";

	// Load current fonts on mount
	useEffect(() => {
		loadGoogleFont(currentSansFont);
		loadGoogleFont(currentSerifFont);
		loadGoogleFont(currentMonoFont);
	}, [currentSansFont, currentSerifFont, currentMonoFont]);

	return (
		<div className="flex gap-8 overflow-x-auto">
			{/* Font Family Selection */}
			<div className="w-64 shrink-0 space-y-4">
				<h3
					className="text-sm font-semibold mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					Font Stacks
				</h3>
				<FontPicker
					label="Sans-Serif"
					value={currentSansFont}
					onChange={(families) => setFontFamily("sans", families)}
					type="sans"
				/>

				<FontPicker
					label="Serif"
					value={currentSerifFont}
					onChange={(families) => setFontFamily("serif", families)}
					type="sans"
				/>

				<FontPicker
					label="Monospace"
					value={currentMonoFont}
					onChange={(families) => setFontFamily("mono", families)}
					type="mono"
				/>
			</div>

			{/* Semantic Font Mappings */}
			<div className="w-64 shrink-0">
				<h3
					className="text-sm font-semibold mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					Semantic Fonts
				</h3>
				<div className="space-y-3">
					{(["heading", "body", "ui"] as const).map((role) => (
						<div
							key={role}
							className="p-3 rounded border"
							style={{ borderColor: "var(--color-ui-border)" }}
						>
							<label
								className="block text-xs font-medium mb-2 capitalize"
								style={{ color: "var(--color-text-secondary)" }}
							>
								{role === "ui" ? "UI Elements" : role}
							</label>
							<select
								value={semanticTypography.fontFamily[role]}
								onChange={(e) =>
									setSemanticFontFamily(role, e.target.value as "sans" | "serif" | "mono")
								}
								className="w-full px-2 py-1.5 text-sm border rounded"
								style={{
									borderColor: "var(--color-ui-border)",
									backgroundColor: "var(--color-ui-background)",
									color: "var(--color-text-primary)",
								}}
							>
								{fontStackOptions.map((opt) => (
									<option key={opt.value} value={opt.value}>
										{opt.label}
									</option>
								))}
							</select>
							<div
								className="mt-2 text-sm truncate"
								style={{
									fontFamily:
										semanticTypography.fontFamily[role] === "sans"
											? `"${currentSansFont}", sans-serif`
											: semanticTypography.fontFamily[role] === "serif"
												? `"${currentSerifFont}", serif`
												: `"${currentMonoFont}", monospace`,
									color: "var(--color-text-primary)",
								}}
							>
								The quick brown fox
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Semantic Font Sizes */}
			<div className="w-80 shrink-0">
				<h3
					className="text-sm font-semibold mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					Semantic Sizes
				</h3>
				<div className="space-y-2">
					{semanticFontSizes.map(({ key, label }) => (
						<div
							key={key}
							className="flex items-center gap-3 p-2 rounded border"
							style={{ borderColor: "var(--color-ui-border)" }}
						>
							<div
								className="w-24 text-xs font-mono shrink-0"
								style={{ color: "var(--color-text-tertiary)" }}
							>
								{label}
							</div>
							<div
								className="flex-1 truncate"
								style={{
									fontSize: semanticTypography.fontSize[key],
									fontFamily: `"${currentSansFont}", sans-serif`,
									color: "var(--color-text-primary)",
									lineHeight: 1.2,
								}}
							>
								Aa
							</div>
							<input
								type="text"
								value={semanticTypography.fontSize[key]}
								onChange={(e) => setSemanticFontSize(key, e.target.value)}
								className="w-20 px-2 py-1 text-xs border rounded text-right font-mono"
								style={{
									borderColor: "var(--color-ui-border)",
									backgroundColor: "var(--color-ui-background)",
									color: "var(--color-text-primary)",
								}}
							/>
						</div>
					))}
				</div>
			</div>

			{/* Primitive Font Scale (collapsed) */}
			<div className="flex-1 min-w-64">
				<h3
					className="text-sm font-semibold mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					Primitive Scale
				</h3>
				<div className="space-y-1">
					{fontSizeLabels.map((size) => (
						<div
							key={size}
							className="flex items-center gap-3 p-1.5 rounded border"
							style={{ borderColor: "var(--color-ui-border)" }}
						>
							<div
								className="w-10 text-xs font-mono"
								style={{ color: "var(--color-text-tertiary)" }}
							>
								{size}
							</div>
							<div
								className="flex-1 truncate"
								style={{
									fontSize: typography.fontSize[size],
									fontFamily: `"${currentSansFont}", sans-serif`,
									color: "var(--color-text-primary)",
								}}
							>
								Aa
							</div>
							<input
								type="text"
								value={typography.fontSize[size]}
								onChange={(e) => setFontSize(size, e.target.value)}
								className="w-20 px-2 py-1 text-xs border rounded text-right font-mono"
								style={{
									borderColor: "var(--color-ui-border)",
									backgroundColor: "var(--color-ui-background)",
									color: "var(--color-text-primary)",
								}}
							/>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
