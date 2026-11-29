import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: "Fernly vs Rippling",
	description:
		"How Fernly compares with Rippling for US teams of 5 to 50: pricing, pay runs, tax compliance, benefits and support, side by side.",
	alternates: { canonical: "/compare/rippling" },
};

const ROWS = [
	{
		topic: "Pricing",
		fernly:
			"Published on our pricing page. Essentials is $8 per person per month plus a $40 monthly base, with no setup fee and no charge per pay run.",
		rippling:
			"Payroll is one module of a wider HR, IT and finance platform. Ask Rippling for a quote for your team.",
	},
	{
		topic: "Pay runs",
		fernly:
			"Unlimited pay runs on every plan, including free off-cycle runs. Two-day direct deposit, or next day on Plus and Premium.",
		rippling: "Payroll runs alongside Rippling's other HR and IT modules.",
	},
	{
		topic: "Compliance",
		fernly:
			"We file federal, state and local payroll taxes, Form 941 every quarter and W-2s every January. State registrations are handled for you on Plus and Premium.",
		rippling: "Check which tax filings and state registrations are included in your Rippling setup.",
	},
	{
		topic: "Benefits",
		fernly:
			"Fernly is a licensed broker in all 50 states. Enrollments turn into payroll deductions automatically on Plus and Premium.",
		rippling: "Benefits administration is offered as part of Rippling's platform.",
	},
	{
		topic: "Support",
		fernly:
			"Every account gets a named payroll specialist in Portland, Oregon. Email and chat on Essentials, phone support on Plus and Premium.",
		rippling: "Ask Rippling how support works for a company your size.",
	},
];

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.section}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Rippling is a broad workforce platform. Fernly does one job: payroll, payroll taxes and
					benefits deductions for US companies with 5 to 50 employees, with a named specialist
					you can call.
				</p>
			</section>

			<section className={styles.section}>
				<table className={styles.table}>
					<caption>Fernly and Rippling compared for teams of 5 to 50</caption>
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
								<td>{row.topic}</td>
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
					One monthly base, then a flat price per person. No setup fee, no year-end fee for
					W-2s, and you can cancel anytime.
				</p>
				<Link href="/pricing" className={styles.primary}>
					See pricing
				</Link>
			</section>
		</>
	);
}
