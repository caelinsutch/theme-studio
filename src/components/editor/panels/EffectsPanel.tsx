"use client";

import { useThemeStore } from "@/store/theme-store";
import type { PrimitiveEffects } from "@/types/store";

const radiusKeys = ["none", "sm", "base", "md", "lg", "xl", "2xl", "3xl", "full"] as const;
const shadowKeys = ["sm", "base", "md", "lg", "xl", "2xl"] as const;

export function EffectsPanel() {
	const effects = useThemeStore((s) => s.primitives.effects);
	const setBorderRadius = useThemeStore((s) => s.setBorderRadius);

	return (
		<div className="flex gap-8">
			{/* Border Radius */}
			<div className="flex-1">
				<h3
					className="text-sm font-semibold mb-4"
					style={{ color: "var(--color-text-primary)" }}
				>
					Border Radius
				</h3>
				<div className="grid grid-cols-3 gap-4">
					{radiusKeys.map((key) => {
						const value = effects.borderRadius[key as keyof PrimitiveEffects["borderRadius"]];
						return (
							<div
								key={key}
								className="p-3 border rounded-lg"
								style={{ borderColor: "var(--color-ui-border)" }}
							>
								<div className="flex items-center justify-center mb-3">
									<div
										className="w-16 h-16"
										style={{
											backgroundColor: "var(--color-brand-primary)",
											borderRadius: value,
										}}
									/>
								</div>
								<div
									className="text-xs font-medium text-center mb-1"
									style={{ color: "var(--color-text-primary)" }}
								>
									{key}
								</div>
								<input
									type="text"
									value={value}
									onChange={(e) =>
										setBorderRadius(
											key as keyof PrimitiveEffects["borderRadius"],
											e.target.value
										)
									}
									className="w-full px-2 py-1 text-xs border rounded text-center font-mono"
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

			{/* Shadows */}
			<div className="flex-1">
				<h3
					className="text-sm font-semibold mb-4"
					style={{ color: "var(--color-text-primary)" }}
				>
					Shadows
				</h3>
				<div className="grid grid-cols-2 gap-4">
					{shadowKeys.map((key) => {
						const shadow = effects.shadow[key as keyof PrimitiveEffects["shadow"]];
						const shadowCSS = `${shadow.offsetX} ${shadow.offsetY} ${shadow.blur} ${shadow.spread} ${shadow.color}`;
						return (
							<div
								key={key}
								className="p-4 border rounded-lg"
								style={{ borderColor: "var(--color-ui-border)" }}
							>
								<div className="flex items-center justify-center mb-3">
									<div
										className="w-20 h-20 rounded-lg"
										style={{
											backgroundColor: "var(--color-ui-surface)",
											boxShadow: shadowCSS,
										}}
									/>
								</div>
								<div
									className="text-xs font-medium text-center mb-1"
									style={{ color: "var(--color-text-primary)" }}
								>
									shadow-{key}
								</div>
								<div
									className="text-xs text-center font-mono truncate"
									style={{ color: "var(--color-text-tertiary)" }}
									title={shadowCSS}
								>
									{shadow.blur} blur
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
}
