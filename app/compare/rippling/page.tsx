import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: { absolute: "Fernly vs Rippling" },
	description:
		"Compare Fernly and Rippling on pricing, pay runs, compliance, benefits and support for US teams of 5 to 50. Fernly Essentials is $8 per person per month plus a $40 base.",
	alternates: { canonical: "/compare/rippling" },
};

const ROWS = [
	{
		topic: "Pricing",
		fernly:
			"Essentials is $8 per person per month plus a $40 monthly base. No setup fee and no charge per pay run.",
		rippling: "See Rippling's site for current pricing.",
	},
	{
		topic: "Pay runs",
		fernly:
			"Unlimited on every plan, including off-cycle runs. Direct deposit in two business days, or next day on Plus.",
		rippling: "See Rippling's site for current details.",
	},
	{
		topic: "Compliance",
		fernly:
			"Federal, state and local payroll taxes filed on every plan. State tax account registration on Plus and Premium.",
		rippling: "See Rippling's site for current details.",
	},
	{
		topic: "Benefits",
		fernly:
			"Medical, dental, vision, 401(k), FSA and HSA, with deductions synced to payroll. Included on Plus and Premium.",
		rippling: "See Rippling's site for current details.",
	},
	{
		topic: "Support",
		fernly:
			"A named payroll specialist in Portland, Oregon for every account. Email and chat on Essentials, phone on Plus.",
		rippling: "See Rippling's site for current details.",
	},
];

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.section}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Fernly runs payroll, files your payroll taxes and keeps benefits deductions in sync for
					US companies with 5 to 50 employees.
				</p>
			</section>

			<section className={styles.section}>
				<table className={styles.table}>
					<caption>Fernly and Rippling compared for teams of 5 to 50</caption>
					<thead>
						<tr>
							<th scope="col">Area</th>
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
					A team of 12 on Essentials pays $136 a month. Plus and Premium add next-day direct
					deposit, benefits administration and phone support.
				</p>
				<Link href="/pricing" className={styles.primary}>
					See pricing
				</Link>
			</section>
		</>
	);
}
