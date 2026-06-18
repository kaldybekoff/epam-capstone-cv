import styles from './PhotoBox.module.scss'

export function PhotoBox({ name, photo, title, description }) {
	return (
		<div className={styles.header}>
			<div className={styles.user}>
				<img src={photo} alt='user_avatar' className={styles.user_avatar} />
				<h1>{name}</h1>
				{title && <h2>{title}</h2>}
				{description && <p>{description}</p>}
			</div>
		</div>
	)
}
