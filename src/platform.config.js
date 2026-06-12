//平台开发环境配置文件 ， 组件内可直接调用 this.platformConfig 来获取配置文件。
module.exports = {
  /** httpRequestUrl：http 请求地址配置（生产环境下请将此项设置为默认值）
   *  此项配置 utils/httpRequest.js  http.adornUrl、adornFileUploaderUrl方法下的请求地址.（例:'192.168.16.119:2100'）
   *  默认值：''
   * */
  // httpRequestUrl: '192.168.19.8',
  //httpRequestUrl: '192.168.20.73:2100',
  httpRequestUrl: '127.0.0.1:2100',//centos环境
  // httpRequestUrl: '127.0.0.1:2100',//localhost环境
  //httpRequestUrl: '47.98.242.158:2100', //发布参数
  //httpRequestUrl: '47.98.233.177:2100', //发布参数

  /** fileUploaderUrl：文件上传服务地址配置 （生产环境下请将此项设置为默认值）
   * */
  // fileUploaderUrl: '127.0.0.1:2100',
  //fileUploaderUrl: '127.0.0.1:2100',

  /** sidebarNavTitle：侧边栏导航顶部标题字段
   *  默认值：''
   * */
  sidebarNavTitle: '智能控制中心',

  isAddDynamicMenuRoutes: true,

  /** appName：配置应用名称，用于菜单、登录 等
   *  注：配置了此项，cookie里的appName将不作为
   * */
  appName: 'znzz-szf-a',

  /** allowStaticMenuRoutes：允许加入静态菜单路由
   *  路由管理器是否载入 src/router/staticRouter.js 下定义的模拟菜单路由
   */
  allowStaticMenuRoutes: true,

  /** needLogin：是否需要登录
   *  请谨慎选择，此配置是避免后台服务无法启动导致前端无法开发时使用
   * */
  needLogin: true,

  /** homePageUrl：首页地址配置
   *  src下的路径 ，例：'platform/common/components/Home'
   *  如不配置，左侧菜单则无 首页项
   * */
  homePageUrl: 'platform/common/components/Home',

  /** homePageName：首页名称
   *  用于左侧菜单和Tabs 名称显示
   * */
  homePageName: '首页',

  /** sidebarBgColor：侧边栏菜单背景色缺省值
   * 默认值
   * #263238
   * 可以尝试
   "linear-gradient(-135deg, #4B79A1, #304156)"
   , "linear-gradient(-135deg, #43cea2, #185a9d)"
   , "linear-gradient(-90deg, #bdc3c7, #2c3e50)"
   , "linear-gradient(-90deg, #4B79A1, #283E51)"
   , "linear-gradient(135deg, #4286f4, #373B44)"
   , "linear-gradient(180deg, #606c88, #3f4c6b)"
   , "linear-gradient(-90deg, #8294A1, #2c3e50)"
   * */
  sidebarBgColor: 'linear-gradient(135deg, #4B79A1, #283E51)',

  /** sidebarTitleBg：侧边栏菜单标题背景缺省值
   **/
  sidebarTitleBg: 'linear-gradient(135deg, rgba(0,0,0,0), rgba(0,0,0,0.2))',

  /** sidebarUniqueOpened：侧边栏菜单是否只保持一个子菜单的展开  缺省值：false
   **/
  sidebarUniqueOpened: true,

  /** 关闭窗口是否退出登录
   *  true:   关闭窗口退出登录
   *  false:  关闭窗口不退出登录
   **/
  closeWindowExitLogin: false,

  /** 是否显示右上角消息提示
   *  true/false
   **/
  showMessage: true,

  /** 是否显示右上角主题设置
   *  true/false
   **/
  showThemeSetting: true,

  /** 工作流容器配置
   *
   **/
  processShellOption: {
    //是否使用全屏布局
    //fullScreenLayout: false,
    //转交时必须填写办理意见    默认false
    mustComment: false,
    //是否显示流程图            默认 true
    showFlowChart: true,
    //是否显示意见评论          默认 true
    showComments: true,
    //全选所有人员 （转交步骤弹窗-->选择经办人/协办人，默认选择所有人员）
    selectAllPersonnel: true,
    isTabs: true
  }
}
