//IE9 兼容垫片  必须在头部引入
import '@babel/polyfill';
import promise from 'es6-promise';
promise.polyfill();

import Vue from "vue";
import httpRequest from './utils/httpRequest'
import index from './layouts/views/Index'
//GUID 权限验证
import { getAppName, getUid, isAuth } from './utils'
import ElementUI from "element-ui";
import config from '@/platform.config'
import VueCookie from 'vue-cookie'
import platformStore from './store'
import $store from "@/store"
//Animate.css CSS3 动画
//import 'animate.css'
//字体图标 font-awesome
import "font-awesome/css/font-awesome.min.css";
//样式文件
import './assets/scss/index.scss';
//js 函数库、工具类
import 'xe-utils';
//vxe 表格
import 'vxe-table/lib/index.css';
//vue-codemirror
import 'codemirror/lib/codemirror.css';
import "codemirror/theme/shadowfox.css";
import 'codemirror/mode/htmlmixed/htmlmixed.js';
import 'codemirror/mode/javascript/javascript.js'
import 'codemirror/addon/hint/javascript-hint.js'
import VueCodemirror from 'vue-codemirror'
Vue.use(VueCodemirror);

//自定义布局组件
import VueGridLayout from 'vue-grid-layout';
Vue.component('GridLayout', VueGridLayout.GridLayout); // 注册GridLayout组件
Vue.component('GridItem', VueGridLayout.GridItem); // 注册GridItem组件
// GridLayout: VueGridLayout.GridLayout,
//     GridItem: VueGridLayout.GridItem
//vxe-table 全局筛选组件
import("@/platform/common/components/vxe-table-filter/index.js");
import VXETable from 'vxe-table'

import splitPane from 'vue-splitpane'
import upperFirst from "lodash/upperFirst";
import camelCase from "lodash/camelCase";


//全屏滚动
import 'fullpage.js/vendors/scrolloverflow' // Optional. When using scrollOverflow:true
import VueFullPage from 'vue-fullpage.js'

Vue.use(VueFullPage);

//全局事件
//import de from "element-ui/src/locale/lang/de";
//mock数据模拟
//import "./mock/index"

//import {getAppName} from "@/platform/utils";
import eventBus from "@/utils/eventBus"
Vue.prototype.$http = httpRequest; // ajax请求方法
Vue.prototype.isAuth = isAuth; // 权限方法
Vue.prototype.getUid = getUid; // 获取唯一ID
Vue.prototype.platformConfig = config;  // 平台全局配置对象
Vue.use(VueCookie);  //cookie操作
Vue.use(VXETable);   //vxe-table 表格
Vue.use(ElementUI, { size: 'small', zIndex: 3000 });
Vue.component('split-pane', splitPane); // 注册split-pane组件

/*** store 载入平台所需模块    注：必须放在前边，下方文件依赖于store！！  **/
for (let key in platformStore) {
    $store.registerModule(key, platformStore[key]);
}
/*** store 载入平台所需模块 END  **/


/** 重置主题样式 **/
let theme = localStorage.getItem('theme-style');
theme = theme ? theme : 'light'
$('link[id$=-theme]').each(function (index, item) {
    if (new RegExp(`^${theme}-theme$`).test($(item).attr('id'))) {
        $(item).removeAttr('disabled')
    } else {
        $(item).attr('disabled', 'disabled')
    }
});
/** 重置主题样式 END**/


/** 配置放到vue实例 **/
Vue.prototype.platformConfig = config;



/** 配置放到vue实例 **/
document.title = config.sidebarNavTitle;



/** 将 globalComponents 里的文件 注册全局 **/
const requireComponent = require.context(
    // 其组件目录的相对路径
    '../globalComponents',
    // 是否查询其子目录
    true,
    // 匹配基础组件文件名的正则表达式
    /.+/
);
console.log(requireComponent.keys())
requireComponent.keys().forEach(fileName => {
    // 获取组件配置
    const componentConfig = requireComponent(fileName);

    // 获取组件的 PascalCase 命名
    console.log(fileName)
    const componentName = upperFirst(
        camelCase(
            // 获取和目录深度无关的文件名
            fileName
                .split('/')
                .pop()
                .replace(/\.\w+$/, '')
        )
    );
    console.log('+1+',fileName)
    // 全局注册组件
    Vue.component(
        componentName,
        // 如果这个组件选项是通过 `export default` 导出的，
        // 那么就会优先使用 `.default`，
        // 否则回退到使用模块的根。
        componentConfig.default || componentConfig
    )
});
/** 将 globalComponents 里的文件 注册全局 EN **/




// 定义 install 方法 实例
const install = function (dsadsa, vueExample) {

};


// 判断是否是直接引入文件
if (typeof window !== 'undefined' && window.Vue) {
    install(window.Vue);
}

export default {
    install// 导出的对象必须具备一个 install 方法
}
