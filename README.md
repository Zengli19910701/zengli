# ace-ui v1.0
## 1.安装环境和项目依赖
1. [NodeJS 环境](http://nodejs.cn/)
2. [npm](https://www.npmjs.cn/getting-started/installing-node/)
或 [cnpm](http://npm.taobao.org/)
    ```
    //安装node时，会自动安装npm，npm不必单独安装
    //node安装好后测试
    $ run npm -v
    
    //由于网络原因请安装淘宝NPM镜像 cnpm
    $ npm install -g cnpm --registry=https://registry.npmmirror.com
    ```
3. npm安装依赖
    ```
    $ npm install
    //或者
    $ cnpm install
    ```

4. 项目运行、测试、编译、打包
    ```
    //开发环境运行
    $ npm run serve
    
    //生产环境编译打包
    $ npm run build
    
    //运行测试
    $ npm run test
    
    //代码、语法，分析校验。
    $ npm run lint
    ```

## 2.已集成开发依赖
>基于[Vue-cli3](https://cli.vuejs.org/zh/guide/)的快速开发，对webpack进行了默认配置和封装，具体配置请参考[文档](https://cli.vuejs.org/zh/guide/)
> ``` cmd
> //安装全局依赖
> $ cnpm install -g @vue/cli-service-global
> //运行图形化界面
> $ vue ui
> ```
- [Sass](https://www.sass.hk/)、[Less](http://lesscss.org/)——css预编译
- babel-polyfil——ES高版本语法或方法兼容低版本浏览器（IE9）解决方案  

## 3.已集成生产依赖
>由于单页应用的首次加载时间较长,因此需要减少app.js的体积。<br>
>为此请按需加载或拓展生产依赖，如非必要尽量不在main.js 入口文件引用。
- [Vue](https://cn.vuejs.org/)...
- [Vuex](https://vuex.vuejs.org/zh/)——单页应用全局缓存（状态）
- [Vue-router](https://router.vuejs.org/zh/)——基于vue的单页路由配置
- [axios](https://github.com/axios/axios)——ajax封装库
- [Vue-cookie](https://github.com/alfhen/vue-cookie)——基于vue的Cookie操作
- [Element-UI](https://element.eleme.cn/#/zh-CN)——饿了吗UI库
- [animate.css](https://daneden.github.io/animate.css/)——CSS3 动画
- [Echarts](https://echarts.baidu.com/)——基于canvas的图表渲染库
- [font-awesome](http://fontawesome.dashgame.com/)——开源字体图标
- [vue-i18n](https://www.cnblogs.com/rogerwu/p/7744476.html)——前端国际化
- [vue-splitpane](https://www.npmjs.com/package/vue-splitpane)——分割面板
- [vxe-table](https://xuliangzhan_admin.gitee.io/vxe-table/#/table/start/install)——表格控件，集成功能比较多。

## 4.项目目录
- pulic : 静态资源&入口文件（不会打包编译）
- src : 应用程序目录
    * assets : 静态资源目录（会参与打包编译）
    * platForm : 平台组件及相关配置（不可编辑）
    * store : Vuex全局缓存。
    * utils : 一些辅助模块、组件、方法
        - [httpRequest.js](src/utils/httpRequest.js) : axios Ajax异步请求拦截、通用方法、参数处理等（重要,已经引用）
        - [validate.js](src/utils/validate.js) : 验证方法
    * [App.vue](src/App.vue) : 入口组件
    * [main.js](src/main.js) : 入口引用文件（全部组件在此注册）
    * router : vue-router 路由配置，请按照备注配置相关路由。
        - [index.js](src/router/index.js) : router路由动态生成、动态菜单生成 等 功能
        - [staticRouter.js](src/router/staticRouter.js) : 静态路由配置，生成左侧菜单等
        - modules:模块文件夹  可自定义模块，手动在 [index.js](src/router/index.js) 导入。
           
- [vue.config.js](vue.config.js) : vue-cli 配置文件，包括webpack, [配置项参考](https://github.com/staven630/vue-cli3-config)

## 5.常用方法
>基于已有的业务需要，对一些常用的方法进行了封装，因时间限制不在此进行详细讲解，只做了文件说明和功能概要说明。
- [动态路由配置](./src/router.js)——请求到路由地址JSON数据，解析后动态创建路由。
    ``` text
    由于数据格式固定，解析的格式也是固定的，根据需要修改后才可使用。
    ```
- [HTTP请求拦截、响应拦截、请求地址配置、get参数序列化..](./src/utils/httpRequest.js)——http请求进行路由地址，解析后动态创建路由。
    ```javascript
    //请求拦截：在所有请求头里加入token等
    //响应拦截：token失效做页面跳转等
    //http.adornUrl：请求地址处理，使用此方法，可对请求地址做统一处理。
    this.$http({
       method:'get',
  
       //统一处理地址 请求地址格式 http://192.168.*.*/api/url
       url:this.$http.adornUrl('url'),
  
       //手动序列化get请求参数，返回格式：“?param1=1&param2=2&t='time'”。
       //解决get请求304缓存问题和IE不兼容问题
       params:this.$http.adornParams({param1:'1',param2:'2'})
    })
    ```

## 6.平台相关配置
 >平台相关配置，[platform.config.js](src/platform.config.js)
 - httpRequestUrl：
    - http 请求地址配置
    - 只有在开发环境下才会配置此项，生产环境需要设为默认值
    - 默认值：""
 - fileUploaderUrl:
    - 上传文件服务请求地址配置
    - 只有在开发环境下才会配置此项，生产环境需要设为默认值
    - 默认值：""
 - sidebarNavTitle:
     - 侧边栏导航顶部标题字段
     - 默认值：""
 - appName:
     - 配置应用名称，用于菜单、登录 、请求等
     - 注：配置了此项，cookie里的appName将不作为
     - 默认值：""
 - allowStaticMenuRoutes:
     - 允许加入静态菜单配置及路由
     - 路由管理器是否载入 src/router/staticRouter.js 下定义的模拟菜单路由
     - 默认值：true
 - homePageUrl:
     - 首页地址配置
     - src下的路径 ，例：'platform/common/components/Home'
     - 如不配置此项，左侧菜单则无 首页项
     - 默认值："platform/common/components/Home"