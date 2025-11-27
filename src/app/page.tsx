"use client";

import { EditorTray } from "@/components/editor/EditorTray";
import { PreviewArea } from "@/components/preview/PreviewArea";
import { useThemeStore } from "@/store/theme-store";

export default function ThemeStudioPage() {
	const trayOpen = useThemeStore((s) => s.ui.trayOpen);
	const trayHeight = useThemeStore((s) => s.ui.trayHeight);

	return (
		<div className="flex flex-col h-screen overflow-hidden">
			{/* Preview Area */}
			<div
				className="flex-1 overflow-auto"
				style={{
					paddingBottom: trayOpen ? `${trayHeight}px` : "48px",
				}}
			>
				<PreviewArea />
			</div>

			{/* Editor Tray */}
			<EditorTray />
		</div>
	);
}
