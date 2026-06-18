import { ErrorMessage, Field, Form, Formik } from 'formik'
import { useDispatch } from 'react-redux'
import * as Yup from 'yup'
import { addSkill } from '../../store/skillsSlice'
import styles from './SkillsForm.module.scss'
const validationSchema = Yup.object({
	name: Yup.string().required('Skill name is a required field'),
	range: Yup.number()
		.typeError("Skill range must be a 'number' type")
		.required('Skill range is a required field')
		.min(10, 'Skill range must be greater than or equal to 10')
		.max(100, 'Skill range must be less than or equal to 100'),
})

export function SkillsForm({ onClose }) {
	const dispatch = useDispatch()

	return (
		<div className={styles.formAdd}>
			<Formik
				initialValues={{ name: '', range: '' }}
				validationSchema={validationSchema}
				onSubmit={(values, { resetForm }) => {
					const skill = {
						name: values.name,
						range: Number(values.range),
					}
					dispatch(addSkill(skill))
					resetForm()
					onClose()
				}}
			>
				{({ isValid, dirty }) => (
					<Form className={styles.form}>
						<div className={styles.field}>
							<label htmlFor='name'>Skill name:</label>
							<div className={styles.errMessage}>
								<Field name='name' type='text' placeholder='Enter skill name' />
								<ErrorMessage
									name='name'
									component='div'
									className={styles.error}
								/>
							</div>
						</div>

						<div className={styles.field}>
							<label htmlFor='range'>Skill range:</label>
							<div className={styles.errMessage}>
								<Field
									name='range'
									type='number'
									placeholder='Enter skill range'
								/>
								<ErrorMessage
									name='range'
									component='div'
									className={styles.error}
								/>
							</div>
						</div>

						<button type='submit' disabled={!(isValid && dirty)}>
							Add Skill
						</button>
					</Form>
				)}
			</Formik>
		</div>
	)
}
