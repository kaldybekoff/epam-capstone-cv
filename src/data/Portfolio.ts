import code from '../assets/images/code.png'
import ui from '../assets/images/ui.png'

interface PortfolioItem {
	id: number
	category: string
	image: string
	title: string
	description: string
	link: string
}

const portfolioItems: PortfolioItem[] = [
	{
		id: 1,
		category: 'ui',
		image: ui,
		title: 'Some Text',
		description:
			'Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis ',
		link: 'View resource',
	},
	{
		id: 2,
		category: 'code',
		image: code,
		title: 'Some Text',
		description:
			'Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis ',
		link: 'View resource',
	},

	{
		id: 3,
		category: 'ui',
		image: ui,
		title: 'Some Text',
		description:
			'Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis ',
		link: 'View resource',
	},
	{
		id: 4,
		category: 'code',
		image: code,
		title: 'Some Text',
		description:
			'Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis ',
		link: 'View resource',
	},
]
export default portfolioItems
