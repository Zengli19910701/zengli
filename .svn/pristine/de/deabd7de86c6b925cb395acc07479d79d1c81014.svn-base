import cloneDeep from 'lodash/cloneDeep'
export default {
    namespaced: true,
    state: {
        bgImgUrl: '',
        bgLogoUrl: '',
        themeOption : {
            theme: "custom-light" // 亮色：custom-light 暗色：custom-dark  带背景：custom-light theme-bg
            , backgroundImage: ""   //背景图片地址
            , sidebarBgColor: ""  //侧边栏菜单背景色
            , sidebarTitleBg: ""  //侧边栏菜单标题背景
        },
        windowWidth: 0,
        menuList: [],
        groupTree: [],
        //密级5待定4非密4一般2重要1核心
        userSecretLevel: [
            {
                id: 1,
                name: '核心'
            }, {
                id: 2,
                name: '重要'
            }, {
                id: 3,
                name: '一般'
            }, {
                id: 4,
                name: '内部'
            }, {
                id: 5,
                name: '非密'
            }
        ],
        defaultUserSecretLevel: [
            {
                id: 1,
                name: '核心'
            }, {
                id: 2,
                name: '重要'
            }, {
                id: 3,
                name: '一般'
            }, {
                id: 4,
                name: '内部'
            }, {
                id: 5,
                name: '非密'
            }
        ],
        //密级5非密4内部3秘密2机密1绝密
        secretLevel: [
            {
                id: 1,
                name: '绝密'
            }, {
                id: 2,
                name: '机密'
            }, {
                id: 3,
                name: '秘密'
            }, {
                id: 4,
                name: '内部'
            }, {
                id: 5,
                name: '非密'
            }
        ],
        defaultSecretLevel: [
            {
                id: 1,
                name: '绝密'
            }, {
                id: 2,
                name: '机密'
            }, {
                id: 3,
                name: '秘密'
            }, {
                id: 4,
                name: '内部'
            }, {
                id: 5,
                name: '非密'
            }
        ],
        //随机颜色
        color: [
            '#16a085',
            '#2980b9',
            '#2c3e50',
            '#f1c40f',
            '#9b59b6',
            '#e74c3c',
            '#1abc9c',
            '#00838F',
            '#f39c12',
            '#7f8c8d',
            '#558B2F',
            '#9E9D24',
            '#F9A825',
            '#FF8F00',
            '#EF6C00',
            '#D84315',
            '#4E342E',
            '#424242',
            '#37474F',
        ],
        //左侧菜单数据
        aside: {
            //左侧菜单收缩
            collapse: true,
            data: {}
        },
        //收缩
        //配色方案

        //弹窗显示状态
        popShow: {
            //添加集团弹窗
            AddGroup: false,
            //添加业务单元弹窗
            AddBusinessUnit: false
        },
        groupList: null,
        groupNum: 0,
        // 登录者所属角色列表
        roles: null,
        // 记住登录名
        rememberUserName: false,
        // 7天内免登录  和cookie有关
        readWithoutLogin: false,
        // 当前appName
        appName: 'bpmApi.js',
        // app列表
        apps: [],
        //请求全局加载
        globalLoading: false
    },
    mutations: {
        setThemeOption(state, val){
            state.themeOption = val;
        },
        setTheme(state, val){
            state.themeOption.theme = val;
            localStorage.setItem("themeOption",JSON.stringify(state.themeOption));
        },
        setBackgroundImage(state, val){
            state.themeOption.backgroundImage = val;
            localStorage.setItem("themeOption",JSON.stringify(state.themeOption));
        },
        setSidebarBgColor(state, val){
            state.themeOption.sidebarBgColor = val;
            localStorage.setItem("themeOption",JSON.stringify(state.themeOption));
        },
        setSidebarTitleBg(state, val){
            state.themeOption.setSidebarTitleBg = val;
            localStorage.setItem("themeOption",JSON.stringify(state.themeOption));
        },

        setGlobalLoading(state, val) {
            state.globalLoading = val
        },
        setSecretLevel(state, val) {
            state.secretLevel = state.defaultSecretLevel.slice(val - 1);
            state.userSecretLevel = state.defaultUserSecretLevel.slice(val - 1)
        },
        setApps(state, val) {
            state.apps = val
        },
        setBgImgUrl(state, val) {
            state.bgImgUrl = val
        },
        setBgLogoUrl(state, val) {
            state.bgLogoUrl = val
        },
        setAppName(state, val) {
            state.appName = val
        },
        setRememberUserName(state, val) {
            state.rememberUserName = val
        },
        setReadWithoutLogin(state, val) {
            state.readWithoutLogin = val
        },
        setGroupList(state, val) {
            state.groupList = val
        },
        setGroupNum(state, val) {
            state.groupNum = val
        },
        setRoles(state, val) {
            state.roles = val
        },
        setWindowWidth(state, val) {
            state.windowWidth = val
        },
        popShow(state, popName, show) {
            state.popsShow[popName] = show
        },
        updateMenuList(state, list) {
            state.menuList = list
        },
        updateGroupTree(state, groupTree) {
            state.groupTree = groupTree
        },
        // 重置vuex本地储存状态
        resetStore(state) {
            Object.keys(state).forEach((key) => {
                state[key] = cloneDeep(window.storeState[key])
            })
        }
    }
}
