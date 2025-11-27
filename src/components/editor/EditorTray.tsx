"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronUp, ChevronDown, RotateCcw, Download, FileCode, FileJson } from "lucide-react";
import * as Tabs from "@radix-ui/react-tabs";
import { useThemeStore } from "@/store/theme-store";
import { downloadCSS, downloadDesignTokens } from "@/lib/export-theme";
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

	const [exportMenuOpen, setExportMenuOpen] = useState(false);
	const exportMenuRef = useRef<HTMLDivElement>(null);

	// Get full state for export
	const getState = useThemeStore.getState;

	// Close menu when clicking outside
	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
				setExportMenuOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleExportCSS = () => {
		downloadCSS(getState());
		setExportMenuOpen(false);
	};

	const handleExportTokens = () => {
		downloadDesignTokens(getState());
		setExportMenuOpen(false);
	};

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
						<div className="relative" ref={exportMenuRef}>
							<button
								onClick={() => setExportMenuOpen(!exportMenuOpen)}
								className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors"
								style={{
									backgroundColor: "var(--color-brand-primary)",
									color: "var(--color-text-inverse)",
								}}
							>
								<Download size={14} />
								Export
							</button>
							{exportMenuOpen && (
								<div
									className="absolute right-0 bottom-full mb-2 w-48 rounded-lg border shadow-lg overflow-hidden"
									style={{
										backgroundColor: "var(--color-ui-surface)",
										borderColor: "var(--color-ui-border)",
									}}
								>
									<button
										onClick={handleExportCSS}
										className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-left transition-colors hover:bg-black/5"
										style={{ color: "var(--color-text-primary)" }}
									>
										<FileCode size={16} style={{ color: "var(--color-text-secondary)" }} />
										<div>
											<div className="font-medium">CSS Variables</div>
											<div className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>
												theme-variables.css
											</div>
										</div>
									</button>
									<button
										onClick={handleExportTokens}
										className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-left transition-colors hover:bg-black/5 border-t"
										style={{ color: "var(--color-text-primary)", borderColor: "var(--color-ui-border)" }}
									>
										<FileJson size={16} style={{ color: "var(--color-text-secondary)" }} />
										<div>
											<div className="font-medium">Design Tokens</div>
											<div className="text-xs" style={{ color: "var(--color-text-tertiary)" }}>
												design-tokens.json
											</div>
										</div>
									</button>
								</div>
							)}
						</div>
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
