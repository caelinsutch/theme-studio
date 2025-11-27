"use client";

import { useThemeStore } from "@/store/theme-store";
import type { PrimitiveSpacing, SemanticSpacing } from "@/types/store";

const spacingKeys = ["0", "1", "2", "3", "4", "5", "6", "8", "10", "12", "16", "20", "24"] as const;

const semanticSpacingConfig = {
	ui: {
		label: "UI Spacing",
		description: "Padding and margins for UI components",
		sizes: ["xs", "sm", "md", "lg", "xl"] as const,
	},
	section: {
		label: "Section Spacing",
		description: "Vertical padding for page sections",
		sizes: ["sm", "md", "lg"] as const,
	},
	gap: {
		label: "Gap Spacing",
		description: "Gaps between elements in flex/grid layouts",
		sizes: ["xs", "sm", "md", "lg"] as const,
	},
} as const;

const defaultSemanticSpacing = {
	ui: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px" },
	section: { sm: "48px", md: "64px", lg: "96px" },
	gap: { xs: "4px", sm: "8px", md: "16px", lg: "32px" },
};

export function SpacingPanel() {
	const spacing = useThemeStore((s) => s.primitives.spacing);
	const rawSemanticSpacing = useThemeStore((s) => s.semantic.spacing);
	const semanticSpacing = rawSemanticSpacing || defaultSemanticSpacing;
	const spacingUnit = useThemeStore((s) => s.primitives.spacingUnit);
	const setSpacingValue = useThemeStore((s) => s.setSpacingValue);
	const setSpacingUnit = useThemeStore((s) => s.setSpacingUnit);
	const setSemanticSpacing = useThemeStore((s) => s.setSemanticSpacing);

	return (
		<div className="flex gap-8 overflow-x-auto">
			{/* Base Spacing Unit */}
			<div className="w-64 shrink-0">
				<h3
					className="text-sm font-semibold mb-2"
					style={{ color: "var(--color-text-primary)" }}
				>
					Base Unit
				</h3>
				<p
					className="text-xs mb-3"
					style={{ color: "var(--color-text-secondary)" }}
				>
					Tailwind multiplier for spacing utilities
				</p>
				<div
					className="flex items-center gap-4 p-3 rounded border"
					style={{ borderColor: "var(--color-ui-border)" }}
				>
					<label
						className="text-xs font-mono"
						style={{ color: "var(--color-text-tertiary)" }}
					>
						--spacing
					</label>
					<input
						type="text"
						value={spacingUnit}
						onChange={(e) => setSpacingUnit(e.target.value)}
						className="w-20 px-2 py-1 text-sm border rounded font-mono"
						style={{
							borderColor: "var(--color-ui-border)",
							backgroundColor: "var(--color-ui-background)",
							color: "var(--color-text-primary)",
						}}
					/>
				</div>

				{/* Semantic Spacing Sections */}
				<div className="mt-6 space-y-4">
					{(Object.keys(semanticSpacingConfig) as (keyof typeof semanticSpacingConfig)[]).map(
						(category) => {
							const config = semanticSpacingConfig[category];
							return (
								<div key={category}>
									<h4
										className="text-sm font-semibold mb-1"
										style={{ color: "var(--color-text-primary)" }}
									>
										{config.label}
									</h4>
									<p
										className="text-xs mb-2"
										style={{ color: "var(--color-text-tertiary)" }}
									>
										{config.description}
									</p>
									<div className="space-y-1">
										{config.sizes.map((size) => {
											const value = (semanticSpacing[category] as Record<string, string>)[size];
											const numericValue = parseInt(value) || 0;
											return (
												<div
													key={size}
													className="flex items-center gap-2 p-1.5 rounded border"
													style={{ borderColor: "var(--color-ui-border)" }}
												>
													<div
														className="w-8 text-xs font-mono"
														style={{ color: "var(--color-text-tertiary)" }}
													>
														{size}
													</div>
													<div className="flex-1 h-4 flex items-center">
														<div
															className="h-full rounded"
															style={{
																width: `${Math.min(numericValue, 100)}px`,
																backgroundColor: "var(--color-brand-primary)",
																minWidth: "2px",
															}}
														/>
													</div>
													<input
														type="text"
														value={value}
														onChange={(e) =>
															setSemanticSpacing(category, size, e.target.value)
														}
														className="w-16 px-2 py-0.5 text-xs border rounded text-right font-mono"
														style={{
															borderColor: "var(--color-ui-border)",
															backgroundColor: "var(--color-ui-background)",
															color: "var(--color-text-primary)",
														}}
													/>
												</div>
											);
										})}
									</div>
								</div>
							);
						},
					)}
				</div>
			</div>

			{/* Primitive Spacing Scale */}
			<div className="flex-1 min-w-80">
				<h3
					className="text-sm font-semibold mb-4"
					style={{ color: "var(--color-text-primary)" }}
				>
					Primitive Scale
				</h3>

				<div className="space-y-2">
					{spacingKeys.map((key) => {
						const value = spacing[key as keyof PrimitiveSpacing];
						const numericValue = parseInt(value) || 0;

						return (
							<div
								key={key}
								className="flex items-center gap-4 p-2 rounded border"
								style={{ borderColor: "var(--color-ui-border)" }}
							>
								<div
									className="w-8 text-xs font-mono"
									style={{ color: "var(--color-text-tertiary)" }}
								>
									{key}
								</div>

								{/* Visual bar */}
								<div className="flex-1 h-6 flex items-center">
									<div
										className="h-full rounded"
										style={{
											width: `${Math.min(numericValue, 200)}px`,
											backgroundColor: "var(--color-brand-primary)",
											minWidth: key === "0" ? "2px" : undefined,
											opacity: key === "0" ? 0.3 : 1,
										}}
									/>
								</div>

								{/* Value input */}
								<input
									type="text"
									value={value}
									onChange={(e) =>
										setSpacingValue(key as keyof PrimitiveSpacing, e.target.value)
									}
									className="w-20 px-2 py-1 text-xs border rounded text-right font-mono"
									style={{
										borderColor: "var(--color-ui-border)",
										backgroundColor: "var(--color-ui-background)",
										color: "var(--color-text-primary)",
									}}
								/>
							</div>
						);
					})}
				</div>
			</div>

			{/* How it works info */}
			<div className="w-64 shrink-0">
				<div
					className="p-4 rounded-lg"
					style={{ backgroundColor: "var(--color-ui-background-subtle)" }}
				>
					<h4
						className="text-sm font-semibold mb-2"
						style={{ color: "var(--color-text-primary)" }}
					>
						Semantic Tokens
					</h4>
					<p
						className="text-xs mb-3"
						style={{ color: "var(--color-text-secondary)" }}
					>
						Use semantic classes in your components:
					</p>
					<div
						className="text-xs font-mono space-y-1"
						style={{ color: "var(--color-text-tertiary)" }}
					>
						<div>p-ui-sm → {semanticSpacing.ui?.sm || "8px"}</div>
						<div>py-section-lg → {semanticSpacing.section?.lg || "96px"}</div>
						<div>gap-gap-md → {semanticSpacing.gap?.md || "16px"}</div>
					</div>
				</div>

				<div
					className="mt-4 p-4 rounded-lg"
					style={{ backgroundColor: "var(--color-ui-background-subtle)" }}
				>
					<h4
						className="text-sm font-semibold mb-2"
						style={{ color: "var(--color-text-primary)" }}
					>
						Base Unit
					</h4>
					<p
						className="text-xs"
						style={{ color: "var(--color-text-secondary)" }}
					>
						Tailwind v4 calculates spacing using the base unit. With --spacing: {spacingUnit},
						the class p-6 = calc({spacingUnit} × 6).
					</p>
				</div>
			</div>
		</div>
	);
}
