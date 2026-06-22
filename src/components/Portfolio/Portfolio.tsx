import { FC, useEffect, useRef, useState } from 'react'
import Isotope from 'isotope-layout'
import styles from './Portfolio.module.scss'

interface PortfolioItem {
	id: number
	category: string
	image: string
	title: string
	description: string
	link: string
}

interface PortfolioProps {
	data: PortfolioItem[]
}

export const Portfolio: FC<PortfolioProps> = ({ data }) => {
	const [filterKey, setFilterKey] = useState<string>('*')
	const gridRef = useRef<HTMLDivElement>(null)
	const iso = useRef<Isotope | null>(null)

	useEffect(() => {
		if (gridRef.current) {
			iso.current = new Isotope(gridRef.current, {
				itemSelector: '.portfolio-item',
				layoutMode: 'fitRows',
				fitRows: {
					gutter: 20,
				},
			})
		}

		return () => iso.current?.destroy()
	}, [])

	useEffect(() => {
		if (filterKey === '*') {
			iso.current?.arrange({ filter: '*' })
		} else {
			iso.current?.arrange({ filter: `.${filterKey}` })
		}
	}, [filterKey])

	const handleFilterChange = (key: string) => () => setFilterKey(key)

	return (
		<div className={styles.portfolio}>
			<h2 className={styles.header}>Portfolio</h2>
			<div className={styles.tabs}>
				<button onClick={handleFilterChange('*')}>All</button>
				<button onClick={handleFilterChange('code')}>Code</button>
				<button onClick={handleFilterChange('ui')}>UI</button>
			</div>
			<div className={styles.grid} ref={gridRef}>
				{data.map(item => (
					<div
						key={item.id}
						className={`portfolio-item ${styles.card} ${item.category}`}
					>
						<img src={item.image} alt={item.title} />
						<div className={styles.overlay}>
							<h4>{item.title}</h4>
							<p>{item.description}</p>
							<a href='!#'>{item.link}</a>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
