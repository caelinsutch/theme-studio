"use client";

import { useThemeStore } from "@/store/theme-store";
import { SaaSLandingTemplate } from "./templates/SaaSLandingTemplate";

const templates: Record<string, React.ComponentType> = {
	"saas-landing": SaaSLandingTemplate,
};

export function PreviewArea() {
	const activeTemplate = useThemeStore((s) => s.ui.activeTemplate);
	const Template = templates[activeTemplate] || SaaSLandingTemplate;

	return (
		<div className="min-h-full">
			<Template />
		</div>
	);
}
