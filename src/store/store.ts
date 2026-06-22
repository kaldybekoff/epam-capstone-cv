import { configureStore } from '@reduxjs/toolkit'
import educationReducer from './educationSlice'
import skillsReducer, { skillsLocalStorageMiddleware } from './skillsSlice'

export const store = configureStore({
	reducer: {
		education: educationReducer,
		skills: skillsReducer,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(skillsLocalStorageMiddleware),
}) as ReturnType<typeof configureStore>

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
