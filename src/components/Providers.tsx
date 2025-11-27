"use client";

import { ThemeInjector } from "@/hooks/useCSSInjection";

export function Providers({ children }: { children: React.ReactNode }) {
	return <ThemeInjector>{children}</ThemeInjector>;
}
