import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/page.module.css";
import partner from "./partner.module.css";

export const metadata: Metadata = {
	title: "Fernly for Quillmere",
	description:
		"Fernly runs payroll, files federal, state and local payroll taxes, and gives every account a named payroll specialist. Plans start at $6 per person per month.",
	alternates: { canonical: "/quillmere-test" },
	robots: { index: false, follow: false },
};

export default function QuillmereTestPage() {
	return (
		<>
			<div className={partner.bar}>
				<div className={partner.barInner}>
					<div className={partner.lockup}>
						<img src="/logo.svg" alt="Fernly" width={28} height={28} />
						<span className={partner.times} aria-hidden="true">
							×
						</span>
						<img
							src="/partners/quillmere-logo.png"
							alt="Quillmere"
							width={640}
							height={240}
							className={partner.logo}
						/>
					</div>
					<Link href="/contact" className={partner.demo}>
						Book a demo
					</Link>
				</div>
			</div>

			<section className={styles.section}>
				<div className={`${styles.hero} ${styles.heroLight}`}>
					<div>
						<p className={styles.eyebrow}>Fernly for Quillmere</p>
						<h1 className={styles.heroTitle}>Payroll that&apos;s right before payday.</h1>
						<p className={styles.lede}>
							Pay your team, file every payroll tax and keep benefits in sync — for companies
							with 5 to 50 employees.
						</p>
						<div className={styles.buttons}>
							<Link href="/pricing" className={`${styles.primary} ${partner.getStarted}`}>
								Get started
							</Link>
						</div>
					</div>
					<img
						src="/illustrations/paystub.svg"
						alt="A Fernly pay stub showing gross pay, taxes withheld and net pay"
						width={480}
						height={360}
					/>
				</div>
			</section>

			<section className={styles.section}>
				<div className={styles.grid3}>
					<div className={styles.card}>
						<h3>Taxes filed for you</h3>
						<p>
							Federal, state and local payroll taxes, calculated, paid and filed, including
							Form 941 every quarter and W-2s every January.
						</p>
					</div>
					<div className={styles.card}>
						<h3>Checked before it goes out</h3>
						<p>
							Every pay run is checked against 140 rules before you approve it, so mistakes
							are caught before payday, not after.
						</p>
					</div>
					<div className={styles.card}>
						<h3>A specialist you can call</h3>
						<p>
							Every account gets a named payroll specialist who knows your company. Plans start
							at $6 per person per month, with no setup fee.
						</p>
					</div>
				</div>
			</section>
		</>
	);
}
