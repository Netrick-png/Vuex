import { createStore } from 'vuex'

const loadHabits = () => {
  const saved = localStorage.getItem('habits_vite')
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch (e) {
      console.error('Ошибка загрузки', e)
      return []
    }
  }
  return []
}

const saveHabits = (habits) => {
  localStorage.setItem('habits_vite', JSON.stringify(habits))
}

const loadTheme = () => {
  const saved = localStorage.getItem('habit_theme')
  if (saved && ['light', 'dark', 'system'].includes(saved)) {
    return saved
  }
  return 'light'
}

export default createStore({
  state: {
    habits: loadHabits(),
    theme: loadTheme() 
  },
  
  getters: {
    allHabits: (state) => state.habits,
    totalHabits: (state) => state.habits.length,
    completedTodayCount: (state) => {
      return state.habits.filter(habit => habit.completed).length
    },
    completionRate: (state, getters) => {
      if (getters.totalHabits === 0) return 0
      return Math.round((getters.completedTodayCount / getters.totalHabits) * 100)
    },
    isPerfect: (state, getters) => {
      return getters.totalHabits > 0 && getters.completedTodayCount === getters.totalHabits
    },

    currentTheme: (state) => state.theme
  },
  
  mutations: {
    ADD_HABIT(state, habit) {
      state.habits.push(habit)
      saveHabits(state.habits)
    },
    TOGGLE_HABIT(state, id) {
      const habit = state.habits.find(h => h.id === id)
      if (habit) {
        habit.completed = !habit.completed
        saveHabits(state.habits)
      }
    },
    DELETE_HABIT(state, id) {
      state.habits = state.habits.filter(h => h.id !== id)
      saveHabits(state.habits)
    },
    CLEAR_ALL_HABITS(state) {
      state.habits = []
      saveHabits(state.habits)
    },
    LOAD_HABITS(state, habits) {
      state.habits = habits
      saveHabits(state.habits)
    },
    
    SET_THEME(state, theme) {
      state.theme = theme
      localStorage.setItem('habit_theme', theme)
    }
  },
  
  actions: {
    addHabit({ commit }, habitName) {
      const newHabit = {
        id: Date.now(),
        name: habitName,
        completed: false,
        createdAt: new Date().toISOString(),
      }
      commit('ADD_HABIT', newHabit)
    },
    toggleHabit({ commit }, id) {
      commit('TOGGLE_HABIT', id)
    },
    deleteHabit({ commit }, id) {
      commit('DELETE_HABIT', id)
    },
    clearAllHabits({ commit }) {
      commit('CLEAR_ALL_HABITS')
    },
    importHabits({ commit }, habits) {
      commit('LOAD_HABITS', habits)
    },

    setTheme({ commit }, theme) {
      commit('SET_THEME', theme)
    }
  }
})