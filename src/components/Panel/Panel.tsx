import { FC } from 'react'
import { faBars, faChevronLeft, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import userAvatar from '../../assets/images/user-avatar.png'
import { Button } from '../Button/Button'
import { Navigation } from '../Navigation/Navigation'
import { PhotoBox } from '../PhotoBox/PhotoBox'
import styles from './Panel.module.scss'

interface PanelProps {
	isOpen: boolean
	toggleSidebar: () => void
}

export const Panel: FC<PanelProps> = ({ isOpen, toggleSidebar }) => {
	return (
		<>
			<aside className={`${styles.sideBar} ${isOpen ? '' : styles.closed}`}>
				<div className={styles.panel}>
					<PhotoBox
						name='John Doe'
						photo={userAvatar}
						title='Programmer. Creative. Innovator'
					/>
					<Navigation />
				</div>

				<div className={styles.goBack}>
					<Button
						icon={<FontAwesomeIcon icon={faChevronLeft} />}
						text='Go back'
						link='/'
					/>
				</div>
			</aside>

			<button
				onClick={toggleSidebar}
				className={`${styles.toggleButton} ${
					isOpen ? styles.open : styles.closed
				}`}
			>
				<FontAwesomeIcon icon={isOpen ? faXmark : faBars} />
			</button>
		</>
	)
}
