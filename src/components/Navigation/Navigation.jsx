import {
	faBriefcase,
	faCode,
	faCommentDots,
	faGraduationCap,
	faPaperPlane,
	faPencilAlt,
	faUser,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from 'react'
import styles from './Navigation.module.scss'

export function Navigation() {
	const [activeLink, setActiveLink] = useState('')

	const navItems = [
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
