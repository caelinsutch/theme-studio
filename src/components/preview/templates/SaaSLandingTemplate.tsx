"use client";

import { Check, Zap, Shield, Plug } from "lucide-react";

const features = [
	{
		title: "Lightning Fast",
		description: "Built for speed from the ground up. Experience sub-second load times.",
		icon: Zap,
	},
	{
		title: "Secure by Default",
		description: "Enterprise-grade security with end-to-end encryption.",
		icon: Shield,
	},
	{
		title: "Easy Integration",
		description: "Connect with your favorite tools in just a few clicks.",
		icon: Plug,
	},
];

const pricingPlans = [
	{
		name: "Starter",
		price: "$9",
		period: "/month",
		description: "Perfect for individuals",
		features: ["5 projects", "Basic analytics", "24/7 support"],
		highlighted: false,
	},
	{
		name: "Pro",
		price: "$29",
		period: "/month",
		description: "Best for growing teams",
		features: ["Unlimited projects", "Advanced analytics", "Priority support", "Custom integrations"],
		highlighted: true,
	},
	{
		name: "Enterprise",
		price: "$99",
		period: "/month",
		description: "For large organizations",
		features: ["Everything in Pro", "SSO", "Dedicated account manager", "SLA guarantee"],
		highlighted: false,
	},
];

export function SaaSLandingTemplate() {
	return (
		<div className="min-h-screen bg-ui-background text-text-primary font-body">
			{/* Navigation */}
			<nav className="flex items-center justify-between px-ui-lg py-ui-md border-b border-ui-border">
				<div className="flex items-center gap-gap-lg">
					<span className="text-heading-3 font-bold text-brand-primary font-heading">
						Acme Inc
					</span>
					<div className="hidden md:flex gap-ui-lg">
						{["Features", "Pricing", "About", "Blog"].map((item) => (
							<a
								key={item}
								href="#"
								className="text-ui text-text-secondary transition-colors hover:opacity-80 font-ui"
							>
								{item}
							</a>
						))}
					</div>
				</div>
				<div className="flex items-center gap-ui-md">
					<a href="#" className="text-ui text-text-link font-ui">
						Sign in
					</a>
					<button className="px-ui-md py-ui-sm text-ui font-medium bg-brand-primary text-text-inverse rounded-md transition-colors font-ui">
						Get Started
					</button>
				</div>
			</nav>

			{/* Hero Section */}
			<section className="px-ui-lg py-section-lg text-center">
				<div className="max-w-4xl mx-auto">
					<span className="inline-block px-ui-md py-ui-xs mb-ui-lg text-ui font-medium rounded-full bg-status-info-bg text-status-info font-ui">
						New: AI-powered features now available
					</span>
					<h1 className="mb-ui-lg font-bold text-heading-1 leading-tight text-text-primary font-heading">
						Build faster with our
						<br />
						<span className="text-brand-primary">modern platform</span>
					</h1>
					<p className="max-w-2xl mx-auto mb-ui-xl text-body-lg leading-relaxed text-text-secondary font-body">
						The all-in-one platform for building, deploying, and scaling your applications.
						Start free and grow with us.
					</p>
					<div className="flex flex-wrap items-center justify-center gap-ui-md">
						<button className="px-ui-lg py-ui-sm font-medium bg-brand-primary text-text-inverse rounded-md shadow-md transition-all font-ui">
							Start for free
						</button>
						<button className="px-ui-lg py-ui-sm font-medium border border-ui-border text-text-primary rounded-md bg-transparent transition-all font-ui">
							View demo
						</button>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section className="px-ui-lg py-section-lg bg-ui-background-subtle">
				<div className="max-w-6xl mx-auto">
					<div className="text-center mb-section-sm">
						<h2 className="mb-ui-md font-bold text-heading-2 text-text-primary font-heading">
							Everything you need
						</h2>
						<p className="text-body-lg text-text-secondary font-body">
							Powerful features to help you build better products
						</p>
					</div>
					<div className="grid gap-gap-lg md:grid-cols-3">
						{features.map((feature) => (
							<div
								key={feature.title}
								className="p-ui-lg bg-ui-surface rounded-lg shadow-sm transition-all"
							>
								<div className="w-12 h-12 mb-ui-md flex items-center justify-center rounded-lg bg-status-info-bg text-brand-primary">
									<feature.icon size={24} />
								</div>
								<h3 className="mb-ui-sm font-semibold text-heading-4 text-text-primary font-heading">
									{feature.title}
								</h3>
								<p className="text-body-sm leading-relaxed text-text-secondary font-body">
									{feature.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Pricing Section */}
			<section className="px-ui-lg py-section-lg">
				<div className="max-w-6xl mx-auto">
					<div className="text-center mb-section-sm">
						<h2 className="mb-ui-md font-bold text-heading-2 text-text-primary font-heading">
							Simple, transparent pricing
						</h2>
						<p className="text-body-lg text-text-secondary font-body">
							Choose the plan that works best for you
						</p>
					</div>
					<div className="grid gap-gap-lg md:grid-cols-3">
						{pricingPlans.map((plan) => (
							<div
								key={plan.name}
								className={`p-ui-lg border-2 rounded-xl bg-ui-surface transition-all ${
									plan.highlighted ? "border-brand-primary" : "border-ui-border"
								}`}
							>
								{plan.highlighted && (
									<span className="inline-block px-ui-sm py-ui-xs mb-ui-md text-ui-sm font-medium rounded-full bg-brand-primary text-text-inverse font-ui">
										Most popular
									</span>
								)}
								<h3 className="mb-ui-xs font-semibold text-heading-3 text-text-primary font-heading">
									{plan.name}
								</h3>
								<p className="mb-ui-md text-body-sm text-text-tertiary font-body">
									{plan.description}
								</p>
								<div className="mb-ui-lg">
									<span className="font-bold text-heading-2 text-text-primary font-heading">
										{plan.price}
									</span>
									<span className="text-text-tertiary">{plan.period}</span>
								</div>
								<ul className="mb-ui-lg space-y-ui-sm">
									{plan.features.map((feature) => (
										<li
											key={feature}
											className="flex items-center gap-ui-sm text-body-sm text-text-secondary font-body"
										>
											<Check size={16} className="text-status-success" />
											{feature}
										</li>
									))}
								</ul>
								<button
									className={`w-full py-ui-sm font-medium rounded-md transition-all font-ui ${
										plan.highlighted
											? "bg-brand-primary text-text-inverse"
											: "bg-transparent text-brand-primary border border-brand-primary"
									}`}
								>
									Get started
								</button>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="px-ui-lg py-section-lg bg-brand-primary">
				<div className="max-w-4xl mx-auto text-center">
					<h2 className="mb-ui-md font-bold text-heading-2 text-text-inverse font-heading">
						Ready to get started?
					</h2>
					<p className="mb-ui-xl text-body-lg text-text-inverse opacity-90 font-body">
						Join thousands of teams already using our platform
					</p>
					<button className="px-ui-xl py-ui-sm font-medium bg-white text-brand-primary rounded-md transition-all font-ui">
						Start your free trial
					</button>
				</div>
			</section>

			{/* Footer */}
			<footer className="px-ui-lg py-section-sm border-t border-ui-border">
				<div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-gap-lg">
					<div>
						<span className="text-heading-3 font-bold text-brand-primary font-heading">
							Acme Inc
						</span>
						<p className="mt-ui-sm max-w-xs text-body-sm text-text-tertiary font-body">
							Building the future of software development.
						</p>
					</div>
					<div className="flex gap-section-sm">
						{[
							{ title: "Product", links: ["Features", "Pricing", "Changelog"] },
							{ title: "Company", links: ["About", "Blog", "Careers"] },
							{ title: "Legal", links: ["Privacy", "Terms", "Security"] },
						].map((column) => (
							<div key={column.title}>
								<h4 className="mb-ui-sm font-semibold text-body-sm text-text-primary font-ui">
									{column.title}
								</h4>
								<ul className="space-y-ui-sm">
									{column.links.map((link) => (
										<li key={link}>
											<a
												href="#"
												className="text-body-sm text-text-tertiary hover:opacity-80 transition-opacity font-body"
											>
												{link}
											</a>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
			</footer>
		</div>
	);
}
