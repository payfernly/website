import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: "Fernly vs Rippling",
	description:
		"How Fernly and Rippling compare for US teams of 5 to 50 on pricing, pay runs, compliance, benefits and support. Fernly Essentials is $8 per person a month plus a $40 base.",
	alternates: { canonical: "/compare/rippling" },
};

const ROWS = [
	{
		topic: "Pricing",
		fernly: "Essentials is $8 per person / month plus a $40 monthly base. No setup fee, no charge per pay run, no year-end fee for W-2s.",
		rippling: "Quoted by Rippling for your company and the products you add.",
	},
	{
		topic: "Pay runs",
		fernly: "Unlimited pay runs on every plan, including free off-cycle runs. Two-day direct deposit on Essentials, next-day on Plus and Premium.",
		rippling: "Payroll is one product in a wider platform for HR, IT and finance.",
	},
	{
		topic: "Compliance",
		fernly: "Federal, state and local tax filing on every plan. State tax account registration on Plus and Premium.",
		rippling: "Payroll tax filing comes with its payroll product.",
	},
	{
		topic: "Benefits",
		fernly: "Medical, dental, vision, 401(k), FSA, HSA and commuter benefits, with deductions synced to payroll. Included on Plus and Premium.",
		rippling: "Benefits administration is offered as an additional product.",
	},
	{
		topic: "Support",
		fernly: "A named payroll specialist. Email and chat on Essentials, phone on Plus, priority phone on Premium.",
		rippling: "Check with Rippling for the support included with your plan.",
	},
];

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.section}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Rippling puts payroll inside a platform for HR, IT and finance. Fernly does payroll,
					benefits and tax filings, and is built only for US teams of 5 to 50.
				</p>
				<table className={styles.table}>
					<caption>Fernly and Rippling compared for teams of 5 to 50</caption>
					<thead>
						<tr>
							<th scope="col">Category</th>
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
					A team of 12 on Essentials pays $136 a month. Plus and Premium add benefits
					administration, multi-state payroll and phone support.
				</p>
				<Link href="/pricing" className={styles.primary}>
					Compare plans
				</Link>
			</section>
		</>
	);
}
