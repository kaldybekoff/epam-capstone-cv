import { FC, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from '../Button/Button.module.scss'

interface ButtonProps {
	text: string
	icon?: ReactNode
	link: string
}

export const Button: FC<ButtonProps> = ({ text, icon, link }) => {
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
