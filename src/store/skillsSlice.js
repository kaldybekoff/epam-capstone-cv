import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const fetchSkills = createAsyncThunk(
	'skills/fetchSkills',
	async (_, { getState }) => {
		const stored = getState().skills.skills
		if (stored.length > 0) {
			return stored
		}
		const response = await fetch('/api/skills')
		return await response.json()
	}
)

export const addSkill = createAsyncThunk('skills/addSkill', async newSkill => {
	const response = await fetch('/api/skills', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(newSkill),
	})
	const data = await response.json()
	return data
})

const skillsSlice = createSlice({
	name: 'skills',
	initialState: {
		skills: JSON.parse(localStorage.getItem('skills')) || [],
		status: 'idle',
		error: null,
	},
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(fetchSkills.pending, state => {
				state.status = 'loading'
			})
			.addCase(fetchSkills.fulfilled, (state, action) => {
				state.skills = action.payload
				state.status = 'succeeded'
				localStorage.setItem('skills', JSON.stringify(state.skills))
			})
			.addCase(fetchSkills.rejected, (state, action) => {
				state.status = 'failed'
				state.error = action.error.message
			})
			.addCase(addSkill.fulfilled, (state, action) => {
				state.skills.push(action.payload)
			})
	},
})

export const skillsLocalStorageMiddleware = store => next => action => {
	const result = next(action)
	const skillsState = store.getState().skills
	localStorage.setItem('skills', JSON.stringify(skillsState.skills))
	return result
}

export default skillsSlice.reducer
