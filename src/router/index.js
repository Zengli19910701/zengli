/**
 * 全站路由配置
 */
import Vue from 'vue'
import Router from 'vue-router'
import platformConfig from '@/platform.config'              //平台前端配置文件
import http from '@/platform/utils/httpRequest'    //ajax 平台请求封装文件
import {clearLoginInfo} from '@/utils'             //清除登录方法
import staticRouter from './staticRouter'           //用于开发环境的静态路由配置文件

import globalRoutes from './modules/global'         //全局路由(无需嵌套上左右整体布局的页面)
import demo from './modules/demo'         //全局路由(无需嵌套上左右整体布局的页面)
import mesRouter from './modules/mesRouter'
import VueCookie from 'vue-cookie'
import must from "@/platform/router"
//import store from "@/store"
import $http from "@/platform/utils/httpRequest";
//进度条
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import {
    MessageBox,
} from 'element-ui';

Vue.prototype.$confirm = MessageBox.confirm;

const originalPush = Router.prototype.push;
Router.prototype.push = function push(location) {
    return originalPush.call(this, location).catch(err => {
        return err
    })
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
    ...demo,
    ...mesRouter
];


/** 列入白名单的路由将不会鉴权 且不会请求菜单路由 **/
const whiteList = ["login", "build", "view", "screenDisplay", "init", "card"];

//验证是否是白名单
function verifyWhiteList(path) {
    path = path.replace(/^\//, '');
    path = path.split('/');
    if (whiteList.indexOf(path[0]) === -1) {
        return false
    }
    return true
}

//应用名称
const appName = platformConfig.appName || VueCookie.get('appName');
/**主入口路由(需嵌套上左右整体布局)**/
const mainRoutes = {
    path: '/',
    components: require('@/platform/layouts/views/Index'),  //引用的是平台提供的布局
    name: 'layout',
    //redirect: {path: '/'},          //路径的重定向--登录后首次加载的路径
    // redirect: to => {
    //     //1.判断是否有自定义首页
    //     //2.如果没有自定义首页 跳到动态路由的第一个
    //     // return 重定向的 字符串路径/路径对象
    // },
    meta: {title: '首页'},
    children: mainChildRoutes,
    beforeEnter(to, from, next) {
        //获取cookie
        let token = VueCookie.get('token');
        let isAdmin = VueCookie.get('isAdmin');
        let appName = VueCookie.get('appName');
        if (!token || !/\S/.test(token)) {
            clearLoginInfo();
            next({path: '/login'}) // 跳转至登录页面
            return
        }
        next() // 继续跳转
    }
};

/** 创建实例 **/
const router = new Router({
    mode: 'hash',                       // 改变hash(#后)不会重新加载页面
    scrollBehavior: () => ({y: 0}),     // 该方式只可以在history模式实现 用于定义切换页面时如何滚动
    isAddDynamicMenuRoutes: false,      // 是否已经添加动态(菜单)路由
    homeName: '',                        //首页路径
    routes: [
        mainRoutes,                 // "/"路径下 main 视窗内的页面
        ...globalRoutes,            //全局布局页面
        ...demo,
        ...mesRouter
    ]
});
router.$addRoutes = (params) => {
    router.matcher = new Router({mode: 'history'}).matcher;
    router.addRoutes(params)
};
/** router 全局路由守卫 **/
router.beforeEach((to, from, next) => {
    NProgress.start();
    let token = VueCookie.get('token');
    /**
     * 1.判断是否存在token
     *      1）token存在
     *
     *
     * */
    if (token) {  //判断是否存在token
        if (to.path === '/login') { //判断是否是前往登录页
            next();  //直接前往登录页
            NProgress.done()
        } else {
            if (router.options.isAddDynamicMenuRoutes || verifyWhiteList(to.path)) { //判断是否已经加载过动态菜单 或者 判断当前跳往路由是否存在于白名单
                //继续跳转
                next()
            } else {
                http({   //请求平台动态菜单接口
                    url: http.adornUrl('/sysMenus/action/tree/' + appName),
                    method: 'get',
                    params: http.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        let menu = data.list;
                        //数据为空
                        if (menu === undefined) {  //不为空
                            menu = []
                        }
                        if (platformConfig.allowStaticMenuRoutes && staticRouter.menuRoutes.length > 0) {  // 是否加入本地配置的静态模拟路由
                            menu = menu.concat(staticRouter.menuRoutes)
                        }

                        //解析并添加动态菜单方法
                        fnAddDynamicMenuRoutes(menu, to);
                        //将是否添加过动态菜单参数修改为true
                        router.options.isAddDynamicMenuRoutes = true;
                        //将首页配置添加到左侧菜单
                        if (platformConfig.homePageUrl) {
                            menu.unshift({
                                icon: "aceicon aceicon-home",
                                isTab: true,
                                id: platformConfig.homePageUrl,
                                name: platformConfig.homePageName,
                                url: platformConfig.homePageUrl,
                                type: 1
                            })
                        }
                        sessionStorage.setItem('menuList', JSON.stringify(menu || '[]'));
                        //将用户权限数据存放到本地
                        sessionStorage.setItem('permissions', JSON.stringify(data.perms || '[]'));
                        //如果配置了首页路径，跳往首页地址
                        //next(mainRoutes.children[0])
                        let toPath = to.path.replace(/^\//, '').toLowerCase();

                        //前往页面是否存在
                        let toPage = mainRoutes.children.filter((item, index) => {
                            let itemPath = item.path.replace(/^\//, '').toLowerCase();  //去除路径头部的“/”
                            return itemPath === toPath
                        });
                        if (toPage.length > 0) {
                            next({path: to.path, query: to.query})
                        } else {
                            next(mainRoutes.children[0])        //跳往首页
                        }
                        //defaultJumpPath()
                    } else {
                        //请求发生错误 非40000
                        next()
                    }
                }).catch((e) => {
                    console.error('AddMenuRoutesError', e);
                    //菜单求情失败 转跳回登录页面
                })

            }
        }
    } else { //当token不存在
        //当用户没登录
        if (verifyWhiteList(to.path)) { // 在免登录白名单，直接进入
            next()
        } else {
            //否则跳往登录页
            console.warn('token is null');
            next({path: '/login'}) // 否则全部重定向到登录页
            NProgress.done() // if current page is login will not trigger afterEach hook, so manually handle it
        }
    }


    /** 添加动态(菜单)路由（请勿删除） END **/
});
/**
 *  路由全局拦截
 *
 * */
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
    let childrenList = [];
    //判断是否配置了首页路径
    //遍历动态菜单数据
    for (let i = 0; i < menuList.length; i++) {
        if (menuList[i].list && menuList[i].list.length >= 1) {  //如果动态菜单子菜单数据不为空
            childrenList = childrenList.concat(menuList[i].list)
        } else if (menuList[i].url && /\S/.test(menuList[i].url)) {   //路径里不应有空字符
            let componentUrl = menuList[i].url.replace(/^\//, '');  //去除路径头部的“/”
            let tempUrls = componentUrl.split('/');  //以“/ ”分割
            let route = {
                path: tempUrls.join("-"),  //路径以 - 拼接
                components: null,
                name: tempUrls.join("-"),  //名称以 - 拼接
                meta: {
                    id: menuList[i].id,
                    title: menuList[i].name,
                    isDynamic: true,
                    isTab: true,
                    iframeUrl: '',
                    iframe: 0
                }
            };
            //  通过iframe展示
            if (menuList[i].iframe === 1) {  //如果是iframe展示
                route['path'] = 'i-' + menuList[i].url.replace(/^\//, '');
                route['name'] = route['path'];
                route['meta']['iframeUrl'] = window.location.origin + '/' + menuList[i].url
            } else {
                try {
                    route['components'] = require(`@/${componentUrl}`) || null
                } catch (e) {
                    router.push({name: 'login'})
                }
            }
            mainRoutes.children.push(route)
        }
    }
    if (childrenList.length >= 1) {  //如果存在子路由
        fnAddDynamicMenuRoutes(childrenList, routes)  //重新执行动态路由加载方法
    } else {
        //mainRoutes.name = 'main-dynamic';
        if (platformConfig.homePageUrl) {  //判断是否配有自定义首页
            addHomeRoute();      //添加首页路由
        } else {
            //没有配置自定义首页
            if (mainRoutes.children.length > 0) {
                router.options.homeName = mainRoutes.children[0].name;      //将动态路由中的第一个设为首页
            }

        }
        //添加动态路由
        router.$addRoutes([
            mainRoutes,
            ...globalRoutes,
        ]);
        sessionStorage.setItem('dynamicMenuRoutes', JSON.stringify(mainRoutes.children || '[]'))
    }
}

//添加首页方法
function addHomeRoute() {
    //将首页的配置放到mainRouter 的 children 中
    let homePageUrl = platformConfig.homePageUrl.replace(/^\//, '');
    let homeUrl = homePageUrl.split('/');
    let homeName = homeUrl.join("-");
    let homeRoute = {
        path: homeName,  //路径以 - 拼接
        components: require(`@/${homePageUrl}`) || null,
        name: homeName,  //名称以 - 拼接
        meta: {
            id: platformConfig.homePageUrl,
            title: platformConfig.homePageName,
            isDynamic: true,
            isTab: true,
            iframeUrl: '',
            iframe: 0
        }
    };

    router.options.homeName = homeName;
    mainRoutes.children.unshift(homeRoute);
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
            ...globalRoutes,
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
    let componentUrl = 'platform/common/components/processShell@v2/index.vue';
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
                    //src/pages/common/components/processShell@v2/index.vue
                    url: componentUrl,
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
                    url: componentUrl,
                    //标签页 title
                    title: tabName,
                    query: routeQuery,
                    params: obj.params
                });
            }
        })
    }

};


export default router
