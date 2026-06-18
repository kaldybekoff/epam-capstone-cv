import Isotope from 'isotope-layout'
import { useEffect, useRef, useState } from 'react'
import styles from './Portfolio.module.scss'

export function Portfolio({ data }) {
	const [filterKey, setFilterKey] = useState('*')
	const gridRef = useRef(null)
	const iso = useRef(null)

	useEffect(() => {
		iso.current = new Isotope(gridRef.current, {
			itemSelector: '.portfolio-item',
			layoutMode: 'fitRows',
			fitRows: {
				gutter: 20,
			},
		})

		return () => iso.current?.destroy()
	}, [])

	useEffect(() => {
		if (filterKey === '*') {
			iso.current?.arrange({ filter: '*' })
		} else {
			iso.current?.arrange({ filter: `.${filterKey}` })
		}
	}, [filterKey])

	const handleFilterChange = key => () => setFilterKey(key)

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
