/*** 全局路由 (无需嵌套上左右整体布局) 整屏显示的页面 ***/
const globalRoutes = [
    {path: '/login', components: require('@/platform/common/views/Login'), name: 'login', meta: {title: '登录'}},
    {path: '*', components: require('@/platform/common/views/page404'), name: 'page404', meta: {title: '未找到页面'}},
    {path: '/card', components: require('@/mes/cardLogin'), name: 'card', meta: {title: '卡号登录'}},
    {path: '/aps/dhtGant/:id/:sf',
        name: 'dhtGant',
        component: () => import('@/mes/aps/views/dhtGant')
    },
    // {
    //   path:'/Purchase',
    //   name:'Purchase',
    //   component: () => import('@/mes/purchase/views/Purchase')
    // }
];

export default globalRoutes;
