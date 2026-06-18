import styles from './Box.module.scss'

export function Box({ data }) {
	return (
		<div>
			{data.map((item, index) => (
				<div className={styles.boxContent} key={index}>
					<h2>{item.title}</h2>
					<p>{item.content}</p>
				</div>
			))}
		</div>
	)
}
