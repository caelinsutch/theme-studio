"use client";

import { useEffect, useRef } from "react";
import { generateCSSVariables } from "@/lib/css-generator";
import { useThemeStore } from "@/store/theme-store";

const STYLE_ID = "theme-studio-overrides";

/**
 * Hook that injects CSS variables into the document based on the current theme state.
 * This enables real-time preview of theme changes.
 */
export function useCSSInjection() {
	const styleRef = useRef<HTMLStyleElement | null>(null);

	// Subscribe to relevant state changes
	const primitives = useThemeStore((state) => state.primitives);
	const semantic = useThemeStore((state) => state.semantic);

	// Create style element on mount
	useEffect(() => {
		let styleEl = document.getElementById(STYLE_ID) as HTMLStyleElement | null;

		if (!styleEl) {
			styleEl = document.createElement("style");
			styleEl.id = STYLE_ID;
			document.head.appendChild(styleEl);
		}

		styleRef.current = styleEl;

		return () => {
			// Cleanup on unmount
			if (styleRef.current?.parentNode) {
				styleRef.current.parentNode.removeChild(styleRef.current);
			}
		};
	}, []);

	// Update CSS when state changes
	useEffect(() => {
		if (styleRef.current) {
			const css = generateCSSVariables({ primitives, semantic, ui: { activeTemplate: "", activeTab: "colors", trayOpen: true, trayHeight: 320 } });
			styleRef.current.textContent = css;
		}
	}, [primitives, semantic]);
}

/**
 * Provider component that sets up CSS injection for the entire app
 */
export function ThemeInjector({ children }: { children: React.ReactNode }) {
	useCSSInjection();
	return <>{children}</>;
}
