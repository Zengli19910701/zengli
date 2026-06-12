<template>
    <main class="site-content" :class="{ 'site-content--tabs': $route.meta.isTab }">
        <!-- 主入口标签页 s -->
        <el-tabs
                v-if="$route.meta.isTab"
                v-model="mainTabsActiveName"
                ref="mainTabs"
                class="main-tabs"
                @tab-click="selectedTabHandle"
                @tab-remove="removeTabHandle">
            <!--    :before-leave="tabBeforeLeave"    -->
            <div @click="reload"
                 title="刷新当前页"
                 class="site-tabs__tools">
                <i class="fa fa-undo"></i>
            </div>
            <transition enter-active-class="animated fadeIn animate__faster"
                        leave-active-class="animated fadeOut animate__faster">
                <ul class="site-tabs__option" v-if="optionShow" :style="{top:optionY+'px',left:optionX+'px',height: optionHeight+'px'}">
                    <li @click="tabsCloseCurrentHandle" v-if="tabIsCurrent">关闭当前标签页</li>
                    <li @click="tabsCloseOtherHandle" v-if="tabIsCurrent">关闭其它标签页</li>
                    <li @click="tabsCloseAllHandle">关闭全部标签页</li>
                </ul>
            </transition>
            <el-tab-pane
                    v-for="(item,index) in mainTabs"
                    :key="item.name"
                    :label="item.title"
                    :ref="item.name"
                    :closable="index!==0&&item.name!== homePageName"
                    :name="item.name">
                <!---->
                <span slot="label" @dblclick="closeTab(item,index)"
                      @contextmenu.prevent="rightShow(item,index)"
                      :title="item.title"
                      class="main-tab-label">
                    <i v-if="item.name=== homePageName"
                       class="fa fa-home"
                       style="margin-right: 5px"></i>
                    {{interceptTabChar(item.title,12,'...')}}
                </span>
                <div :style="siteContentViewHeight" class="body-box">
                    <transition name="fade-transform" mode="out-in">
                        <iframe
                                ref="iframe"
                                v-if="item.type === 'iframe'"
                                :src="item.iframeUrl"
                                width="100%" height="100%" frameborder="0" scrolling="yes">
                        </iframe>
                        <!-- <el-scrollbar v-else
                                       :name="getUid()"
                                       class="default-scrollbar"
                                       wrap-class="default-scrollbar__wrap"
                                       view-class="default-scrollbar__view">-->
                        <keep-alive>
                            <router-view v-if="item.name === mainTabsActiveName"/>
                        </keep-alive>
                        <!--</el-scrollbar>-->
                    </transition>
                </div>
            </el-tab-pane>
        </el-tabs>
    </main>
</template>

<script>
    import {isURL,interceptCharByLength} from '@/utils/validate'
    import router from "../../../router";
    export default {
        data() {
            return {
                enterClass:'',
                leaveClass:'',
                enterName:'',
                leaveName:'',
                enterEl:null,
                leaveEl:null,
                newTabIndex: null,
                currentTabIndex: null,
                closebleTab:false,
                optionShow:false,
                optionY:20,
                optionX:10,
                tabIsCurrent:false,
                optionHeight:36,
                homePageName:'',
            }
        },
        mounted() {
            this.refreshTabs()
        },
        created() {
            //取出配置的首页地址
            //获取到文件名并且保存
            //router.options.homepagePath
            //从首页组件页面路径取出文件名
            this.homePageName = this.$router.options.homeName;
        },
        provide () {
            return {
                reload: this.reloadA,
                closeCurrentTab:this.tabsCloseCurrentHandle
            }
        },
        computed: {
            refreshCurrentWindow: {
                get() {
                    return this.$store.state.common.refreshCurrentWindow
                },
                set(val) {
                    this.$store.commit('common/updateRefreshCurrentWindow', val)
                }
            },
            latestMessage: {
                get() {
                    return this.$store.state.common.latestMessage
                },
                set(val) {
                    this.$store.commit('common/updateLatestMessage', val)
                }
            },
            showMessageBar: {
                get() {
                    return this.$store.state.common.showMessageBar
                },
                set(val) {
                    this.$store.commit('common/updateShowMessageBar', val)
                }
            },
            documentClientHeight: {
                get() {
                    return this.$store.state.common.documentClientHeight
                }
            },
            menuActiveName: {
                get() {
                    return this.$store.state.common.menuActiveName
                },
                set(val) {
                    this.$store.commit('common/updateMenuActiveName', val)
                }
            },
            mainTabs: {
                get() {
                    return this.$store.state.common.mainTabs
                },
                set(val) {
                    this.$store.commit('common/updateMainTabs', val)
                }
            },
            mainTabsActiveName: {
                get() {
                    return this.$store.state.common.mainTabsActiveName
                },
                set(val) {
                    this.$store.commit('common/updateMainTabsActiveName', val)
                }
            },
            siteContentViewHeight() {
                var height = this.documentClientHeight - 82;
                if (this.$route.meta.isTab) {
                    height -= 40
                    return isURL(this.$route.meta.iframeUrl) ? {height: height + 'px'} : {minHeight: height + 'px'}
                }
                return {minHeight: height + 'px'}
            }
        },
        watch: {
            latestMessage: 'latestMessageHandler',
            refreshCurrentWindow: 'refreshCurrentWindowHandler'
        },
        methods: {
            interceptTabChar(char="",length=5,fragment=""){
                if(char&&char.length>=length){
                    char = char.slice(0,length);
                    return char+=fragment
                }else{
                    return char
                }
            },
            reloadA(){
                let tab = this.$route;
                this.removeTabHandle(tab.name);
                this.$nextTick(() => {
                    this.$router.push({name: tab.name, query: tab.query, params: tab.params})
                })
            },
            reload(){
                let tab = this.$route;
                //获取当前tab 路由名称
                let name = tab.name;
                //获取当前打开的tabs
                let index = null;
                let tabs =null;
                let currentTab = null;
                this.mainTabs.forEach((item,indexA)=>{
                    //找到此标签
                    if(item.name === name){
                        //关闭当前的标签
                        //this.tabsCloseCurrentHandle();
                        //删除当前标签
                        this.mainTabs = this.mainTabs.filter( item =>item.name !== name);
                        //获取删除后的标签集
                        tabs =  JSON.parse(JSON.stringify(this.mainTabs));
                        //重新添加删除掉的标签
                        index = indexA;
                        currentTab = item;
                    }
                });
                this.$nextTick(() => {
                    tabs.splice(index,0,currentTab);
                    this.mainTabs = tabs;
                    //重新跳转
                    this.$router.push({name: tab.name, query: tab.query, params: tab.params})
                })
            },
            //鼠标右键点击事件
            rightShow(item,index) {
                if(item.name===this.$router.options.homeName)return false;
                let e = e || window.event;
                //鼠标点的坐标
                this.optionX = e.clientX;
                this.optionY = e.clientY;
                this.optionShow = true;
                if(this.mainTabsActiveName===item.name){
                    this.tabIsCurrent=true;
                    this.optionHeight=110
                }else {
                    this.tabIsCurrent=false;
                    this.optionHeight=36
                }
                let _this=this;
                document.getElementsByTagName('body')[0].addEventListener('click',function(){
                    _this.optionShow = false;
                },true); //当第三个参数不写时，也是默认为false（冒泡时添加事件）

                //阻止浏览器默认事件
                return false;//一般点击右键会出现浏览器默认的右键菜单，写了这句代码就可以阻止该默认事件
            },
            //解决页面刷新 tabs 首页重置问题
            refreshTabs(){
                let homeTab=JSON.parse(sessionStorage.getItem('menuList'))
            },
            tabBeforeLeave(currentName, beforeName){
                let currentIndex=null,
                    beforeIndex=null,
                    className='el-tab-pane';
                this.enterName=currentName;
                this.leaveName=beforeName;
                // this.enterEl=this.$refs[currentName][0].$el;
                for(let i=0;i<this.mainTabs.length;i++){
                    if(currentName===this.mainTabs[i].name){
                        currentIndex=i;
                    }
                    if(beforeName===this.mainTabs[i].name){
                        beforeIndex=i;
                    }
                }
                //判断当前的index和之前的index
                if(currentIndex>beforeIndex){
                    //当前大于之前
                    //之前：小的往左离开
                    this.leaveClass=className+'  animate__faster animated fadeOutLeft';
                    //当前:大的从右进入
                    this.enterClass=className+'  animate__faster animated fadeInRight'

                }else{
                    //之前大于当前
                    //之前：大的往右离开
                    this.leaveClass=className+' animate__faster animated fadeOutRight';
                    //当前:小的从左进入
                    this.enterClass=className+' animate__faster animated fadeInLeft'
                }
            },
            //刷新当前窗口
            refreshCurrentWindowHandler() {
                //this.tabsRefreshCurrentHandle()
            },
            latestMessageHandler(val) {
                if (this.$refs.iframe !== undefined && this.$refs.iframe.length !== undefined && this.$refs.iframe.length > 0) {
                    for (var i = 0; i < this.$refs.iframe.length; i++) {
                        this.$refs.iframe[i].contentWindow.postMessage(val, this.$refs.iframe[i].src)
                    }
                }
            },
            // tabs, 选中tab
            selectedTabHandle(tab,event) {
                //this.$refs[this.enterName][0].$el.setAttribute('class',this.enterClass);
                tab = this.mainTabs.filter(item => item.name === tab.name);
                if (tab.length >= 1) {
                    this.$router.push({name: tab[0].name, query: tab[0].query, params: tab[0].params})
                }
            },
            // tabs, 删除tab
            closeTab(item,index){
                let tabName = item.name;
                if(item.name === this.homePageName ||index===0)return;
                if (this.mainTabs.length > 1 ) {
                    // 当前选中tab被删除
                    this.mainTabs = this.mainTabs.filter(item => item.name !== tabName);
                    if(this.$refs[this.enterName]){
                        this.$refs[this.enterName][0].$el.setAttribute('class',this.enterClass)
                    }
                    var tab = this.mainTabs[this.mainTabs.length - 1];
                    this.$router.push({name: tab.name, query: tab.query, params: tab.params}, () => {
                        this.mainTabsActiveName = this.$route.name
                    })
                    let isHome=this.mainTabs.filter(item => item.name === this.homePageName);
                    if(!isHome && index===0){
                        this.$router.push({name: this.homePageName})
                    }
                } else {
                    this.mainTabs = this.mainTabs.filter(item => item.name !== tabName);
                    this.$router.push({name: this.mainTabs[0].name})
                }
            },
            removeTabHandle(tabName) {
                //关闭标签的同时判断
                //this.mainTabs = this.mainTabs.filter(item => item.name !=='Home')
                if (this.mainTabs.length > 0) {
                    // 当前选中tab被删除
                    this.mainTabs = this.mainTabs.filter(item => item.name !== tabName);
                    if(this.$refs[this.enterName]){
                        this.$refs[this.enterName][0].$el.setAttribute('class',this.enterClass)
                    }
                    var tab = this.mainTabs[this.mainTabs.length - 1];

                    this.$router.push({name: tab.name, query: tab.query, params: tab.params}, () => {
                        this.mainTabsActiveName = this.$route.name
                    });
                } else {
                    this.mainTabs = this.mainTabs.filter(item => item.name !== tabName);
                    this.$router.push({name: this.mainTabs[0].name})
                }
            },
            // tabs, 关闭当前
            tabsCloseCurrentHandle() {
                if(this.homePageName===this.mainTabsActiveName) return;
                this.removeTabHandle(this.mainTabsActiveName)
            },
            // tabs, 关闭其它
            tabsCloseOtherHandle() {
                this.mainTabs = this.mainTabs.filter(item => item.name === this.mainTabsActiveName||item.name ===this.$router.options.homeName)
            },
            // tabs, 关闭全部
            tabsCloseAllHandle() {
                this.mainTabs = this.mainTabs.filter(item => item.name === this.$router.options.homeName);
                this.menuActiveName = this.$router.options.homeName;
                this.$router.push({name: this.$router.options.homeName})
            },
        }
    }
</script>

<style lang="scss" scoped>
    .animatedA{
        animation-duration: 300ms;
    }

</style>
