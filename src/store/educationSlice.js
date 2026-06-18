import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const fetchEducations = createAsyncThunk(
	'education/fetchEducations',
	async () => {
		const response = await fetch('/api/educations')
		const data = await response.json()
		return data
	}
)

const educationSlice = createSlice({
	name: 'education',
	initialState: {
		items: [],
		status: 'idle',
		error: null,
	},
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(fetchEducations.pending, state => {
				state.status = 'loading'
			})
			.addCase(fetchEducations.fulfilled, (state, action) => {
				state.status = 'succeeded'
				state.items = action.payload
			})
			.addCase(fetchEducations.rejected, (state, action) => {
				state.status = 'failed'
				state.error = action.error.message
			})
	},
})

export default educationSlice.reducer
