import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: { absolute: "Fernly vs Rippling" },
	description:
		"How Fernly and Rippling compare on pricing, pay runs, tax compliance, benefits and support for US companies with 5 to 50 employees.",
	alternates: { canonical: "/compare/rippling" },
};

const ROWS = [
	{
		topic: "Pricing",
		fernly:
			"Essentials is $8 per person per month plus a $40 monthly base. No setup fee, no charge per pay run, no year-end fee for W-2s.",
		rippling: "Ask Rippling for a quote for your headcount.",
	},
	{
		topic: "Pay runs",
		fernly:
			"Unlimited pay runs, with free off-cycle runs for bonuses and final paychecks. Two-day direct deposit, or next day on Plus and Premium.",
		rippling: "Payroll is one module of Rippling's wider HR, IT and finance platform.",
	},
	{
		topic: "Compliance",
		fernly:
			"Federal, state and local tax filing on every plan, including Form 941 and W-2s. State tax registrations handled on Plus and Premium.",
		rippling: "Payroll tax filing is part of Rippling Payroll.",
	},
	{
		topic: "Benefits",
		fernly:
			"Fernly is a licensed broker in all 50 states. Benefits administration is included on Plus and Premium.",
		rippling: "Benefits administration is a separate Rippling module.",
	},
	{
		topic: "Support",
		fernly:
			"A named payroll specialist in Portland, Oregon. Email and chat on Essentials, phone support on Plus and Premium.",
		rippling: "Confirm which support channels your plan includes with Rippling.",
	},
];

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.section}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Fernly does payroll, tax filings and benefits for small US teams, with a flat price per
					person and a named specialist you can call.
				</p>
				<table className={styles.table}>
					<caption className={styles.caption}>Fernly and Rippling, side by side</caption>
					<thead>
						<tr>
							<th scope="col">What you get</th>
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

			<section className={styles.section}>
				<h2>See what your team would pay</h2>
				<p className={styles.lede}>
					On Essentials, a 12-person team pays $136 a month. Plus and Premium add next-day direct
					deposit, benefits administration and multi-state payroll.
				</p>
				<Link href="/pricing" className={styles.primary}>
					Compare plans
				</Link>
			</section>
		</>
	);
}
