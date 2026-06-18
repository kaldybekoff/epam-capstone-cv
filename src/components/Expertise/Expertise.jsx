import styles from './Expertise.module.scss'
export function Expertise({ data }) {
	return (
		<div className={styles.expertise}>
			<h2 className={styles.expertise_heading}>Experience</h2>
			{data.map((item, index) => (
				<div className={styles.expertise_item} key={index}>
					<div className={styles.left}>
						<h4 className={styles.company}>{item.info.company}</h4>
						<span className={styles.date}>{item.date}</span>
					</div>
					<div className={styles.right}>
						<h4 className={styles.job}>{item.info.job}</h4>
						<p className={styles.description}>{item.info.description}</p>
					</div>
				</div>
			))}
		</div>
	)
}
