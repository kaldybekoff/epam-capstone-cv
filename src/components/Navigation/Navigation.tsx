import { FC, useState } from 'react'
import {
	faBriefcase,
	faCode,
	faCommentDots,
	faGraduationCap,
	faPaperPlane,
	faPencilAlt,
	faUser,
} from '@fortawesome/free-solid-svg-icons'
import { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import styles from './Navigation.module.scss'

interface NavItem {
	href: string
	icon: IconDefinition
	label: string
}

export const Navigation: FC = () => {
	const [activeLink, setActiveLink] = useState<string>('')

	const navItems: NavItem[] = [
		{ href: '#about', icon: faUser, label: 'About me' },
		{ href: '#education', icon: faGraduationCap, label: 'Education' },
		{ href: '#experience', icon: faPencilAlt, label: 'Experience' },
		{ href: '#skills', icon: faCode, label: 'Skills' },
		{ href: '#portfolio', icon: faBriefcase, label: 'Portfolio' },
		{ href: '#contacts', icon: faPaperPlane, label: 'Contacts' },
		{ href: '#feedback', icon: faCommentDots, label: 'Feedback' },
	]

	return (
		<nav className={styles.nav}>
			<ul>
				{navItems.map(({ href, icon, label }) => (
					<li
						key={href}
						className={activeLink === href ? styles.active : ''}
						onClick={() => setActiveLink(href)}
					>
						<a href={href}>
							<FontAwesomeIcon icon={icon} className={styles.icon} />
							<span className={styles.linkText}>{label}</span>
						</a>
					</li>
				))}
			</ul>
		</nav>
	)
}
