<template>
    <el-popover
            v-model="popShow"
            :width="treeInputWidth"
            class="select-icon"
            placement="bottom-start"
            trigger="focus">
        <div class="select-icon__box">
            <div class="deselect" @click="iconClick('')">
                取消选择
            </div>
            <!--            <i v-for="(item,index) in icons" :key="'icon'+index" :class="item" @click="iconClick(index)"></i>-->
            <div v-for="(item,index) in aceIcon" class="icon-item" @click="iconClick('aceicon icon-'+item.font_class)" :key="'aceicon'+index">
                <i :class="'aceicon icon-'+item.font_class"></i>
            </div>
            <div v-for="(item,index) in iconfont" class="icon-item" @click="iconClick('iconfont icon-'+item.font_class)" :key="'iconfont'+index">
                <i :class="'iconfont icon-'+item.font_class"></i>
            </div>

        </div>
        <el-input
                v-model.trim="treeSelectedData.label"
                autocomplete="off"
                slot="reference"
                ref="input"
                placeholder=""
                class="input-with-select input-fa" :readonly="true">
            <i slot="prefix" :class="selectedIcon"></i>
            <slot slot="prepend"></slot>
            <el-button slot="append" icon="fa fa-th-list"></el-button>
        </el-input>
    </el-popover>
</template>

<script>
    //src/platForm/common/components/option/icons.js
    import {iconfont, aceIcon} from "@/platform/common/components/option/icons.js"
    export default {
        name: 'IconSelection',
        props: ['treeInputWidth'],
        data() {
            return {
                selectedIcon: '',
                //iconBoxWidth:,
                //图标数据
                iconfont: iconfont,
                aceIcon: aceIcon,
                defaultProps: {
                    children: 'children',
                    label: 'label'
                },
                //弹出窗是否可见
                popShow: false,
                //树状输入框文字
                //树状目录已选数据
                treeSelectedData: {
                    label: '',
                    id: null
                },
                //输入框的宽

            }
        },
        computed: {},
        methods: {
            iconClick(icon) {
                this.selectedIcon = icon;
                this.popShow = false;
                this.$emit("submit",icon)
            }
        },
        comments: {},
        created() {
            //获取树状输入框的宽
            this.selectedIcon = ''
        },
    }
</script>

<style lang="scss">
    //src/assets/scss/mixi.scss
    @import "~@/platform/assets/scss/mixi.scss";

    .select-icon__box {
        width: 600px;
        max-height: 300px;
        overflow: auto;

        .icon-item ,.deselect{
            float: left;
            width: 48px;
            height: 48px;
            line-height: 48px;
            border-radius: 4px;
            text-align: center;
            cursor: pointer;
            transition: all 0.4s linear;
            .aceicon,.iconfont {
                font-size: 25px;
                color: $light--color--text-3;
            }
        }
        .deselect{
            width: 96px;
        }
        .icon-item:hover ,.deselect:hover{
            background-color: #e1e4ed;
            color: #5b6ca2;
        }
        .fa {
            display: inline-block;

            margin-bottom: 5px;
            line-height: 30px;
            text-align: center;
            padding: 2px 5px;
            color: #606266;
            font-size: 20px;

        }

        .fa:hover {
            background-color: #e1e4ed;
            color: #5b6ca2;
        }
    }

    .select-icon {
        .input-with-select .el-input-group__prepend {
            background-color: #fff;
        }
        .input-fa {
            .el-input__prefix {
                left: 20px;
                width: 40px;
                text-align: center;
                height: 100%;
                display: flex;
                justify-content: center;
                align-items: center;
                .aceicon,.iconfont{
                    width: 100%;
                    font-size: 20px;
                }
                .fa:before {
                    line-height: 40px !important;
                    font-size: 20px;
                }
            }
        }

    }


</style>
