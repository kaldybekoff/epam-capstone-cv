import { FC } from 'react'
import userAvatar from '../../assets/images/user-avatar.png'
import { Button } from '../../components/Button/Button'
import styles from './Home.module.scss'

export const Home: FC = () => {
	return (
		<div className={styles.home}>
			<div className={styles.container}>
				<img
					src={userAvatar}
					alt='user_avatar'
					className={styles.user_avatar}
				/>
				<h1>John Doe</h1>
				<h2>Programmer. Creative. Innovator</h2>
				<p>
					Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
					commodo ligula eget dolor. Aenean massa. Cum sociis natoque{' '}
				</p>
				<Button text='Know more' link='/inner/page' />
			</div>
		</div>
	)
}
