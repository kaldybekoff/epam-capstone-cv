interface ExperienceInfo {
	company: string
	job: string
	description: string
}

interface ExperienceItem {
	date: string
	info: ExperienceInfo
}

const experienceData: ExperienceItem[] = [
	{
		date: '2013-2014',
		info: {
			company: 'Google',
			job: 'Front-end developer / php programmer',
			description:
				'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringil',
		},
	},
	{
		date: '2012',
		info: {
			company: 'Twitter',
			job: 'Web Developer',
			description:
				'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringil',
		},
	},
]
export default experienceData
