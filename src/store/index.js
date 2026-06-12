import Vue from 'vue'
import Vuex from 'vuex'
import dict from './modules/dict'
import tagsView from './modules/tagsView'
import getters from './getters'
Vue.use(Vuex);

const store = new Vuex.Store({
  modules: {
    dict,
    tagsView
  },
  getters,
  state: {},
  mutations: {},
  strict: process.env.NODE_ENV !== 'production'
})

export default store
