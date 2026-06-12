/**
 * 全站路由配置
 */
import Vue from 'vue'
import Router from 'vue-router'
import config from '@/platform.config'              //平台前端配置文件
import http from '@/platform/utils/httpRequest'    //ajax 平台请求封装文件
import {clearLoginInfo} from '@/platform/utils'             //清除登录方法
import staticRouter from './staticRouter'           //用于开发环境的静态路由配置文件
import demoRoutes from './modules/demo'              //demo配置
import globalRoutes from './modules/global'         //全局路由(无需嵌套上左右整体布局的页面)
import VueCookie from 'vue-cookie'
import must from "@/platform/router"
//进度条
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import Layout from '@/platform/layouts/views/Index'

const originalPush = Router.prototype.push
Router.prototype.push = function push(location) {
    return originalPush.call(this, location).catch(err => err)
};
Vue.use(Router);
/** 布局下 main 视窗显示的页面
 *  具体格式请参考vue-router文档下的 routes  https://router.vuejs.org/zh/api/#routes
 *  注1：在此处定义的所有路由配置都不会整页展示，只会在右下的内容区域展示
 *  注2：meta属性，isTab 是否在标签页打开
 * */
const mainChildRoutes = [
    //为必须路由 请勿删除
    ...must,
    //为必须路由 请勿删除
    //...demoRoutes
];


/** 列入白名单的路由将不会鉴权 且不会请求菜单路由 **/
const whiteList = ["login","build","view","screenDisplay","init"];
//验证是否是白名单
function verifyWhiteList(path){
    path =  path.replace(/^\//, '');
    path = path.split('/');
    if(whiteList.indexOf(path[0])===-1){
        return false
    }
    return true
}

//应用名称
const appName = config.appName || VueCookie.get('appName');
/**主入口路由(需嵌套上左右整体布局)**/
const mainRoutes = {
    path: '/',
    component: Layout,  //引用的是平台提供的公共布局
    name: 'layout',
    //redirect: {path: '/platform/common/components/Home'},          //路径的重定向--登录后首次加载的路径
    // redirect: {path: '/Home'},          //路径的重定向--登录后首次加载的路径
    meta: {title: '首页'},
    children: mainChildRoutes,
    beforeEnter(to, from, next) {       //“/”独占路由守卫
        /** 判断cookie里是否存有token （请勿删除）
         *  存在则继续跳转，否则会跳转到登录页面
         * */
        let token = VueCookie.get('token');        //获取浏览器当前用户存在cookie里的token
        let isAdmin = VueCookie.get('isAdmin');    //获取是否是管理权限
        if (config.needLogin && (!token || !/\S/.test(token))) {          //如果token不存在
            console.warn("token is null");
            clearLoginInfo();           //清空本地的登录信息
            next({name: 'login'})       // 跳转至登录页面
        }
        next(); // 继续跳转
        /** 判断cookie里是否存有token （请勿删除） END*/
    },
};
/** 创建实例 **/
const router = new Router({
    mode: 'hash',                       // 改变hash(#后)不会重新加载页面
    scrollBehavior: () => ({y: 0}),     // 该方式只可以在history模式实现 用于定义切换页面时如何滚动
    isAddDynamicMenuRoutes: false,      // 是否已经添加动态(菜单)路由
    //首页路径
    homePage: "",
    routes: [
        mainRoutes,                 //layout 中 main 视窗内的页面
        ...globalRoutes,            //全局布局页面
    ]
});

/** router 全局路由守卫 **/
router.beforeEach((to, from, next) => {
    /** 添加动态(菜单)路由（请勿删除）**/
    //判断是否已经加载过动态菜单 或者 判断当前路由类型是否是全局类型
    if (router.options.isAddDynamicMenuRoutes || whiteList.indexOf(to.path) !== -1) {
        //继续跳转
        next()
    } else {
        //请求平台动态菜单接口
        http({
            url: http.adornUrl('/sysMenus/action/tree/' + appName),
            method: 'get',
            params: http.adornParams({})
        }).then(({data}) => {
            if (data && data.code === 40000) {
                //请求成功
                //数据为空
                if (data.list === undefined) {
                    data.list = []
                }
                // 是否加入本地配置的静态模拟路由
                if (config.allowStaticMenuRoutes && staticRouter.menuRoutes.length > 0) {
                    data.list = data.list.concat(staticRouter.menuRoutes)
                }
                //解析并添加动态菜单方法
                fnAddDynamicMenuRoutes(data.list);
                //将是否添加过动态菜单参数修改为true
                router.options.isAddDynamicMenuRoutes = true;
                //将动态菜单存放到本地
                sessionStorage.setItem('menuList', JSON.stringify(data.list || '[]'));
                //将用户权限数据存放到本地
                sessionStorage.setItem('permissions', JSON.stringify(data.perms || '[]'));
                //继续跳转
                //继续跳转
                //如果配置了首页路径，跳往首页地址
                if(config.homePageUrl){
                    router.push({name: router.options.homePage});
                }else{
                    //否则跳往第一个路由页面
                    console.log(mainRoutes.children[0])
                    next({...mainRoutes.children[0], replace: true})
                }
                //next({...to, replace: true})
            } else {
                //清空本地的存储
                sessionStorage.setItem('menuList', '[]');
                sessionStorage.setItem('permissions', '[]');
                //继续跳转
                next()
            }
        }).catch((e) => {
            //菜单求情失败 转跳回登录页面
            if (config.needLogin) {
                router.push({name: 'login'})
            } else {
                let menuArr = staticRouter.menuRoutes;
                fnAddDynamicMenuRoutes(menuArr);
                //将是否添加过动态菜单参数修改为true
                router.options.isAddDynamicMenuRoutes = true;
            }

        })

    }
    /** 添加动态(菜单)路由（请勿删除） END **/
});
router.afterEach(() => {
    NProgress.done()
});


/**
 * 判断当前路由类型, global: 全局路由, main: 主入口路由
 * @param {*} route 当前路由
 */
function fnCurrentRouteType(to, global) {
    let temp = [];
    for (let i = 0; i < global.length; i++) {
        //当前跳往路由是否存在 globalRoutes 中
        if (to.path === global[i].path) {
            //跳往的地址存在于 全局路由中
            return 'global'
        } else if (global[i].children && global[i].children.length >= 1) {  //当前全局路由是否有子路由
            temp = temp.concat(global[i].children)
        }
    }
    //如果没有子路由则返回 main
    //1.如果有子路由则判断当前路由是否存在于子路由中
    //2.如果没有子路由则直接返回 main
    return temp.length >= 1 ? fnCurrentRouteType(to, temp) : 'main'
}



/**
 * 添加动态(菜单)路由
 * @param {*} menuList 菜单列表
 * @param {*} routes 递归创建的动态(菜单)路由
 */
function fnAddDynamicMenuRoutes(menuList = [], routes = []) {
    //建立临时数组
    let temp = [];
    //判断是否配置了首页路径
    if (config.homePageUrl) {
        //菜单栏内加入首页配置
        menuList.unshift({
            icon: "aceicon aceicon-home",
            isTab: true,
            type: 1,
            id: "HomePage",
            name: config.homePageName,
            url: config.homePageUrl,
        });
        //router.options.homepagePath
        //从首页组件页面路径取出文件名
        let homepageUrls = config.homePageUrl.split('/');
        //路径保存至配置项里
        router.options.homePage = homepageUrls.join("-");
    }
    //遍历动态菜单数据
    for (let i = 0; i < menuList.length; i++) {
        //如果动态菜单数据由数据
        if (menuList[i].list && menuList[i].list.length >= 1) {         //如果当前菜单有子菜单
            //将子菜单存入临时数组
            temp = temp.concat(menuList[i].list);
        } else if (menuList[i].url && /\S/.test(menuList[i].url)) {     //判断路径是否存在 并且 不为空
            //去掉行首的 / 符号
            menuList[i].url = menuList[i].url.replace(/^\//, '');
            //以 / 符号截成数组
            let tempUrls = menuList[i].url.split('/');
            //tempUrls.splice(0,1);
            let name = tempUrls.join("-")
            let route = {
                path: tempUrls.join("/"),
                components: null,
                name: name,
                meta: {
                    id: menuList[i].id,
                    title: menuList[i].name,
                    isDynamic: true,
                    isTab: true,
                    iframeUrl: ''
                }
            };
            //  通过iframe展示
            //if (isURL(menuList[i].url)) {
            if (menuList[i].iframe === 1) {
                //route['path'] = `i-${menuList[i].id}`
                route['path'] = 'i-' + menuList[i].url.replace(/^\//, '');
                //route['name'] = `i-${menuList[i].id}`
                route['name'] = route['path'];
                route['meta']['iframeUrl'] = window.location.origin + '/' + menuList[i].url
            } else {
                try {
                    route['components'] = require(`@/${menuList[i].url}`) || null
                } catch (e) {
                    router.push({name: 'login'})
                }
            }
            //将动态获取到的菜单数据添加到 mainRoutes 的 children 里
            route.name === router.options.homePage ? mainRoutes.children.unshift(route) : mainRoutes.children.push(route);
        }
    }

    // 在 mainRoutes 的 children 里 结尾加入404页面
    if (temp.length >= 1) {
        fnAddDynamicMenuRoutes(temp, routes)
    } else {
        //将 main 404页面存入
        mainRoutes.children.push({
            name:"main404",
            path:"*",
            components:require(`@/platform/common/views/page404_03.vue`),
            meta:{
                isTab: true,
                title: "404"
            }
        });
        mainRoutes.name = 'main-dynamic';
        router.$addRoutes([
            mainRoutes,
            ...globalRoutes,
        ]);
        sessionStorage.setItem('dynamicMenuRoutes', JSON.stringify(mainRoutes.children || '[]'))
        // 在 mainRoutes 的 children 里 结尾加入404页面

    }
    //判断session里是否有动态添加的数据
    //hxy_bug

}

/**
 * 添加动态子路由router   “/”下的子路由  添加完成后自动跳转
 * @param {String} data menuRouter.components[componentName]里配置的组件信息用于动态加载
 * @param {Object} params 对象作为参数
 * @param {Object} isJump 是否跳转
 *
 * 使用方法
 this.$router.createDynamicRoute({
                //路由名称
                name:"",
                //路由地址
                path: '采购流程-2019-10-21-1-2-3-4',
                //引用组件地址
                url: 'test/views/ProcessShell',
                //标签页 title
                title: '采购流程-2019-10-21-1-2-3-4',
 }, {taskId: row.id})
 */

router.createDynamicRoute = function (data, query = {}, jump = true) {
    // let dynamicRoutes
    //获取时间戳
    let dateTime = new Date().getTime();
    let route = {
        path: data.path,
        name: data.name,
        meta: {
            isTab: true,
            title: data.title,
            isDynamicRoute: true
        }
    };
    //通过路径载入组件
    route.component = resolve => require(['@/' + data.url], resolve);
    //获取当前路由信息
    mainRoutes.children.push(route);
    router.$addRoutes([
            mainRoutes,
            ...globalRoutes
        ]
    );
    //跳转页面
    jump && router.push({name: route.name, query: query});
};


/**
 * 添加动态子路由router   “/”下的子路由  添加完成后自动跳转
 * @param {Object} data
 *
 * 使用方法
 this.$router.createDynamicRoute({
                //路由地址
                path: '采购流程-2019-10-21-1-2-3-4',
                //引用组件地址
                url: 'test/views/ProcessShell',
                //标签页 title
                title: '采购流程-2019-10-21-1-2-3-4',

 },{
                    flowCode:'dsadsa',
                    id:'dsaddas'
                })
 */
router.openWindow = function (data = {path: '', title: '', url: "", query: {}, params: {}}) {
    // let dynamicRoutes
    let route = {
        path: data.path,
        name: data.path,
        meta: {
            isTab: true,
            title: data.title,
            isDynamicRoute: true
        }
    };
    //通过路径载入组件
    route.component = resolve => require(['@/' + data.url], resolve);
    //获取当前路由信息
    mainRoutes.children.push(route);
    router.$addRoutes([
            mainRoutes,
            ...globalRoutes
        ]
    );
    //跳转页面
    router.push({name: route.name, query: data.query, params: data.params});

};

/**
 * 通过flowCode 或 flowCode+formId  打开任务实例窗口
 * @param {String} obj.flowCode  流程标识。
 * @param {String} obj.formId  业务表单ID也称businessId。
 * @param {String} obj.taskId  任务实例ID
 * @param {Object} obj.query   自定义路径参数
 * @param {Object} obj.params  自定义对象参数
 * **/
router.openTaskWindow = function (obj = {flowCode: '', formId: '', taskId: '', query: null, params: {}}) {
    let params = {};
    let routeQuery = {};
    Object.assign(routeQuery, obj.query);
    //判断formId是否存在，存在是访问任务实例，不存在则是发起新任务
    //获取流程模型及业务相关信息
    //判断传入的是taskId 还是flowCode
    if (obj.taskId) {
        params.taskId = obj.taskId;
        routeQuery.taskId = obj.taskId;
        http({
            url: http.adornWorkFlowUrl('bpm/getFlowModelByTaskId'),
            method: 'get',
            params: http.adornParams(params)
        }).then(({data}) => {
            if (data.code === 40000) {
                let flowModel = JSON.parse(data.flowModel);
                let tabName = "";
                tabName = data.flowNo;
                let id = data.flowInstanceId;
                router.openWindow({
                    //路由地址
                    path: id,
                    //引用组件地址
                    //src/platform/common/components/processShell@v2/index.vue
                    url: 'platform/common/components/processShell@v2/index.vue',
                    //标签页 title
                    title: tabName,
                    query: routeQuery,
                    params: obj.params
                });
            }
        })
    } else {
        params.flowCode = obj.flowCode;
        routeQuery.flowCode = obj.flowCode;
        if (obj.formId) {
            params.businessKey = obj.formId;
            routeQuery.formId = obj.formId;
        }
        ;
        http({
            url: http.adornWorkFlowUrl('bpm/getFlowModelByCode'),
            method: 'get',
            params: http.adornParams(params)
        }).then(({data}) => {
            if (data.code === 40000) {
                let flowModel = JSON.parse(data.flowModel);
                let tabName = "";
                if (obj.formId) {
                    //如果是新建状态  获取流程名称作为标签名称
                    tabName = data.flowNo;
                } else {
                    //如果已经发起任务  则是获取文本好作为标签名称
                    tabName = flowModel.name;
                }
                let id = data.flowInstanceId;
                router.openWindow({
                    //路由地址
                    path: id,
                    //引用组件地址
                    url: 'platform/common/components/processShell@v2/index',
                    //标签页 title
                    title: tabName,
                    query: routeQuery,
                    params: obj.params
                });
            }
        })
    }

};

router.$addRoutes = (params) => {
    router.matcher = new Router({mode: 'history'}).matcher;
    router.addRoutes(params)
};
export default router
