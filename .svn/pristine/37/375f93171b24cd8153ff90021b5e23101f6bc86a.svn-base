//IE9 兼容垫片  必须在头部引入
import '@babel/polyfill'
import promise from 'es6-promise'
promise.polyfill()
//IE10 IE11 兼容垫片 END

import Vue from 'vue' //Vue
import router from './router' //路由管理
import App from './App.vue' //入口
import store from './store' //缓存管理
import platform from './platform'
import httpRequest from './utils/httpRequest'
import 'xe-utils'
import VXETable from 'vxe-table'
import 'vxe-table/lib/style.css'
import './assets/scss/index.scss'

Vue.use(VXETable)

import gantt from 'dhtmlx-gantt'
Vue.use(gantt)

// 保存整站vuex本地储存初始状态
import cloneDeep from 'lodash/cloneDeep'
window.storeState = cloneDeep(store.state)

process.env.NODE_ENV === 'development' && require('@/mock/demo.js')

Vue.use(platform)

//引入百度地图插件
import BaiduMap from 'vue-baidu-map'
Vue.use(BaiduMap, {
  // ak 是在百度地图开发者平台申请的密钥 详见 http://lbsyun.baidu.com/apiconsole/key */
  ak: 'SUhxVrHGEwBE6vMlTnkS444i1acrZS0m'
})

// 引入echarts
import echarts from 'echarts'
Vue.prototype.$echarts = echarts

//引入highcharts 画甘特图
import HighchartsVue from 'highcharts-vue'
import Highcharts from 'highcharts/highcharts'
import stockInit from 'highcharts/modules/stock'

stockInit(Highcharts)
Vue.use(HighchartsVue)

// 给 vue 实例挂载属性，属性名自行定义：
Vue.prototype.$XPrint = VXETable.print

// //main card全屏布局组件
// import SubPageCardBox from '@/platform/common/components/SubPageCardBox'
// Vue.component('sub-page-card-box', SubPageCardBox);

//main card全屏布局组件
import SinglePage from '@/mes/components/SinglePage'
Vue.component('single-page', SinglePage)

import SplitPage from '@/mes/components/SplitPage'
Vue.component('split-page', SplitPage)

import SplitComplexPage from '@/mes/components/SplitComplexPage'
Vue.component('split-complex-page', SplitComplexPage)

// axios 挂载全局
Vue.prototype.appHttp = httpRequest // ajax请求方法
/*** 创建Vue实例 组件注册 */
//console.log('路由',router);
new Vue({
  router,
  store,
  render: h => h(App),
  created() {}
}).$mount('#app')
