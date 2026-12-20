import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: { absolute: "Fernly vs Rippling" },
	description:
		"How Fernly and Rippling compare on pricing, pay runs, compliance, benefits and support for US teams of 5 to 50. Fernly Essentials is $8 per person per month plus a $40 base.",
	alternates: { canonical: "/compare/rippling" },
};

const RIPPLING = "Check with Rippling.";

const ROWS = [
	{
		topic: "Pricing",
		fernly:
			"Published: Essentials is $8 per person per month plus a $40 monthly base. No setup fee and no charge per pay run.",
		rippling: RIPPLING,
	},
	{
		topic: "Pay runs",
		fernly:
			"Unlimited on every plan, off-cycle runs included. Two-day direct deposit, or next day on Plus and Premium.",
		rippling: RIPPLING,
	},
	{
		topic: "Compliance",
		fernly:
			"Federal, state and local tax filing on every plan. Registration in new states on Plus and Premium.",
		rippling: RIPPLING,
	},
	{
		topic: "Benefits",
		fernly:
			"Benefits administration on Plus and Premium. Fernly is a licensed broker in all 50 states.",
		rippling: RIPPLING,
	},
	{
		topic: "Support",
		fernly:
			"A named payroll specialist for every account. Email and chat on Essentials, phone on Plus and Premium.",
		rippling: RIPPLING,
	},
];

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.section}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Fernly does payroll, tax filing and benefits for US teams of 5 to 50. Here is what each
					Fernly plan includes, next to Rippling.
				</p>
			</section>

			<section className={styles.section}>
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

			<section className={styles.section}>
				<h2>See what your team would pay</h2>
				<p className={styles.lede}>
					One monthly base, then a flat price per person.
				</p>
				<Link href="/pricing" className={styles.primary}>
					See pricing
				</Link>
			</section>
		</>
	);
}
