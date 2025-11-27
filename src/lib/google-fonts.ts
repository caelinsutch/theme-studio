// Curated list of popular Google Fonts
// Organized by category for easy filtering

export interface GoogleFont {
	family: string;
	category: "sans-serif" | "serif" | "display" | "monospace" | "handwriting";
	weights: number[];
	popular?: boolean;
}

export const googleFonts: GoogleFont[] = [
	// Sans-serif (most popular)
	{ family: "Inter", category: "sans-serif", weights: [400, 500, 600, 700], popular: true },
	{ family: "Roboto", category: "sans-serif", weights: [400, 500, 700], popular: true },
	{ family: "Open Sans", category: "sans-serif", weights: [400, 500, 600, 700], popular: true },
	{ family: "Lato", category: "sans-serif", weights: [400, 700], popular: true },
	{ family: "Poppins", category: "sans-serif", weights: [400, 500, 600, 700], popular: true },
	{ family: "Montserrat", category: "sans-serif", weights: [400, 500, 600, 700], popular: true },
	{ family: "Source Sans 3", category: "sans-serif", weights: [400, 600, 700], popular: true },
	{ family: "Nunito", category: "sans-serif", weights: [400, 600, 700] },
	{ family: "Nunito Sans", category: "sans-serif", weights: [400, 600, 700] },
	{ family: "Raleway", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Work Sans", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Rubik", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Manrope", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "DM Sans", category: "sans-serif", weights: [400, 500, 700] },
	{ family: "Plus Jakarta Sans", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Space Grotesk", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Outfit", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Figtree", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Geist", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Sora", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Albert Sans", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "IBM Plex Sans", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Karla", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Cabin", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Mulish", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Barlow", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Quicksand", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Lexend", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Urbanist", category: "sans-serif", weights: [400, 500, 600, 700] },
	{ family: "Be Vietnam Pro", category: "sans-serif", weights: [400, 500, 600, 700] },

	// Serif
	{ family: "Merriweather", category: "serif", weights: [400, 700] },
	{ family: "Playfair Display", category: "serif", weights: [400, 500, 600, 700] },
	{ family: "Lora", category: "serif", weights: [400, 500, 600, 700] },
	{ family: "Source Serif 4", category: "serif", weights: [400, 600, 700] },
	{ family: "Libre Baskerville", category: "serif", weights: [400, 700] },
	{ family: "Crimson Text", category: "serif", weights: [400, 600, 700] },
	{ family: "EB Garamond", category: "serif", weights: [400, 500, 600, 700] },
	{ family: "Cormorant Garamond", category: "serif", weights: [400, 500, 600, 700] },
	{ family: "Bitter", category: "serif", weights: [400, 500, 600, 700] },
	{ family: "DM Serif Display", category: "serif", weights: [400] },
	{ family: "Fraunces", category: "serif", weights: [400, 500, 600, 700] },

	// Monospace
	{ family: "JetBrains Mono", category: "monospace", weights: [400, 500, 600, 700], popular: true },
	{ family: "Fira Code", category: "monospace", weights: [400, 500, 600, 700], popular: true },
	{ family: "Source Code Pro", category: "monospace", weights: [400, 500, 600, 700], popular: true },
	{ family: "IBM Plex Mono", category: "monospace", weights: [400, 500, 600, 700] },
	{ family: "Roboto Mono", category: "monospace", weights: [400, 500, 600, 700] },
	{ family: "Space Mono", category: "monospace", weights: [400, 700] },
	{ family: "Ubuntu Mono", category: "monospace", weights: [400, 700] },
	{ family: "Inconsolata", category: "monospace", weights: [400, 500, 600, 700] },
	{ family: "Cousine", category: "monospace", weights: [400, 700] },
	{ family: "Anonymous Pro", category: "monospace", weights: [400, 700] },
	{ family: "Martian Mono", category: "monospace", weights: [400, 500, 600, 700] },
	{ family: "Geist Mono", category: "monospace", weights: [400, 500, 600, 700] },

	// Display
	{ family: "Bebas Neue", category: "display", weights: [400] },
	{ family: "Oswald", category: "display", weights: [400, 500, 600, 700] },
	{ family: "Anton", category: "display", weights: [400] },
	{ family: "Righteous", category: "display", weights: [400] },
	{ family: "Archivo Black", category: "display", weights: [400] },
	{ family: "Permanent Marker", category: "display", weights: [400] },
];

// Get fonts filtered by category
export function getFontsByCategory(category: GoogleFont["category"]): GoogleFont[] {
	return googleFonts.filter((f) => f.category === category);
}

// Get fonts for body text (sans-serif + serif)
export function getBodyFonts(): GoogleFont[] {
	return googleFonts.filter((f) => f.category === "sans-serif" || f.category === "serif");
}

// Get monospace fonts
export function getMonospaceFonts(): GoogleFont[] {
	return googleFonts.filter((f) => f.category === "monospace");
}

// Search fonts by name
export function searchFonts(query: string, fonts: GoogleFont[] = googleFonts): GoogleFont[] {
	const lowerQuery = query.toLowerCase();
	return fonts.filter((f) => f.family.toLowerCase().includes(lowerQuery));
}

// Track loaded fonts to avoid duplicate loading
const loadedFonts = new Set<string>();

/**
 * Load a Google Font dynamically by injecting a stylesheet link
 */
export function loadGoogleFont(family: string, weights: number[] = [400, 500, 600, 700]): void {
	// Create a unique key for this font + weights combination
	const key = `${family}:${weights.join(",")}`;

	// Skip if already loaded
	if (loadedFonts.has(key)) {
		return;
	}

	// Mark as loaded
	loadedFonts.add(key);

	// Build the Google Fonts URL
	const encodedFamily = encodeURIComponent(family);
	const weightsStr = weights.join(";");
	const url = `https://fonts.googleapis.com/css2?family=${encodedFamily}:wght@${weightsStr}&display=swap`;

	// Check if link already exists
	const existingLink = document.querySelector(`link[href="${url}"]`);
	if (existingLink) {
		return;
	}

	// Create and inject the link element
	const link = document.createElement("link");
	link.rel = "stylesheet";
	link.href = url;
	document.head.appendChild(link);
}

/**
 * Preload a font for faster rendering
 */
export function preloadGoogleFont(family: string): void {
	const encodedFamily = encodeURIComponent(family);
	const url = `https://fonts.googleapis.com/css2?family=${encodedFamily}:wght@400;500;600;700&display=swap`;

	const link = document.createElement("link");
	link.rel = "preload";
	link.as = "style";
	link.href = url;
	document.head.appendChild(link);
}

/**
 * Get the CSS font-family value for a Google Font
 */
export function getFontFamilyValue(family: string, fallback: string = "sans-serif"): string {
	return `"${family}", ${fallback}`;
}

/**
 * Get the CSS font stack for a font
 */
export function getFontStack(font: GoogleFont): string[] {
	const fallbacks: Record<GoogleFont["category"], string[]> = {
		"sans-serif": ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
		serif: ["Georgia", "Cambria", "Times New Roman", "Times", "serif"],
		monospace: ["Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"],
		display: ["system-ui", "sans-serif"],
		handwriting: ["cursive"],
	};

	return [font.family, ...fallbacks[font.category]];
}
