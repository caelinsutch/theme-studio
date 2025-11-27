"use client";

import { useThemeStore } from "@/store/theme-store";
import type { ButtonVariant, ButtonRadius } from "@/types/store";
import { defaultComponentTokens } from "@/store/defaults";

const buttonVariants: { value: ButtonVariant; label: string; description: string }[] = [
	{ value: "solid", label: "Solid", description: "Filled background, high emphasis" },
	{ value: "outline", label: "Outline", description: "Border only, medium emphasis" },
	{ value: "ghost", label: "Ghost", description: "No background, low emphasis" },
	{ value: "glass", label: "Glass", description: "Glassmorphism with blur" },
	{ value: "soft", label: "Soft", description: "Subtle tinted background" },
];

const radiusOptions: { value: ButtonRadius; label: string }[] = [
	{ value: "none", label: "None" },
	{ value: "sm", label: "Small" },
	{ value: "md", label: "Medium" },
	{ value: "lg", label: "Large" },
	{ value: "full", label: "Full" },
];

export function ComponentsPanel() {
	const rawComponents = useThemeStore((s) => s.semantic.components);
	const components = rawComponents || defaultComponentTokens;
	const activeVariant = useThemeStore((s) => s.ui.activeButtonVariant) || "solid";
	const setActiveButtonVariant = useThemeStore((s) => s.setActiveButtonVariant);
	const setButtonRadius = useThemeStore((s) => s.setButtonRadius);

	const buttonConfig = components?.button || defaultComponentTokens.button;
	const currentRadius = buttonConfig?.radius || "md";

	return (
		<div className="flex gap-8 overflow-x-auto">
			{/* Variant Selection */}
			<div className="w-64 shrink-0">
				<h3
					className="text-sm font-semibold mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					Button Variants
				</h3>
				<div className="space-y-2">
					{buttonVariants.map((variant) => (
						<button
							key={variant.value}
							onClick={() => setActiveButtonVariant(variant.value)}
							className={`w-full p-3 rounded-lg border text-left transition-all ${
								activeVariant === variant.value ? "ring-2 ring-offset-2" : ""
							}`}
							style={{
								borderColor:
									activeVariant === variant.value
										? "var(--color-brand-primary)"
										: "var(--color-ui-border)",
								backgroundColor:
									activeVariant === variant.value
										? "var(--color-ui-background-subtle)"
										: "var(--color-ui-background)",
								// @ts-expect-error CSS custom property
								"--tw-ring-color": "var(--color-brand-primary)",
							}}
						>
							<div
								className="text-sm font-medium"
								style={{ color: "var(--color-text-primary)" }}
							>
								{variant.label}
							</div>
							<div
								className="text-xs mt-0.5"
								style={{ color: "var(--color-text-tertiary)" }}
							>
								{variant.description}
							</div>
						</button>
					))}
				</div>

				{/* Radius Selection */}
				<h3
					className="text-sm font-semibold mt-6 mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					Border Radius
				</h3>
				<div className="flex gap-1">
					{radiusOptions.map((opt) => (
						<button
							key={opt.value}
							onClick={() => setButtonRadius(opt.value)}
							className={`flex-1 px-2 py-1.5 text-xs font-medium rounded border transition-all ${
								currentRadius === opt.value ? "" : ""
							}`}
							style={{
								borderColor:
									currentRadius === opt.value
										? "var(--color-brand-primary)"
										: "var(--color-ui-border)",
								backgroundColor:
									currentRadius === opt.value
										? "var(--color-brand-primary)"
										: "var(--color-ui-background)",
								color:
									currentRadius === opt.value
										? "var(--color-text-inverse)"
										: "var(--color-text-secondary)",
							}}
						>
							{opt.label}
						</button>
					))}
				</div>
			</div>

			{/* Preview */}
			<div className="w-80 shrink-0">
				<h3
					className="text-sm font-semibold mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					Preview
				</h3>
				<div
					className="p-6 rounded-lg"
					style={{
						backgroundColor:
							activeVariant === "glass"
								? "var(--color-brand-primary)"
								: "var(--color-ui-background-subtle)",
					}}
				>
					<div className="flex flex-wrap gap-3">
						{(["sm", "md", "lg"] as const).map((size) => (
							<ButtonPreview
								key={size}
								variant={activeVariant}
								size={size}
								radius={currentRadius}
								components={buttonConfig}
							/>
						))}
					</div>
					<div className="flex flex-wrap gap-3 mt-4">
						{buttonVariants.map((v) => (
							<ButtonPreview
								key={v.value}
								variant={v.value}
								size="md"
								radius={currentRadius}
								components={buttonConfig}
								label={v.label}
							/>
						))}
					</div>
				</div>

				{/* W3C Token Info */}
				<div
					className="mt-4 p-4 rounded-lg"
					style={{ backgroundColor: "var(--color-ui-background-subtle)" }}
				>
					<h4
						className="text-sm font-semibold mb-2"
						style={{ color: "var(--color-text-primary)" }}
					>
						W3C Design Token Format
					</h4>
					<pre
						className="text-xs font-mono overflow-x-auto"
						style={{ color: "var(--color-text-secondary)" }}
					>
						{JSON.stringify(
							{
								button: {
									[activeVariant]: buttonConfig?.variants?.[activeVariant] || {},
								},
							},
							null,
							2,
						)}
					</pre>
				</div>
			</div>

			{/* Token Editor */}
			<div className="flex-1 min-w-80">
				<h3
					className="text-sm font-semibold mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					{activeVariant.charAt(0).toUpperCase() + activeVariant.slice(1)} Variant Tokens
				</h3>
				<VariantTokenEditor
					variant={activeVariant}
					tokens={buttonConfig?.variants?.[activeVariant]}
				/>
			</div>
		</div>
	);
}

function ButtonPreview({
	variant,
	size,
	radius,
	components,
	label,
}: {
	variant: ButtonVariant;
	size: "sm" | "md" | "lg";
	radius: ButtonRadius;
	components: typeof defaultComponentTokens.button;
	label?: string;
}) {
	const variantTokens = components?.variants?.[variant] || defaultComponentTokens.button.variants[variant];
	const sizeTokens = components?.sizes?.[size] || defaultComponentTokens.button.sizes[size];

	const radiusMap: Record<ButtonRadius, string> = {
		none: "0",
		sm: "var(--radius-sm)",
		md: "var(--radius-md)",
		lg: "var(--radius-lg)",
		full: "9999px",
	};

	const resolveToken = (token: { $value: string } | undefined, fallback: string) => {
		if (!token) return fallback;
		const value = token.$value;
		// Simple reference resolution
		if (value.startsWith("{") && value.endsWith("}")) {
			const ref = value.slice(1, -1);
			// Map common references to CSS variables
			const refMap: Record<string, string> = {
				"color.brand.primary": "var(--color-brand-primary)",
				"color.brand.primary.hover": "var(--color-brand-primary-hover)",
				"color.text.inverse": "var(--color-text-inverse)",
				"color.text.primary": "var(--color-text-primary)",
				"color.ui.background.muted": "var(--color-ui-background-muted)",
				"color.status.info.bg": "var(--color-status-info-bg)",
				"shadow.sm": "var(--shadow-sm)",
				"shadow.md": "var(--shadow-md)",
				"shadow.lg": "var(--shadow-lg)",
				"shadow.xl": "var(--shadow-xl)",
			};
			return refMap[ref] || fallback;
		}
		return value;
	};

	const paddingMap = { sm: "6px 12px", md: "8px 16px", lg: "10px 20px" };

	return (
		<button
			className="font-medium transition-all"
			style={{
				padding: paddingMap[size],
				fontSize: size === "sm" ? "0.75rem" : size === "lg" ? "1rem" : "0.875rem",
				backgroundColor: resolveToken(variantTokens?.background, "var(--color-brand-primary)"),
				color: resolveToken(variantTokens?.text, "var(--color-text-inverse)"),
				border: `1px solid ${resolveToken(variantTokens?.border, "transparent")}`,
				borderRadius: radiusMap[radius],
				boxShadow: resolveToken(variantTokens?.shadow, "none"),
				backdropFilter: variantTokens?.backdropFilter?.$value || undefined,
			}}
		>
			{label || `${size.toUpperCase()}`}
		</button>
	);
}

function VariantTokenEditor({
	variant,
	tokens,
}: {
	variant: ButtonVariant;
	tokens: typeof defaultComponentTokens.button.variants.solid | undefined;
}) {
	const setButtonVariant = useThemeStore((s) => s.setButtonVariant);
	const fallbackTokens = defaultComponentTokens.button.variants[variant];
	const currentTokens = tokens || fallbackTokens;

	const tokenFields = [
		{ key: "background", label: "Background" },
		{ key: "backgroundHover", label: "Background (Hover)" },
		{ key: "border", label: "Border" },
		{ key: "borderHover", label: "Border (Hover)" },
		{ key: "text", label: "Text" },
		{ key: "textHover", label: "Text (Hover)" },
		{ key: "shadow", label: "Shadow" },
		{ key: "shadowHover", label: "Shadow (Hover)" },
	] as const;

	return (
		<div className="space-y-2">
			{tokenFields.map(({ key, label }) => {
				const token = currentTokens[key as keyof typeof currentTokens];
				const value = token && typeof token === "object" && "$value" in token ? token.$value : "";
				return (
					<div
						key={key}
						className="flex items-center gap-3 p-2 rounded border"
						style={{ borderColor: "var(--color-ui-border)" }}
					>
						<div
							className="w-32 text-xs font-medium shrink-0"
							style={{ color: "var(--color-text-secondary)" }}
						>
							{label}
						</div>
						<input
							type="text"
							value={value}
							onChange={(e) =>
								setButtonVariant(variant, {
									[key]: {
										$value: e.target.value,
										$type: key.includes("shadow") ? "shadow" : "color",
									},
								})
							}
							className="flex-1 px-2 py-1 text-xs border rounded font-mono"
							style={{
								borderColor: "var(--color-ui-border)",
								backgroundColor: "var(--color-ui-background)",
								color: "var(--color-text-primary)",
							}}
							placeholder="{color.brand.primary}"
						/>
					</div>
				);
			})}
			{variant === "glass" && (
				<div
					className="flex items-center gap-3 p-2 rounded border"
					style={{ borderColor: "var(--color-ui-border)" }}
				>
					<div
						className="w-32 text-xs font-medium shrink-0"
						style={{ color: "var(--color-text-secondary)" }}
					>
						Backdrop Filter
					</div>
					<input
						type="text"
						value={currentTokens.backdropFilter?.$value || "blur(12px)"}
						onChange={(e) =>
							setButtonVariant(variant, {
								backdropFilter: { $value: e.target.value, $type: "dimension" },
							})
						}
						className="flex-1 px-2 py-1 text-xs border rounded font-mono"
						style={{
							borderColor: "var(--color-ui-border)",
							backgroundColor: "var(--color-ui-background)",
							color: "var(--color-text-primary)",
						}}
						placeholder="blur(12px)"
					/>
				</div>
			)}
		</div>
	);
}
