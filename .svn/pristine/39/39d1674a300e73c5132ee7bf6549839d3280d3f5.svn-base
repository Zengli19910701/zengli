export default {
    namespaced: true,
    state: {
        // 布局类型 单页 选项卡多页
        layout: "",
        allowMsgAutoEject: true,
        // 页面文档可视高度(随窗口改变大小)
        documentClientHeight: 0,
        // 页面文档可视宽度(随窗口改变大小)
        documentClientWidth: 0,
        // 侧边栏, 折叠状态
        sidebarFold: false,
        // 侧边栏, 菜单
        menuList: [],
        menuActiveName: '',
        imgPath: '',
        exitAvatar: false,
        //表单默认选项
        defaultOption: {
            //用户密级  密级  ： 5非密 4内部 3秘密 2机密 1绝密
            secretLevel: [
                {id: 1, name: '绝密'},
                {id: 2, name: '机密'},
                {id: 3, name: '秘密'},
                {id: 4, name: '内部'},
                {id: 5, name: '非密'}

            ],
            //性别
            gender: [
                {id: 0, name: '男'},
                {id: 1, name: '女'}
            ]

        },
        // 主入口标签页
        mainTabs: [],
        mainTabsActiveName: '',
        showMessageBar: false,
        refreshCurrentWindow: '1',
        unReadedMessages: [],
        unReadedMessagesNum: 0,
        latestMessage: null,
        socketWorker: null,
        backgroundImageUrl: "img/background-img/01.jpg",

    },
    mutations: {
        updateAllowMsgAutoEject(state, is) {
            state.allowMsgAutoEject = is;
        },

        updateSocketWorker(state, socketWorker) {
            state.socketWorker = socketWorker
        },
        updateRefreshCurrentWindow(state, refreshCurrentWindow) {
            state.refreshCurrentWindow = refreshCurrentWindow
        },
        updateLatestMessage(state, latestMessage) {
            state.latestMessage = latestMessage
        },
        updateUnReadedMessagesNum(state, unReadedMessagesNum) {
            state.unReadedMessagesNum = unReadedMessagesNum
        },
        updateUnReadedMessages(state, unReadedMessages) {
            state.unReadedMessages = unReadedMessages
        },
        updateShowMessageBar(state, showMessageBar) {
            state.showMessageBar = showMessageBar
        },
        updateImgPath(state, imgPath) {
            state.imgPath = imgPath
        },
        updateExitAvatar(state, exitAvatar) {
            state.exitAvatar = exitAvatar
        },
        updateDocumentClientHeight(state, height) {
            state.documentClientHeight = height
        },
        updateDocumentClientWidth(state, width) {
            state.documentClientWidth = width
        },
        updateNavbarLayoutType(state, type) {
            state.navbarLayoutType = type
        },
        updateSidebarLayoutSkin(state, skin) {
            state.sidebarLayoutSkin = skin
        },
        updateSidebarFold(state, fold) {
            state.sidebarFold = fold
        },
        updateMenuList(state, list) {
            state.menuList = list
        },
        updateMenuActiveName(state, name) {
            state.menuActiveName = name
        },
        updateMainTabs(state, tabs) {
            state.mainTabs = tabs
        },
        updateMainTabsActiveName(state, name) {
            state.mainTabsActiveName = name
        },
        updateSideBarColor(state, name) {
            state.sidebarColor = name
        },
        updateNavColor(state, name) {
            state.navColor = name
        }
    }
}
