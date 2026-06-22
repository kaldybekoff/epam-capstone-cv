import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'

interface EducationItem {
	date: number
	title: string
	description: string
}

interface EducationState {
	items: EducationItem[]
	status: 'idle' | 'loading' | 'succeeded' | 'failed'
	error: string | null | undefined
}

export const fetchEducations = createAsyncThunk(
	'education/fetchEducations',
	async () => {
		const response = await fetch('/api/educations')
		const data = (await response.json()) as EducationItem[]
		return data
	}
)

const initialState: EducationState = {
	items: [],
	status: 'idle',
	error: null,
}

const educationSlice = createSlice({
	name: 'education',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(fetchEducations.pending, state => {
				state.status = 'loading'
			})
			.addCase(
				fetchEducations.fulfilled,
				(state, action: PayloadAction<EducationItem[]>) => {
					state.status = 'succeeded'
					state.items = action.payload
				}
			)
			.addCase(fetchEducations.rejected, (state, action) => {
				state.status = 'failed'
				state.error = action.error.message
			})
	},
})

export default educationSlice.reducer
