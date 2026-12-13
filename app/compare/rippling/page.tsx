import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: "Fernly vs Rippling",
	description:
		"Comparing Fernly and Rippling for a US team of 5 to 50: pricing, pay runs, tax compliance, benefits and support, side by side.",
	alternates: { canonical: "/compare/rippling" },
};

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.section}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Fernly does payroll, payroll taxes and benefits for US companies with 5 to 50
					employees. Here is what you get from Fernly on each point, next to where to check
					Rippling.
				</p>
			</section>

			<section className={styles.section}>
				<table className={styles.table}>
					<caption className={styles.caption}>
						Fernly and Rippling compared for a US team of 5 to 50 people
					</caption>
					<thead>
						<tr>
							<th scope="col"></th>
							<th scope="col">Fernly</th>
							<th scope="col">Rippling</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Pricing</th>
							<td>
								Essentials is $8 per person per month plus a $40 monthly base. No setup fee and
								no charge per pay run.
							</td>
							<td>See rippling.com for current details.</td>
						</tr>
						<tr>
							<th scope="row">Pay runs</th>
							<td>
								Unlimited pay runs and free off-cycle runs. Two-day direct deposit, or next day
								on Plus and Premium.
							</td>
							<td>See rippling.com for current details.</td>
						</tr>
						<tr>
							<th scope="row">Compliance</th>
							<td>
								Federal, state and local payroll tax filing on every plan. State tax registration
								on Plus and Premium.
							</td>
							<td>See rippling.com for current details.</td>
						</tr>
						<tr>
							<th scope="row">Benefits</th>
							<td>
								Licensed broker in all 50 states. Benefits administration is included on Plus and
								Premium.
							</td>
							<td>See rippling.com for current details.</td>
						</tr>
						<tr>
							<th scope="row">Support</th>
							<td>
								A named payroll specialist in Portland, Oregon. Email and chat on Essentials,
								phone on Plus and Premium.
							</td>
							<td>See rippling.com for current details.</td>
						</tr>
					</tbody>
				</table>
			</section>

			<section className={styles.section}>
				<h2>Price your exact team</h2>
				<p className={styles.lede}>
					One monthly base, then a flat price per person. No setup fee, no charge per pay run and
					no year-end fee for W-2s.
				</p>
				<Link href="/pricing" className={styles.primary}>
					See Fernly pricing
				</Link>
			</section>
		</>
	);
}
