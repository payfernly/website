import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: { absolute: "Fernly vs Rippling" },
	description:
		"How Fernly compares with Rippling for US teams of 5 to 50: pricing, pay runs, compliance, benefits and support, side by side.",
	alternates: { canonical: "/compare/rippling" },
};

const ROWS = [
	{
		topic: "Pricing",
		fernly:
			"Published on our pricing page. Essentials is $8 per person per month plus a $40 monthly base, with no setup fee and no charge per pay run.",
		rippling: "Ask Rippling directly for a quote for your team.",
	},
	{
		topic: "Pay runs",
		fernly:
			"Unlimited pay runs on every plan. Review hours, preview taxes, approve. Off-cycle runs for bonuses and final paychecks are free.",
		rippling: "Payroll is one module in a broader HR, IT and finance platform.",
	},
	{
		topic: "Compliance",
		fernly:
			"Federal, state and local tax filing, W-2s and 1099-NECs on every plan. State tax registrations handled on Plus and Premium.",
		rippling: "Check with Rippling which filings and registrations your plan includes.",
	},
	{
		topic: "Benefits",
		fernly:
			"Medical, dental, vision, 401(k), FSA and HSA through Fernly, a licensed broker in all 50 states. Included on Plus and Premium.",
		rippling: "Check with Rippling which benefits and carriers are available to you.",
	},
	{
		topic: "Support",
		fernly:
			"Email and chat on Essentials, phone on Plus, and priority phone plus certified HR advisors on Premium.",
		rippling: "Check with Rippling which support options come with your plan.",
	},
];

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.narrow}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Rippling is built to run HR, IT and finance for companies of many sizes. Fernly does
					one job: payroll, benefits and tax filings for US teams of 5 to 50, with prices you can
					see before you talk to anyone.
				</p>
			</section>

			<section className={styles.section}>
				<h2>Side by side</h2>
				<table className={styles.table}>
					<caption>How Fernly and Rippling compare for teams of 5 to 50</caption>
					<thead>
						<tr>
							<th scope="col">&nbsp;</th>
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
				<h2>See exactly what you&apos;d pay</h2>
				<p className={styles.lede}>
					One monthly base, then a flat price per person. Essentials starts at $8 per person per
					month plus a $40 base. Cancel anytime.
				</p>
				<Link href="/pricing" className={styles.primary}>
					See Fernly pricing
				</Link>
			</section>
		</>
	);
}
