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
	{ value: "none", label: "Square" },
	{ value: "sm", label: "Small" },
	{ value: "md", label: "Medium" },
	{ value: "lg", label: "Large" },
	{ value: "full", label: "Pill" },
];

export function ComponentsPanel() {
	const rawComponents = useThemeStore((s) => s.semantic?.components);
	const components = rawComponents || defaultComponentTokens;
	const setButtonRadius = useThemeStore((s) => s.setButtonRadius);
	const setPrimaryButtonVariant = useThemeStore((s) => s.setPrimaryButtonVariant);
	const setSecondaryButtonVariant = useThemeStore((s) => s.setSecondaryButtonVariant);

	const buttonConfig = components?.button || defaultComponentTokens.button;
	const currentRadius = buttonConfig?.radius || "md";
	const primaryVariant = buttonConfig?.primaryVariant || "solid";
	const secondaryVariant = buttonConfig?.secondaryVariant || "outline";

	return (
		<div className="flex gap-8 overflow-x-auto">
			{/* Button Style Selection */}
			<div className="w-72 shrink-0">
				<h3
					className="text-sm font-semibold mb-4"
					style={{ color: "var(--color-text-primary)" }}
				>
					Button Styles
				</h3>

				{/* Primary Button Variant */}
				<div className="mb-4">
					<label
						className="block text-xs font-medium mb-2"
						style={{ color: "var(--color-text-secondary)" }}
					>
						Primary Button Style
					</label>
					<div className="grid grid-cols-5 gap-1">
						{buttonVariants.map((v) => (
							<button
								key={v.value}
								onClick={() => setPrimaryButtonVariant(v.value)}
								className={`px-2 py-1.5 text-xs font-medium rounded border transition-all ${
									primaryVariant === v.value ? "" : ""
								}`}
								style={{
									borderColor:
										primaryVariant === v.value
											? "var(--color-brand-primary)"
											: "var(--color-ui-border)",
									backgroundColor:
										primaryVariant === v.value
											? "var(--color-brand-primary)"
											: "var(--color-ui-background)",
									color:
										primaryVariant === v.value
											? "var(--color-text-inverse)"
											: "var(--color-text-secondary)",
								}}
								title={v.description}
							>
								{v.label}
							</button>
						))}
					</div>
				</div>

				{/* Secondary Button Variant */}
				<div className="mb-4">
					<label
						className="block text-xs font-medium mb-2"
						style={{ color: "var(--color-text-secondary)" }}
					>
						Secondary Button Style
					</label>
					<div className="grid grid-cols-5 gap-1">
						{buttonVariants.map((v) => (
							<button
								key={v.value}
								onClick={() => setSecondaryButtonVariant(v.value)}
								className={`px-2 py-1.5 text-xs font-medium rounded border transition-all`}
								style={{
									borderColor:
										secondaryVariant === v.value
											? "var(--color-brand-primary)"
											: "var(--color-ui-border)",
									backgroundColor:
										secondaryVariant === v.value
											? "var(--color-brand-primary)"
											: "var(--color-ui-background)",
									color:
										secondaryVariant === v.value
											? "var(--color-text-inverse)"
											: "var(--color-text-secondary)",
								}}
								title={v.description}
							>
								{v.label}
							</button>
						))}
					</div>
				</div>

				{/* Radius Selection */}
				<div>
					<label
						className="block text-xs font-medium mb-2"
						style={{ color: "var(--color-text-secondary)" }}
					>
						Corner Radius
					</label>
					<div className="flex gap-1">
						{radiusOptions.map((opt) => (
							<button
								key={opt.value}
								onClick={() => setButtonRadius(opt.value)}
								className="flex-1 px-2 py-1.5 text-xs font-medium rounded border transition-all"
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
			</div>

			{/* Live Preview */}
			<div className="flex-1">
				<h3
					className="text-sm font-semibold mb-4"
					style={{ color: "var(--color-text-primary)" }}
				>
					Preview
				</h3>
				<div
					className="p-6 rounded-lg"
					style={{ backgroundColor: "var(--color-ui-background-subtle)" }}
				>
					<div className="flex flex-wrap gap-4 items-center mb-6">
						<div>
							<div
								className="text-xs font-medium mb-2"
								style={{ color: "var(--color-text-tertiary)" }}
							>
								Primary
							</div>
							<div className="flex gap-2">
								<button className="btn btn-sm btn-primary">Small</button>
								<button className="btn btn-md btn-primary">Medium</button>
								<button className="btn btn-lg btn-primary">Large</button>
							</div>
						</div>
					</div>
					<div className="flex flex-wrap gap-4 items-center mb-6">
						<div>
							<div
								className="text-xs font-medium mb-2"
								style={{ color: "var(--color-text-tertiary)" }}
							>
								Secondary
							</div>
							<div className="flex gap-2">
								<button className="btn btn-sm btn-secondary">Small</button>
								<button className="btn btn-md btn-secondary">Medium</button>
								<button className="btn btn-lg btn-secondary">Large</button>
							</div>
						</div>
					</div>
					<div
						className="pt-4 border-t"
						style={{ borderColor: "var(--color-ui-border)" }}
					>
						<div
							className="text-xs font-medium mb-3"
							style={{ color: "var(--color-text-tertiary)" }}
						>
							Example Usage
						</div>
						<div className="flex gap-3">
							<button className="btn btn-md btn-primary">Get Started</button>
							<button className="btn btn-md btn-secondary">Learn More</button>
						</div>
					</div>
				</div>

				{/* All Variant Styles */}
				<div
					className="mt-4 p-4 rounded-lg"
					style={{ backgroundColor: "var(--color-ui-background-subtle)" }}
				>
					<div
						className="text-xs font-medium mb-3"
						style={{ color: "var(--color-text-tertiary)" }}
					>
						All Available Styles
					</div>
					<div className="flex flex-wrap gap-2">
						{buttonVariants.map((v) => (
							<button key={v.value} className={`btn btn-md btn-${v.value}`}>
								{v.label}
							</button>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
