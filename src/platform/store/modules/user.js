export default {
  namespaced: true,
  state: {
    id: 0,
    name: '',
    realName: '',
    updatePasswordTime: null,
    currUserSecret:[]
  },
  mutations: {
    updateId (state, id) {
      state.id = id
    },
    setUpdatePasswordTime (state, updatePasswordTime) {
      state.updatePasswordTime = updatePasswordTime
    },
    updateName (state, name) {
      state.name = name
    },
    updateRealName (state, realName) {
      state.realName = realName
    },
    updateCurrUserSecret(state,newData){
      //2

      state.currUserSecret = newData;
    }
  }
}
