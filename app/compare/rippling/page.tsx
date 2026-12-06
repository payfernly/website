import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: { absolute: "Fernly vs Rippling" },
	description:
		"Comparing Fernly and Rippling for a team of 5 to 50? See how pricing, pay runs, tax compliance, benefits and support line up side by side.",
	alternates: { canonical: "/compare/rippling" },
};

const ROWS = [
	{
		topic: "Pricing",
		fernly:
			"Published on our site. Essentials is $8 per person per month plus a $40 monthly base. No setup fee and no charge per pay run.",
		rippling: "Check with Rippling for a quote for your team.",
	},
	{
		topic: "Pay runs",
		fernly:
			"Unlimited pay runs, plus free and unlimited off-cycle runs on every plan. Two-day direct deposit, or next-day on Plus and Premium.",
		rippling:
			"Payroll is one part of a broader platform that also covers HR, IT and finance tools.",
	},
	{
		topic: "Compliance",
		fernly:
			"Federal, state and local tax filing on every plan. State tax account registration on Plus and Premium.",
		rippling: "Check with Rippling for what is included in the setup you choose.",
	},
	{
		topic: "Benefits",
		fernly:
			"Fernly is a licensed broker in all 50 states. Benefits administration is included on Plus and Premium.",
		rippling: "Check with Rippling for available plans and how they are priced.",
	},
	{
		topic: "Support",
		fernly:
			"Email and chat on Essentials, phone on Plus, and priority phone with certified HR advisors on Premium.",
		rippling: "Check with Rippling for the support included with your plan.",
	},
];

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.narrow}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Rippling is built to run many parts of a company in one place. Fernly does one job:
					payroll, benefits and tax filings for US teams of 5 to 50, at a price you can work out
					before you talk to anyone.
				</p>
			</section>

			<section className={styles.section}>
				<h2>Side by side</h2>
				<table className={styles.table}>
					<caption>How Fernly and Rippling compare for a team of 5 to 50</caption>
					<thead>
						<tr>
							<th scope="col">Topic</th>
							<th scope="col">Fernly</th>
							<th scope="col">Rippling</th>
						</tr>
					</thead>
					<tbody>
						{ROWS.map((row) => (
							<tr key={row.topic}>
								<th scope="row">{row.topic}</th>
								<td>{row.fernly}</td>
								<td>{row.rippling}</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>

			<section className={styles.narrow}>
				<h2>Why small teams pick Fernly</h2>
				<h3>Prices you can see up front</h3>
				<p>
					A monthly base and a flat price per person, listed on our pricing page. Contractors
					count as people only in the months you pay them.
				</p>
				<h3>Filings handled for you</h3>
				<p>
					We file your quarterly and annual payroll returns, send W-2s and 1099-NECs by January
					31, and apply minimum-wage and paid-leave changes before they take effect.
				</p>
				<h3>Switching mid-year is free</h3>
				<p>
					We import your year-to-date totals and file the quarterly returns for the quarters we
					cover.
				</p>
			</section>

			<section className={styles.section}>
				<h2>See what your team would pay</h2>
				<p className={styles.lede}>
					Pick a plan, multiply by your headcount, add the base. That&apos;s your monthly bill.
				</p>
				<Link href="/pricing" className={styles.primary}>
					See Fernly pricing
				</Link>
			</section>
		</>
	);
}
