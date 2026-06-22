import { faChevronUp } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FC, useState } from 'react'
import { Address } from '../../components/Address/Address'
import { Box } from '../../components/Box/Box'
import { Expertise } from '../../components/Expertise/Expertise'
import { Feedback } from '../../components/Feedback/Feedback'
import { Panel } from '../../components/Panel/Panel'
import { Portfolio } from '../../components/Portfolio/Portfolio'
import { Skills } from '../../components/Skills/Skills'
import { TimeLine } from '../../components/TimeLine/TimeLine'
import aboutme from '../../data/Aboutme'
import experienceData from '../../data/experienceData'
import feedbackData from '../../data/Feedback'
import portfolioItems from '../../data/Portfolio'
import styles from './InnerPage.module.scss'

export const InnerPage: FC = () => {
	const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true)
	const scrollToTop = (): void => {
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}
	const toggleSidebar = (): void => setIsSidebarOpen(!isSidebarOpen)

	return (
		<div className={styles.pageContainer}>
			<Panel isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
			<main
				className={`${styles.contentArea} ${
					isSidebarOpen ? styles.sidebarOpen : styles.sidebarClosed
				}`}
			>
				<section id='about'>
					<Box data={aboutme} />
				</section>
				<section id='education'>
					<TimeLine />
				</section>
				<section id='experience'>
					<Expertise data={experienceData} />
				</section>
				<section id='skills'>
					<Skills />
				</section>
				<section id='portfolio'>
					<Portfolio data={portfolioItems} />
				</section>
				<section id='contacts'>
					<Address />
				</section>
				<section id='feedback'>
					<Feedback data={feedbackData} />
				</section>
				<button className={styles.scrollTopBtn} onClick={scrollToTop}>
					<FontAwesomeIcon icon={faChevronUp} className={styles.icon} />
				</button>
			</main>
		</div>
	)
}
