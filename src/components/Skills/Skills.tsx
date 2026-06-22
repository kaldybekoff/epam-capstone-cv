import { FC, useEffect, useState } from 'react'
import { faPen, faSyncAlt } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import { fetchSkills } from '../../store/skillsSlice'
import { SkillsForm } from '../SkillsForm/SkillsForm'
import styles from './Skills.module.scss'

export const Skills: FC = () => {
	const dispatch = useDispatch()
	const { skills = [], status } = useSelector((state: any) => state.skills || {})
	const [isEditing, setIsEditing] = useState<boolean>(false)

	useEffect(() => {
		dispatch(fetchSkills() as any)
	}, [dispatch])

	return (
		<div className={styles.skillsSection}>
			<div className={styles.header}>
				<h2 className={styles.title}>Skills</h2>
				<button
					onClick={() => setIsEditing(!isEditing)}
					className={styles.open}
				>
					<FontAwesomeIcon icon={faPen} />
					{isEditing ? 'Close Edit' : 'Open Edit'}
				</button>
			</div>
			<div className={styles.formAdd}>
				{isEditing && <SkillsForm onClose={() => setIsEditing(false)} />}
			</div>
			{status === 'loading' ? (
				<div className={styles.loading}>
					<FontAwesomeIcon icon={faSyncAlt} spin className={styles.icon} />
				</div>
			) : (
				<div className={styles.skillsList}>
					{skills.map((skill: { name: string; range: number }, idx: number) => (
						<div key={idx} className={styles.skill}>
							<div className={styles.skillBarWrapper}>
								<div
									className={styles.skillBar}
									style={{ width: `${skill.range}%` }}
								>
									<span className={styles.skillName}>{skill.name}</span>
								</div>
							</div>
						</div>
					))}
				</div>
			)}

			<div className={styles.levels}>
				<div className={styles.start}>
					<span>Beginner</span>
					<span>Proficient</span>
				</div>
				<div className={styles.end}>
					<span>Expert</span>
					<span>Master</span>
				</div>
			</div>
		</div>
	)
}
