import { FC } from 'react'
import {
	faFacebookF,
	faSkype,
	faTwitter,
} from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import styles from './Address.module.scss'

export const Address: FC = () => {
	return (
		<div className={styles.contacts_container}>
			<h2 className={styles.title}>Contacts</h2>
			<div className={styles.contacts}>
				<ul>
					<li>
						<FontAwesomeIcon icon={faPhone} className={styles.icons} />
						<a href='tel:+500 342 242' className={styles.names}>
							500 342 242
						</a>
					</li>
					<li>
						<FontAwesomeIcon icon={faEnvelope} className={styles.icons} />
						<a href='mailto:office@kamsolutions.pl' className={styles.names}>
							office@kamsolutions.pl
						</a>
					</li>
					<li>
						<FontAwesomeIcon icon={faTwitter} className={styles.icons} />
						<span>
							<h4 className={styles.names}>Twitter</h4>
							<a
								href='https://twitter.com/wordpress'
								target='_blank'
								rel='noopener noreferrer'
								className={styles.links}
							>
								https://twitter.com/wordpress
							</a>
						</span>
					</li>
					<li>
						<FontAwesomeIcon icon={faFacebookF} className={styles.icons} />
						<span>
							<h4 className={styles.names}>Facebook</h4>

							<a
								href='https://www.facebook.com/facebook'
								target='_blank'
								rel='noopener noreferrer'
								className={styles.links}
							>
								https://www.facebook.com/facebook
							</a>
						</span>
					</li>
					<li>
						<FontAwesomeIcon icon={faSkype} className={styles.icons} />
						<span>
							<h4 className={styles.names}>Skype</h4>
							<a href='skype:kamsolutions.pl?call' className={styles.links}>
								kamsolutions.pl
							</a>
						</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
