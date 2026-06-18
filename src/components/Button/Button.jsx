import { Link } from 'react-router-dom'
import styles from '../Button/Button.module.scss'

export function Button({ text, icon, link }) {
	const isGoBack = text.toLowerCase() === 'go back'

	return (
		<div className={styles.btn}>
			<Link to={link} className={styles.btn_link}>
				{icon && <span data-testid='icon'>{icon}</span>}
				<span
					data-testid='button-text'
					className={`${styles.btn_text} ${
						isGoBack ? styles.hideOnMobile : ''
					}`}
				>
					{text}
				</span>
			</Link>
		</div>
	)
}
