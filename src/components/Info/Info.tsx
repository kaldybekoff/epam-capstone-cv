import { FC } from 'react'
import styles from './Info.module.scss'

interface InfoProps {
	text: string
}

export const Info: FC<InfoProps> = ({ text }) => {
	return (
		<div className={styles.info}>
			<p>{text}</p>
		</div>
	)
}
