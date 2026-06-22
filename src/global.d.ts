declare module '*.module.scss' {
	const classes: { [key: string]: string }
	export default classes
}

declare module '*.scss' {
	const content: string
	export default content
}

declare module '*.png' {
	const content: string
	export default content
}

declare module '*.jpg' {
	const content: string
	export default content
}

declare module '*.jpeg' {
	const content: string
	export default content
}

declare module 'isotope-layout' {
	export interface IsotopeOptions {
		itemSelector?: string
		layoutMode?: string
		originLeft?: boolean
		[key: string]: any
	}

	export default class Isotope {
		constructor(element: Element | string, options?: IsotopeOptions)
		arrange(options?: any): void
		reloadItems(): void
		layout(): void
		on(eventName: string, callback: Function): void
		destroy(): void
	}
}
