import styles from './Info.module.scss'

export function Info({ text }) {
	return (
		<div className={styles.info}>
			<p>{text}</p>
		</div>
	)
}
