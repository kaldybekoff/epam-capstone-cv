import { FC, useEffect } from 'react'
import { faSyncAlt } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import { fetchEducations } from '../../store/educationSlice'
import styles from './TimeLine.module.scss'

export const TimeLine: FC = () => {
	const dispatch = useDispatch()
	const { items = [], status } = useSelector((state: any) => state.education || {})

	useEffect(() => {
		dispatch(fetchEducations() as any)
	}, [dispatch])

	if (status === 'loading' || status === 'idle') {
		return (
			<div className={styles.loading}>
				<FontAwesomeIcon icon={faSyncAlt} spin className={styles.icon} />
			</div>
		)
	}

	if (status === 'failed') {
		return (
			<div className={styles.errorWrapper}>
				<p className={styles.errorText}>
					Something went wrong; please review your server connection!
				</p>
			</div>
		)
	}

	return (
		<div className={styles.timelineWrapper}>
			<h2 className={styles.heading}>Education</h2>
			<div className={styles.timeline}>
			{items.map((item: any, index: number) => (
					<div key={index} className={styles.timelineItem}>
						<div className={styles.date}>{item.date}</div>
						<div className={styles.content}>
							<h4 className={styles.title}>{item.title}</h4>
							<p className={styles.text}>{item.description}</p>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
