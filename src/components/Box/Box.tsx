import { FC } from 'react'
import styles from './Box.module.scss'

interface BoxItem {
	title: string
	content: string
}

interface BoxProps {
	data: BoxItem[]
}

export const Box: FC<BoxProps> = ({ data }) => {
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
