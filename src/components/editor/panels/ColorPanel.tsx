"use client";

import { useState } from "react";
import * as RadioGroup from "@radix-ui/react-radio-group";
import * as Popover from "@radix-ui/react-popover";
import { Pipette } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";
import { accentPresets } from "@/store/defaults";
import type { AccentColor, ColorScale } from "@/types/store";

const shadeLabels = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"] as const;

export function ColorPanel() {
	const accentColor = useThemeStore((s) => s.semantic.accentColor);
	const customAccentBase = useThemeStore((s) => s.semantic.customAccentBase);
	const customAccentScale = useThemeStore((s) => s.semantic.customAccentScale);
	const colors = useThemeStore((s) => s.primitives.colors);
	const setAccentColor = useThemeStore((s) => s.setAccentColor);
	const setCustomAccentBase = useThemeStore((s) => s.setCustomAccentBase);

	const [customColor, setCustomColor] = useState(customAccentBase || "#6366f1");
	const [pickerOpen, setPickerOpen] = useState(false);

	// Get the current accent scale for preview
	const getAccentScale = (): ColorScale => {
		if (accentColor === "custom" && customAccentScale) {
			return customAccentScale;
		}
		return colors[accentColor as keyof typeof colors] as ColorScale;
	};

	const accentScale = getAccentScale();

	return (
		<div className="flex gap-8">
			{/* Left side - Accent selection */}
			<div className="w-64 shrink-0">
				<h3
					className="text-sm font-semibold mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					Accent Color
				</h3>
				<RadioGroup.Root
					value={accentColor}
					onValueChange={(v) => setAccentColor(v as AccentColor)}
					className="space-y-2"
				>
					{Object.entries(accentPresets).map(([key, preset]) => (
						<RadioGroup.Item
							key={key}
							value={key}
							className="flex items-center gap-3 w-full p-2 rounded-md transition-colors hover:bg-black/5 data-[state=checked]:bg-black/5"
						>
							<div
								className="w-6 h-6 rounded-md border"
								style={{
									backgroundColor: preset.color,
									borderColor: "var(--color-ui-border)",
								}}
							/>
							<span
								className="text-sm"
								style={{ color: "var(--color-text-primary)" }}
							>
								{preset.name}
							</span>
							<RadioGroup.Indicator className="ml-auto w-2 h-2 rounded-full bg-current" />
						</RadioGroup.Item>
					))}

					{/* Custom color option */}
					<div className="pt-2 border-t" style={{ borderColor: "var(--color-ui-border)" }}>
						<RadioGroup.Item
							value="custom"
							className="flex items-center gap-3 w-full p-2 rounded-md transition-colors hover:bg-black/5 data-[state=checked]:bg-black/5"
						>
							<div
								className="w-6 h-6 rounded-md border flex items-center justify-center"
								style={{
									backgroundColor: customAccentBase || customColor,
									borderColor: "var(--color-ui-border)",
								}}
							>
								<Pipette size={12} className="text-white mix-blend-difference" />
							</div>
							<span
								className="text-sm"
								style={{ color: "var(--color-text-primary)" }}
							>
								Custom
							</span>
							<RadioGroup.Indicator className="ml-auto w-2 h-2 rounded-full bg-current" />
						</RadioGroup.Item>
					</div>
				</RadioGroup.Root>

				{/* Custom color picker - shown when custom is selected */}
				{accentColor === "custom" && (
					<div className="mt-3 p-3 rounded-lg border" style={{ borderColor: "var(--color-ui-border)" }}>
						<div
							className="text-xs font-medium mb-2"
							style={{ color: "var(--color-text-tertiary)" }}
						>
							Custom Color
						</div>
						<Popover.Root open={pickerOpen} onOpenChange={setPickerOpen}>
							<Popover.Trigger asChild>
								<button
									className="w-full h-10 rounded-md border flex items-center justify-center gap-2 text-sm transition-colors hover:border-gray-400"
									style={{
										backgroundColor: customAccentBase || customColor,
										borderColor: "var(--color-ui-border)",
										color: "#fff",
										textShadow: "0 1px 2px rgba(0,0,0,0.3)",
									}}
								>
									<Pipette size={14} />
									{customAccentBase || customColor}
								</button>
							</Popover.Trigger>
							<Popover.Portal>
								<Popover.Content
									className="p-3 rounded-lg shadow-lg border z-50"
									style={{
										backgroundColor: "var(--color-ui-surface)",
										borderColor: "var(--color-ui-border)",
									}}
									sideOffset={5}
								>
									<div className="space-y-3">
										<input
											type="color"
											value={customColor}
											onChange={(e) => setCustomColor(e.target.value)}
											className="w-full h-32 cursor-pointer rounded"
										/>
										<div className="flex gap-2">
											<input
												type="text"
												value={customColor}
												onChange={(e) => setCustomColor(e.target.value)}
												className="flex-1 px-2 py-1 text-sm border rounded"
												style={{
													borderColor: "var(--color-ui-border)",
													backgroundColor: "var(--color-ui-background)",
													color: "var(--color-text-primary)",
												}}
											/>
											<button
												onClick={() => {
													setCustomAccentBase(customColor);
													setPickerOpen(false);
												}}
												className="px-3 py-1 text-sm font-medium rounded"
												style={{
													backgroundColor: "var(--color-brand-primary)",
													color: "var(--color-text-inverse)",
												}}
											>
												Apply
											</button>
										</div>
									</div>
								</Popover.Content>
							</Popover.Portal>
						</Popover.Root>
					</div>
				)}
			</div>

			{/* Right side - Scale preview */}
			<div className="flex-1">
				<h3
					className="text-sm font-semibold mb-3"
					style={{ color: "var(--color-text-primary)" }}
				>
					Color Scale Preview
				</h3>
				<div className="flex gap-1">
					{shadeLabels.map((shade) => (
						<div key={shade} className="flex-1">
							<div
								className="h-12 rounded-md mb-1"
								style={{ backgroundColor: accentScale?.[shade] || "#000" }}
							/>
							<div
								className="text-xs text-center"
								style={{ color: "var(--color-text-tertiary)" }}
							>
								{shade}
							</div>
						</div>
					))}
				</div>

				{/* Semantic color preview */}
				<div className="mt-6">
					<h4
						className="text-sm font-semibold mb-3"
						style={{ color: "var(--color-text-primary)" }}
					>
						Semantic Mapping
					</h4>
					<div className="grid grid-cols-3 gap-4">
						{[
							{ name: "Brand Primary", shade: "600" },
							{ name: "Hover", shade: "700" },
							{ name: "Active", shade: "800" },
						].map((item) => (
							<div
								key={item.name}
								className="p-3 rounded-md border"
								style={{ borderColor: "var(--color-ui-border)" }}
							>
								<div
									className="w-full h-8 rounded mb-2"
									style={{ backgroundColor: accentScale?.[item.shade as keyof ColorScale] }}
								/>
								<div
									className="text-xs font-medium"
									style={{ color: "var(--color-text-primary)" }}
								>
									{item.name}
								</div>
								<div
									className="text-xs"
									style={{ color: "var(--color-text-tertiary)" }}
								>
									{item.shade}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
