import { FC } from 'react'
import styles from './Feedback.module.scss'

interface FeedbackItem {
	text: string
	avatar: string
	name: string
	link: string
}

interface FeedbackProps {
	data: FeedbackItem[]
}

export const Feedback: FC<FeedbackProps> = ({ data }) => {
	return (
		<div className={styles.feedback}>
			<h2 className={styles.title}>Feedbacks</h2>
			{data.map((feedback, idx) => (
				<div className={styles.container} key={idx}>
					<div className={styles.text_container}>
						<p className={styles.text}>{feedback.text}</p>
					</div>
					<div className={styles.info}>
						<img src={feedback.avatar} alt={feedback.name} />
						<span>
							<p className={styles.name}>{feedback.name},</p>
							<a href={`https://${feedback.link}`}> {feedback.link}</a>
						</span>
					</div>
				</div>
			))}
		</div>
	)
}
