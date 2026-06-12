<template>
    <el-card class="ace-fit-card">
        <!-- <slot v-if="hasHeader"
               slot="header"
               ref="header"
               name="header"></slot>--> <!--footer 为 true padding-bottom:0-->
        <div class="ace-fit-card__header">
            <slot name="header"></slot>
        </div>
        <div class="ace-fit-card__body"
             ref="body"
             :style="{padding:this.bodyPadding,height:this.bodyHeight}">
            <slot name="body"></slot>
            <!--<div v-if="hasToolbar"
                 class="body-toolbar"
                 :style="{height:toolbarHeight}">
                <slot name="toolbar"></slot>
            </div>
            &lt;!&ndash;内容区域&ndash;&gt;
            <div class="body-content" :style="{height:hasToolbar?'calc(100% - '+ parseInt(toolbarHeight) +'px)':'100%'}">

            </div>

            &lt;!&ndash;内容区域 END&ndash;&gt;-->
        </div>
        <div v-if="hasFooter"
             ref="footer"
             :style="{height: footerHeight}"
             class="ace-fit-card__pagination">
            <!--分页控件：footer 为 true 显示-->
            <slot name="footer"></slot>
            <!--分页控件 END-->
        </div>
    </el-card>
</template>

<script>
    export default {
        data() {
            return {}
        },
        props: {
            'footer': {
                type: Boolean,
                default: false
            },
            'toolbarHeight': {
                type: String,
                default: '52px'
            },
            'bodyPadding': {
                type: String,
                default: "10px"
            },
            'footerHeight': {
                type: String,
                default: '53px'
            },

        },
        components: {},
        computed: {
            documentClientHeight: {
                get() {
                    return this.$store.state.common.documentClientHeight
                }
            },
            hasFooter() {
                return !!this.$slots['footer']
            },
            hasToolbar() {
                return !!this.$slots['toolbar']
            },
            hasHeader() {
                return !!this.$slots['header']
            },
            bodyHeight() {
                if (this.hasFooter) {
                    return 'calc(100% - ' + (parseInt(this.footerHeight) + 1) + 'px)'
                } else {
                    return '100%'
                }
            }
        },
        provide: {
            bodyHeight: 0
        },
        created() {

        },
        mounted() {

        },
        activated() {
        },
        methods: {}
    }
</script>
<style lang="scss">
    @import "~@/platform/assets/scss/mixi.scss";

    .ace-fit-card {
        position: absolute;
        left: 0px;
        right: 0px;
        top: 0px;
        bottom: 0px;

        &__header > :first-child {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: flex-end;
        }

        &__header {
            height: 57px;

            .vxe-toolbar {
                display: flex;
                padding-right: 15px;
            }

            .button-style {
                width: 150px;
                height: 55px;
                background-color: #2d2d40;
                foot-size: 50px;
                color: #ffffff;
            }
        }

        .el-card__header {
            padding: 0 15px;
            height: 50px;

            .el-row {
                height: 49px;
                line-height: 49px;

                .el-col {
                    height: 100%;
                    display: flex;
                    align-items: center;
                }
            }
        }

        .el-card__body {
            padding: 0 !important;
            position: relative;
            height: calc(100% - 50px);
            overflow: hidden;
        }

        &__pagination {
            .el-pagination {
                margin-top: 0 !important;
            }

            background-color: #FFF;
            border-top: 1px solid rgba(0, 0, 0, 0.1);
            position: absolute;
            z-index: 999;
            left: 0;
            right: 0;
            bottom: 0;
            padding: 0px 0px !important;
        }

        &__body {
            overflow: hidden;
            width: 100%;
            padding: 10px;
            overflow-y: auto;

            .body-toolbar {
                padding: 0 15px;
            }

            .body-content {

            }
        }
    }

    .custom-dark {
        .ace-fit-card {
            &__pagination {
                background-color: mix(#000, $dark--bg--color, 20%);
                border-top-color: $dark--bg--color;
            }
        }
    }
</style>