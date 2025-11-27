"use client";

import { ChevronUp, ChevronDown, RotateCcw, Download } from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import { useThemeStore } from "@/store/theme-store";
import { ColorPanel } from "./panels/ColorPanel";
import { TypographyPanel } from "./panels/TypographyPanel";
import { SpacingPanel } from "./panels/SpacingPanel";
import { EffectsPanel } from "./panels/EffectsPanel";
import { ComponentsPanel } from "./panels/ComponentsPanel";

export function EditorTray() {
	const trayOpen = useThemeStore((s) => s.ui.trayOpen);
	const trayHeight = useThemeStore((s) => s.ui.trayHeight);
	const activeTab = useThemeStore((s) => s.ui.activeTab);
	const toggleTray = useThemeStore((s) => s.toggleTray);
	const setActiveTab = useThemeStore((s) => s.setActiveTab);
	const resetToDefaults = useThemeStore((s) => s.resetToDefaults);

	return (
		<div
			className="fixed bottom-0 left-0 right-0 border-t shadow-lg"
			style={{
				backgroundColor: "var(--color-ui-surface)",
				borderColor: "var(--color-ui-border)",
				height: trayOpen ? `${trayHeight}px` : "48px",
				transition: "height 0.2s ease-out",
			}}
		>
			<Tabs.Root
				value={activeTab}
				onValueChange={(v) => setActiveTab(v as typeof activeTab)}
				className="h-full flex flex-col"
			>
				{/* Header */}
				<div
					className="flex items-center justify-between px-4 h-12 border-b shrink-0"
					style={{ borderColor: "var(--color-ui-border)" }}
				>
					<div className="flex items-center gap-2">
						<button
							onClick={toggleTray}
							className="p-1.5 rounded-md transition-colors hover:bg-black/5"
							style={{ color: "var(--color-text-secondary)" }}
						>
							{trayOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
						</button>
						<Tabs.List className="flex gap-1">
							{[
								{ value: "colors", label: "Colors" },
								{ value: "typography", label: "Typography" },
								{ value: "spacing", label: "Spacing" },
								{ value: "effects", label: "Effects" },
								{ value: "components", label: "Components" },
							].map((tab) => (
								<Tabs.Trigger
									key={tab.value}
									value={tab.value}
									className="px-3 py-1.5 text-sm font-medium rounded-md transition-colors data-[state=active]:bg-black/5"
									style={{
										color:
											activeTab === tab.value
												? "var(--color-text-primary)"
												: "var(--color-text-secondary)",
									}}
								>
									{tab.label}
								</Tabs.Trigger>
							))}
						</Tabs.List>
					</div>
					<div className="flex items-center gap-2">
						<button
							onClick={resetToDefaults}
							className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors hover:bg-black/5"
							style={{ color: "var(--color-text-secondary)" }}
						>
							<RotateCcw size={14} />
							Reset
						</button>
						<button
							className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors"
							style={{
								backgroundColor: "var(--color-brand-primary)",
								color: "var(--color-text-inverse)",
							}}
						>
							<Download size={14} />
							Export
						</button>
					</div>
				</div>

				{/* Content */}
				{trayOpen && (
					<div className="flex-1 overflow-auto p-4">
						<Tabs.Content value="colors" className="h-full">
							<ColorPanel />
						</Tabs.Content>
						<Tabs.Content value="typography" className="h-full">
							<TypographyPanel />
						</Tabs.Content>
						<Tabs.Content value="spacing" className="h-full">
							<SpacingPanel />
						</Tabs.Content>
						<Tabs.Content value="effects" className="h-full">
							<EffectsPanel />
						</Tabs.Content>
						<Tabs.Content value="components" className="h-full">
							<ComponentsPanel />
						</Tabs.Content>
					</div>
				)}
			</Tabs.Root>
		</div>
	);
}
