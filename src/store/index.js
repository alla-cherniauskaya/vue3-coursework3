import { createStore } from 'vuex'

export default createStore({
  state: {
    tasksNumber: 0
  },
  getters: {
    tasksNumberValue(state) {
      return state.tasksNumber
    }
  },
  mutations: {
    updateTaskNumber(state, payload) {
      state.tasksNumber = payload.tasksNumber
    }
  },
  actions: {
  },
  modules: {
  }
})
