"use client";

import * as Popover from "@radix-ui/react-popover";
import { Check, ChevronDown, Search, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
	type GoogleFont,
	getBodyFonts,
	getFontStack,
	getMonospaceFonts,
	loadGoogleFont,
	searchFonts,
} from "@/lib/google-fonts";

interface FontPickerProps {
	value: string;
	onChange: (fontFamily: string[]) => void;
	type: "sans" | "mono";
	label?: string;
}

export function FontPicker({ value, onChange, type, label }: FontPickerProps) {
	const [open, setOpen] = useState(false);
	const [search, setSearch] = useState("");
	const [hoveredFont, setHoveredFont] = useState<string | null>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	// Get appropriate fonts based on type
	const allFonts = type === "mono" ? getMonospaceFonts() : getBodyFonts();

	// Filter by search
	const filteredFonts = search ? searchFonts(search, allFonts) : allFonts;

	// Sort: popular first, then alphabetically
	const sortedFonts = [...filteredFonts].sort((a, b) => {
		if (a.popular && !b.popular) return -1;
		if (!a.popular && b.popular) return 1;
		return a.family.localeCompare(b.family);
	});

	// Load font on hover for preview
	useEffect(() => {
		if (hoveredFont) {
			loadGoogleFont(hoveredFont);
		}
	}, [hoveredFont]);

	// Load selected font
	useEffect(() => {
		if (value) {
			loadGoogleFont(value);
		}
	}, [value]);

	// Focus search input when popover opens
	useEffect(() => {
		if (open && inputRef.current) {
			setTimeout(() => inputRef.current?.focus(), 0);
		}
	}, [open]);

	const handleSelect = (font: GoogleFont) => {
		loadGoogleFont(font.family, font.weights);
		onChange(getFontStack(font));
		setOpen(false);
		setSearch("");
	};

	return (
		<div>
			{label && (
				<label
					className="text-sm font-medium mb-2 block"
					style={{ color: "var(--color-text-primary)" }}
				>
					{label}
				</label>
			)}
			<Popover.Root open={open} onOpenChange={setOpen}>
				<Popover.Trigger asChild>
					<button
						className="flex items-center justify-between w-full px-3 py-2 text-sm border rounded-md transition-colors hover:border-gray-400"
						style={{
							borderColor: "var(--color-ui-border)",
							backgroundColor: "var(--color-ui-background)",
							color: "var(--color-text-primary)",
							fontFamily: `"${value}", ${type === "mono" ? "monospace" : "sans-serif"}`,
						}}
					>
						<span className="truncate">{value || "Select font..."}</span>
						<ChevronDown size={16} className="shrink-0 ml-2 opacity-50" />
					</button>
				</Popover.Trigger>

				<Popover.Portal>
					<Popover.Content
						className="w-72 border rounded-lg shadow-lg overflow-hidden"
						style={{
							backgroundColor: "var(--color-ui-surface)",
							borderColor: "var(--color-ui-border)",
						}}
						sideOffset={4}
						align="start"
					>
						{/* Search input */}
						<div
							className="p-2 border-b"
							style={{ borderColor: "var(--color-ui-border)" }}
						>
							<div
								className="flex items-center gap-2 px-2 py-1.5 rounded-md"
								style={{ backgroundColor: "var(--color-ui-background-subtle)" }}
							>
								<Search
									size={14}
									style={{ color: "var(--color-text-tertiary)" }}
								/>
								<input
									ref={inputRef}
									type="text"
									value={search}
									onChange={(e) => setSearch(e.target.value)}
									placeholder="Search fonts..."
									className="flex-1 text-sm bg-transparent outline-none"
									style={{ color: "var(--color-text-primary)" }}
								/>
							</div>
						</div>

						{/* Font list */}
						<div className="max-h-64 overflow-y-auto">
							{sortedFonts.length === 0 ? (
								<div
									className="p-4 text-center text-sm"
									style={{ color: "var(--color-text-tertiary)" }}
								>
									No fonts found
								</div>
							) : (
								<div className="p-1">
									{sortedFonts.map((font) => (
										<button
											key={font.family}
											onClick={() => handleSelect(font)}
											onMouseEnter={() => setHoveredFont(font.family)}
											className="flex items-center gap-2 w-full px-2 py-2 rounded-md text-left transition-colors hover:bg-black/5"
										>
											<div className="flex-1 min-w-0">
												<div
													className="text-sm truncate"
													style={{
														color: "var(--color-text-primary)",
														fontFamily: `"${font.family}", ${font.category}`,
													}}
												>
													{font.family}
												</div>
												<div
													className="text-xs truncate"
													style={{ color: "var(--color-text-tertiary)" }}
												>
													{font.category}
												</div>
											</div>
											{font.popular && (
												<Star
													size={12}
													className="shrink-0"
													style={{ color: "var(--color-status-warning)" }}
													fill="currentColor"
												/>
											)}
											{value === font.family && (
												<Check
													size={14}
													className="shrink-0"
													style={{ color: "var(--color-brand-primary)" }}
												/>
											)}
										</button>
									))}
								</div>
							)}
						</div>

						{/* Font preview */}
						{hoveredFont && (
							<div
								className="p-3 border-t"
								style={{ borderColor: "var(--color-ui-border)" }}
							>
								<div
									className="text-xs mb-1"
									style={{ color: "var(--color-text-tertiary)" }}
								>
									Preview
								</div>
								<div
									className="text-lg"
									style={{
										fontFamily: `"${hoveredFont}", ${type === "mono" ? "monospace" : "sans-serif"}`,
										color: "var(--color-text-primary)",
									}}
								>
									The quick brown fox jumps over the lazy dog
								</div>
							</div>
						)}
					</Popover.Content>
				</Popover.Portal>
			</Popover.Root>
		</div>
	);
}
