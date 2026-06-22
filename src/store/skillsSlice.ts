import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { Middleware } from '@reduxjs/toolkit'
import type { RootState } from './store'

interface Skill {
	name: string
	range: number
}

interface SkillsState {
	skills: Skill[]
	status: 'idle' | 'loading' | 'succeeded' | 'failed'
	error: string | null | undefined
}

export const fetchSkills = createAsyncThunk(
	'skills/fetchSkills',
	async (_, { getState }) => {
		const state = getState() as RootState
		const stored = state.skills.skills
		if (stored.length > 0) {
			return stored
		}
		const response = await fetch('/api/skills')
		return (await response.json()) as Skill[]
	}
)

export const addSkill = createAsyncThunk(
	'skills/addSkill',
	async (newSkill: Skill) => {
		const response = await fetch('/api/skills', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(newSkill),
		})
		const data = (await response.json()) as Skill
		return data
	}
)

const initialState: SkillsState = {
	skills: JSON.parse(localStorage.getItem('skills') || '[]'),
	status: 'idle',
	error: null,
}

const skillsSlice = createSlice({
	name: 'skills',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(fetchSkills.pending, state => {
				state.status = 'loading'
			})
			.addCase(fetchSkills.fulfilled, (state, action: PayloadAction<Skill[]>) => {
				state.skills = action.payload
				state.status = 'succeeded'
				localStorage.setItem('skills', JSON.stringify(state.skills))
			})
			.addCase(fetchSkills.rejected, (state, action) => {
				state.status = 'failed'
				state.error = action.error.message
			})
			.addCase(addSkill.fulfilled, (state, action: PayloadAction<Skill>) => {
				state.skills.push(action.payload)
			})
	},
})

export const skillsLocalStorageMiddleware: Middleware<{}, RootState> =
	store => next => action => {
		const result = next(action)
		const skillsState = (store.getState() as RootState).skills
		localStorage.setItem('skills', JSON.stringify(skillsState.skills))
		return result
	}

export default skillsSlice.reducer
