import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: "Pricing",
	description:
		"Simple per-person pricing for payroll. Essentials is $40 a month plus $8 per person; Plus adds next-day direct deposit, benefits administration and multi-state support.",
	alternates: { canonical: "/pricing" },
};

const PLANS = [
	{
		name: "Essentials",
		base: "$40",
		perPerson: "$8",
		blurb: "For teams in one state who want payroll and taxes handled.",
		features: [
			"Unlimited pay runs",
			"Federal, state and local tax filing",
			"W-2s and 1099-NECs",
			"Employee self-service portal",
			"Two-day direct deposit",
			"Email and chat support",
		],
		featured: false,
	},
	{
		name: "Plus",
		base: "$80",
		perPerson: "$12",
		blurb: "For growing teams with benefits and people in more than one state.",
		features: [
			"Everything in Essentials",
			"Next-day direct deposit",
			"Benefits administration and deductions",
			"Multi-state payroll and registrations",
			"PTO policies and accruals",
			"Phone support",
		],
		featured: true,
	},
	{
		name: "Premium",
		base: "$150",
		perPerson: "$18",
		blurb: "For teams that want an HR expert on call and help with audits.",
		features: [
			"Everything in Plus",
			"Access to certified HR advisors",
			"Tax notice resolution",
			"Custom pay rules and job costing",
			"Quarterly compliance review",
			"Priority phone support",
		],
		featured: false,
	},
];

const FAQS = [
	{
		question: "What will I actually pay each month?",
		answer:
			"A monthly base plus a flat price per person on your plan. Both are published above, for every plan, so you can work out your total before you talk to anyone.",
	},
	{
		question: "Are there setup fees or year-end charges?",
		answer:
			"No. There's no setup fee, no charge per pay run and no year-end fee for W-2s. Unlimited pay runs are included on every plan.",
	},
	{
		question: "Do I have to contact sales to get a price?",
		answer:
			"No. Every plan and price is on this page, so a 15-person company doesn't need a sales call to find out what payroll costs.",
	},
	{
		question: "How do contractors count?",
		answer:
			"Contractors count as people only in the months you pay them. W-2s and 1099-NECs are included on every plan.",
	},
	{
		question: "Is payroll tax filing included?",
		answer:
			"Yes. Every plan includes federal, state and local payroll tax filing. Plus and Premium add multi-state payroll and registrations for teams with people in more than one state.",
	},
	{
		question: "Which plans include benefits deductions?",
		answer:
			"Benefits administration and deductions come with Plus and Premium. Health, dental, vision, 401(k) and FSA deductions flow straight from enrollment into payroll, with no spreadsheet in the middle.",
	},
	{
		question: "Do I get a named payroll specialist on every plan?",
		answer:
			"Yes. Every Fernly account has a named payroll specialist who knows your company, your states and your pay schedule. How you reach support depends on your plan: email and chat on Essentials, phone on Plus, priority phone on Premium.",
	},
	{
		question: "Is there a minimum team size?",
		answer:
			"No, but Fernly is designed for US teams of 5 to 50 people. Above 50, our Premium plan still works, and we'll tell you honestly when you've outgrown us.",
	},
	{
		question: "Do you charge to switch mid-year?",
		answer:
			"No. Switching takes one afternoon: send us your last three pay registers and we import your year-to-date totals, set up your tax accounts and run a parallel payroll with you. We file the quarterly returns for the quarters we cover; your old provider files the ones before that.",
	},
	{
		question: "What about annual billing?",
		answer: "Pay annually and the monthly base is waived. The per-person price stays the same.",
	},
	{
		question: "Can I cancel?",
		answer: "Yes, anytime.",
	},
];

const FAQ_JSON_LD = {
	"@context": "https://schema.org",
	"@type": "FAQPage",
	mainEntity: FAQS.map((faq) => ({
		"@type": "Question",
		name: faq.question,
		acceptedAnswer: { "@type": "Answer", text: faq.answer },
	})),
};

export default function PricingPage() {
	return (
		<>
			<section className={styles.section}>
				<p className={styles.eyebrow}>Pricing</p>
				<h1>One monthly base, then a flat price per person.</h1>
				<p className={styles.lede}>
					No setup fee, no charge per pay run, no year-end fee for W-2s. Contractors count as
					people only in the months you pay them. Cancel anytime.
				</p>
				<div className={styles.grid3}>
					{PLANS.map((plan) => (
						<div
							key={plan.name}
							className={plan.featured ? `${styles.card} ${styles.featured}` : styles.card}
						>
							<h3>{plan.name}</h3>
							<p>{plan.blurb}</p>
							<p className={styles.price}>
								{plan.perPerson} <small>per person / month</small>
							</p>
							<p>
								plus a {plan.base} monthly base
							</p>
							<ul className={styles.list}>
								{plan.features.map((f) => (
									<li key={f}>{f}</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>

			<section className={styles.section}>
				<h2>What a team of 12 actually pays</h2>
				<table className={styles.table}>
					<thead>
						<tr>
							<th>Plan</th>
							<th>Base</th>
							<th>12 people</th>
							<th>Monthly total</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td>Essentials</td>
							<td>$40</td>
							<td>$96</td>
							<td>$136</td>
						</tr>
						<tr>
							<td>Plus</td>
							<td>$80</td>
							<td>$144</td>
							<td>$224</td>
						</tr>
						<tr>
							<td>Premium</td>
							<td>$150</td>
							<td>$216</td>
							<td>$366</td>
						</tr>
					</tbody>
				</table>
				<p>
					Weighing us against Paychex? See how these totals sit next to Paychex&apos;s published
					starting price in <Link href="/compare/fernly-vs-paychex">Fernly vs Paychex</Link>.
				</p>
			</section>

			<section className={styles.section} id="faq">
				<p className={styles.eyebrow}>FAQ</p>
				<h2 className={styles.faqTitle}>Questions we get a lot</h2>
				<div className={styles.faq}>
					{FAQS.map((faq) => (
						<details key={faq.question} className={styles.faqItem}>
							<summary>{faq.question}</summary>
							<p>{faq.answer}</p>
						</details>
					))}
				</div>
				<p>
					Still deciding? <Link href="/contact">Talk to our team</Link> and we&apos;ll price
					your exact headcount.
				</p>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(FAQ_JSON_LD).replace(/</g, "\\u003c"),
					}}
				/>
			</section>
		</>
	);
}
