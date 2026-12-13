import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";

export const metadata: Metadata = {
	title: { absolute: "Fernly vs Rippling" },
	description:
		"How Fernly and Rippling compare on pricing, pay runs, compliance, benefits and support for US companies with 5 to 50 employees.",
	alternates: { canonical: "/compare/rippling" },
};

export default function CompareRipplingPage() {
	return (
		<>
			<section className={styles.section}>
				<p className={styles.eyebrow}>Compare</p>
				<h1>Fernly vs Rippling for teams of 5 to 50</h1>
				<p className={styles.lede}>
					Rippling is a workforce platform where payroll is one module alongside HR, IT and
					finance tools. Fernly does payroll, taxes and benefits only, with prices on one page.
				</p>
			</section>

			<section className={styles.section}>
				<table className={styles.table}>
					<caption>Fernly and Rippling side by side</caption>
					<thead>
						<tr>
							<th scope="col">&nbsp;</th>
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
							<td>Check Rippling for a quote for your team.</td>
						</tr>
						<tr>
							<th scope="row">Pay runs</th>
							<td>
								Unlimited pay runs and free off-cycle runs on every plan. Direct deposit in two
								business days, or next day on Plus and Premium.
							</td>
							<td>Payroll is one module of Rippling&apos;s wider platform.</td>
						</tr>
						<tr>
							<th scope="row">Compliance</th>
							<td>
								Federal, state and local tax filing, W-2s and 1099-NECs on every plan. State tax
								registrations on Plus and Premium.
							</td>
							<td>Payroll tax filing is part of Rippling&apos;s payroll module.</td>
						</tr>
						<tr>
							<th scope="row">Benefits</th>
							<td>
								Licensed broker in all 50 states. Medical, dental, vision, 401(k), FSA and HSA,
								administered on Plus and Premium.
							</td>
							<td>Benefits administration is sold as part of Rippling&apos;s HR tools.</td>
						</tr>
						<tr>
							<th scope="row">Support</th>
							<td>
								A named payroll specialist in Portland, Oregon. Email and chat on Essentials,
								phone on Plus, priority phone on Premium.
							</td>
							<td>Check Rippling for the support included with your plan.</td>
						</tr>
					</tbody>
				</table>
			</section>

			<section className={styles.section}>
				<h2>See what your team would pay</h2>
				<p className={styles.lede}>
					A monthly base and a flat price per person, with every plan listed in full.
				</p>
				<Link href="/pricing" className={styles.primary}>
					See Fernly pricing
				</Link>
			</section>
		</>
	);
}
