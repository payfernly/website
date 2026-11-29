import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: "Fernly vs Rippling",
	description:
		"How Fernly and Rippling compare for US companies with 5 to 50 employees: pricing, pay runs, tax compliance, benefits and support, side by side.",
	alternates: { canonical: "/compare/rippling" },
};

const ROWS = [
	{
		topic: "Pricing",
		fernly:
			"Published on our pricing page. Essentials is $8 per person per month plus a $40 monthly base. No setup fee, no charge per pay run.",
		rippling: "Ask Rippling for a quote for your team and the products you need.",
	},
	{
		topic: "Pay runs",
		fernly:
			"Unlimited pay runs on every plan, including free off-cycle runs. Two-day direct deposit, or next day on Plus and Premium.",
		rippling: "Payroll is one product in Rippling's wider workforce platform.",
	},
	{
		topic: "Compliance",
		fernly:
			"We calculate, pay and file federal, state and local payroll taxes, including Form 941, W-2s and 1099-NECs. State registrations are handled on Plus and Premium.",
		rippling: "Check with Rippling which filings and registrations your plan covers.",
	},
	{
		topic: "Benefits",
		fernly:
			"Licensed broker in all 50 states. Health, dental, vision, 401(k) and FSA deductions sync with payroll. Benefits administration is included on Plus and Premium.",
		rippling: "Check with Rippling which benefits products are offered in your state.",
	},
	{
		topic: "Support",
		fernly:
			"Every account gets a named payroll specialist based in Portland, Oregon. Email and chat on Essentials, phone support on Plus and Premium.",
		rippling: "Check with Rippling how support works on your plan.",
	},
];

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.section}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Rippling is a broad platform for running a whole workforce. Fernly does one job: payroll,
					benefits and tax filings for US companies with 5 to 50 employees, with a named
					specialist you can call.
				</p>
			</section>

			<section className={styles.section}>
				<h2>Side by side</h2>
				<table className={styles.table}>
					<caption>How Fernly and Rippling compare for teams of 5 to 50</caption>
					<thead>
						<tr>
							<th scope="col">What matters</th>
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
				<h2>Prices that fit on a napkin</h2>
				<p className={styles.lede}>
					Fernly is a monthly base and a flat price per person, published for every plan. Essentials
					is $8 per person per month plus a $40 base, so you know what you&apos;ll pay before
					you talk to anyone.
				</p>
				<Link href="/pricing" className={styles.primary}>
					See Fernly pricing
				</Link>
			</section>
		</>
	);
}
