<template>
<div class="console-page">
    <transition enter-active-class="animated fadeInDownBig"
                leave-active-class="animated fadeOutUpBig">
        <div class="edit-header" v-if="editingStatus">
            <el-row>
                <el-col :span="18">
                    <div style="text-align: center">您可以对卡片进行添加、移动、缩小、放大等自定义操作</div>
                </el-col>
                <el-col :span="6">
                    <el-button @click="editingStatus = false">取消</el-button>
                    <el-button type="success">保存</el-button>
                </el-col>
            </el-row>
        </div>
    </transition>
    <transition enter-active-class="animated fadeInLeftBig"
                leave-active-class="animated fadeOutLeftBig">
        <div class="edit-components" v-if="editingStatus">
            <el-button @click="addHandler1">新增注册组件</el-button>
            <el-button @click="addHandler2">新增iframe</el-button>
        </div>
    </transition>
    <transition enter-active-class="animated fadeInDownBig"
                leave-active-class="animated fadeOutUpBig">
        <div class="console-page-header" v-show="!editingStatus">
            <el-row>
                <el-col :span="18" class="left">
                    您好，xxxx!
                </el-col>
                <el-col :span="6" class="right">
                    <el-button @click="editHandler" size="mini">自定义视图</el-button>
                </el-col>
            </el-row>
        </div>
    </transition>
    <grid-layout
            :layout.sync="layout"
            :col-num="12"
            :row-height="30"
            :is-draggable="editingStatus"
            :is-resizable="editingStatus"
            :is-mirrored="false"
            :vertical-compact="true"
            :margin="[12, 12]"
            :use-css-transforms="true"
            @move-event="resizeEvent"
            @resized-event="resizedEvent"
            @layout-created="layoutCreatedEvent"
            @layout-before-mount="layoutBeforeMountEvent"
            @layout-mounted="layoutMountedEvent"
            @layout-ready="layoutReadyEvent"
            @layout-updated="layoutUpdatedEvent">
        <grid-item v-for="item in layout"
                   :style="{}"
                   :x="item.x"
                   :y="item.y"
                   :w="item.w"
                   :h="item.h"
                   :i="item.i"
                   :key="item.i">
            <div class="console-page-item-drag-panel" v-if="editingStatus">
                <div class="console-page-item-config"
                     @click="deleteHandler(item)">
                    <i class="el-icon-delete"></i>
                </div>
            </div>
<!--            opacity:editingStatus?'40%':'100%',-->
            <div class="console-page-item"   >
                <!--内容-->
                <template v-if="item.componentOption.type==0">
                    <iframe frameborder="0"
                            height="100%"
                            width="100%"
                            :src="item.componentOption.url"></iframe>
                </template>
                <template v-else>
                    <component :is="item.componentOption.url"></component>
                </template>
                <!--内容 END-->
            </div>
        </grid-item>
    </grid-layout>
</div>
</template>
<script>
    import testLayout from "../base/testLayout";
    import layoutItem from "../base/LayoutItemConfig"
    import {getUUID} from "@/platform/utils";

    export default {
        name: "ConsolePage",
        components:{
        },
        data(){
            return {
                //编辑状态
                editingStatus:false,
                //布局器配置
                layoutConfig:{
                    //是否可拖拉
                    isDraggable:false,
                },
                layout:[]
            }
        },
        mounted() {

        },
        methods:{
            //新增按钮 点击事件
            addHandler1(){
                let newItem = JSON.parse(JSON.stringify(layoutItem));
                newItem.i = getUUID();
                console.log('-1-',newItem)
                newItem.componentOption.type = 1;
                newItem.componentOption.url="ConsoleDemo01";
                this.layout.push(newItem)
            },
            addHandler2(){
                let newItem = JSON.parse(JSON.stringify(layoutItem));
                newItem.i = getUUID();
                console.log('-2-',newItem)
                newItem.componentOption.type = 0
                newItem.componentOption.url="https://www.baidu.com/"
                this.layout.push(newItem)
            },
            //删除按钮 点击事件
            deleteHandler(data){
                this.layout = this.layout.filter((item)=> item.i !== data.i)
            },
            //编辑按钮 点击事件
            editHandler(){
                this.editingStatus = true;
            },
            //对应Vue生命周期的created
            layoutCreatedEvent(newLayout){
                console.log("Created layout: ", newLayout,arguments)
            },
            //对应Vue生命周期的beforeMount
            layoutBeforeMountEvent(newLayout){
                console.log("beforeMount layout: ", newLayout,arguments)
            },
            //对应Vue生命周期的mounted
            layoutMountedEvent(newLayout){
                console.log("Mounted layout: ", newLayout,arguments)
            },
            //当完成mount中的所有操作时生成的事件
            layoutReadyEvent(newLayout){
                console.log("Ready layout: ", newLayout,arguments)
            },
            //更新事件（布局更新或栅格元素的位置重新计算）
            layoutUpdatedEvent(newLayout){
                console.log("Updated layout: ", newLayout,arguments)
                //console.log(testLayout)
            },
            //移动后的事件
            resizeEvent: function(i, newH, newW, newHPx, newWPx){
                console.log("RESIZE i=" + i + ", H=" + newH + ", W=" + newW + ", H(px)=" + newHPx + ", W(px)=" + newWPx);
            },
            //
            /**
             * 调整大小后的事件
             * @param i the item id/index
             * @param newH new height in grid rows
             * @param newW new width in grid columns
             * @param newHPx new height in pixels
             * @param newWPx new width in pixels
             *
             */
            resizedEvent(i, newH, newW, newHPx, newWPx){
                console.log("RESIZED i=" + i + ", H=" + newH + ", W=" + newW + ", H(px)=" + newHPx + ", W(px)=" + newWPx);
            },
        }
    }
</script>

<style lang="scss" scoped>
    @import "~@/platform/assets/scss/mixi.scss";
    ::v-deep :focus{outline:0;}
    .custom-dark{
        .console-page{
            .console-page-header{
                background-color: rgba(0,0,0,0.4);
                box-shadow: 0 1px 0 0 #dedede;
            }
        }

    }
    ::v-deep.console-page{
        height: 100%;
        position: relative;
        overflow-y: auto;
        .edit-components{
            top:0;
            position: fixed;
            left: 0;
            width: 250px;
            height: 100%;
            background-color: #FFF;
            z-index: 10005;
            box-shadow: $shadow-1-right;
        }
        .edit-header{
            z-index: 10006;
            top:0;
            position: fixed;
            width: 100%;
            height: 90px;
            background-color: #FFF;
            border-left: 2px solid #CCC;
            .el-col{
                line-height: 90px;
            }
        }
        .console-page-header{
            width:100%;
            height: 50px;
            background-color: #FFF;
            box-shadow: 0 1px 0 0 #dedede;
            line-height: 50px;
            .left{
                padding-left: 20px;
                color: $light--color--text-1;
                font-size: 16px;
            }
            .right{
                padding-right: 20px;
                text-align: right;
            }
        }
        .console-page-item-config{
            position: absolute;
            width: 48px;
            height: 48px;
            right:0;
            z-index: 10001;
            font-size:16px;
            //background-color: rgba(0,0,0,0.4);
            color: $light--color--text-2;
            line-height: 48px;
            text-align: center;
            cursor: pointer;

        }
        .console-page-item-drag-panel{
            position: absolute;
            background-color: rgba(199,223,255,0.6);
            width: 100%;
            height: 100%;
            z-index: 10000;

        }
        .console-page-item{
            height: 100%;
            position: relative;
            //overflow: hidden;

        }
        .vue-resizable-handle{
            z-index:100004
        }
        .vue-grid-item{

        }
    }
</style>
