<template>
    <div style="padding: 20px;">
        <el-row :gutter="10">
            <el-col :span="24">
                <el-card>
                    <h1>Ace-H-V-Box组件使用文档</h1>
                    <p style="margin-top: 10px">
                        Ace-H-V-Box布局组件提供了一种页面布局方式，使用flex布局，在非排列轴方向上长度自动充满父容器，可以根据业务需要自由的将界面分割成若干个横向的H盒子与纵向的V盒子，方便快速搭建页面的基本结构。</p>
                    <!--                        <codemirror-->
                    <!--                                class="mirror_class"-->
                    <!--                                style="disabled: true;margin-top: 10px;"-->
                    <!--                                :value="code"-->
                    <!--                                :options="editorOption"-->
                    <!--                                ref="codeEditor">-->
                    <!--                        </codemirror>-->
                    <p style="margin-top: 10px">&lt;ace-h-v-box&gt;：盒子容器，用来设置盒子方向。</p>
                    <p style="margin-top: 10px">&lt;ace-h-v-box-item&gt;：可以设置盒子大小及其内部相关属性。若未设置轴向长度或者所占比例，则自动均分剩余空间。</p>
<!--                    <p style="margin-top: 10px">本组件基于2.13.1版本Element折叠面板组件进行二次封装，原有表单属性不再重复赘述。相关内容请参考：-->
<!--                        <a target="_blank"-->
<!--                           href="https://element.eleme.cn/#/zh-CN/component/collapse#collapse-attributes"-->
<!--                           style="color: #62a0ff;cursor: pointer">Element折叠面板组件</a>。-->
<!--                    </p>-->
                    <p style="margin-top: 10px">demo路径：src/demo/views/HVBoxDemo.vue
                        <el-button plain size="mini" type="primary" @click="demoLinkClickHandle">Demo</el-button>
                    </p>
                    <!--                    <img style="margin-top: 15px" src="../img/processShell.png">-->
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">Ace-H-V-Box
                        Attribute</h2>
                    <el-table
                            default-expand-all
                            :data="aceHVBoxAttributes"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="属性名"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                            <template slot-scope="slot">
                                {{slot.row.name}}
                            </template>
                        </el-table-column>

                        <el-table-column
                                label="类型"
                                prop="type"
                                width="200"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="可选值"
                                prop="optionalVal"
                                default-expand-all
                                width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="默认值"
                                prop="DefaultVal"
                                default-expand-all
                                width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="属性说明"
                                prop="explain"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">Ace-H-V-Box-Item
                        Attribute</h2>
                    <el-table
                            default-expand-all
                            :data="aceHVBoxItemAttributes"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="属性名"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                            <template slot-scope="slot">
                                {{slot.row.name}}
                            </template>
                        </el-table-column>

                        <el-table-column
                                label="类型"
                                prop="type"
                                width="200"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="可选值"
                                prop="optionalVal"
                                default-expand-all
                                width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="默认值"
                                prop="DefaultVal"
                                default-expand-all
                                width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="属性说明"
                                prop="explain"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>
<script>
    export default {
        name: "Demo",
        data() {
            return {
                aceHVBoxAttributes: [
                    {
                        //参数名
                        name: 'layout',
                        //说明
                        explain: 'Box布局方向，HBox为横向，VBox为纵向',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: 'HBox / VBox',
                        //默认值
                        DefaultVal: 'HBox',
                    },
                ],
                aceHVBoxItemAttributes: [
                    {
                        //参数名
                        name: 'axialLength',
                        //说明
                        explain: 'Box轴向长度，盒子为HBox时该参数代表宽度，盒子为VBox时该参数代表高度。',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '——',
                    }, {
                        //参数名
                        name: 'boxFlex',
                        //说明
                        explain: 'Box在轴向所占比例，优先级高于axialLength。盒子为HBox时该参数代表宽度，盒子为VBox时该参数代表高度。',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '——',
                    }, {
                        //参数名
                        name: 'backgroundColor',
                        //说明
                        explain: '盒子内的背景颜色',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: 'white',
                    }, {
                        //参数名
                        name: 'fontSize',
                        //说明
                        explain: '盒子内的字体大小',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '14px',
                    }, {
                        //参数名
                        name: 'textAlign',
                        //说明
                        explain: '盒子内的文本对齐方式',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: 'center',
                    }
                ],
                // code:'<ace-h-v-box>',
                // editorOption: {
                //     mode: 'text/html',
                //     highlightDifferences: true,
                //     theme: 'shadowfox',
                //     height: "auto",
                //     readOnly: true
                // },
                // slots:[
                //     {
                //         //name
                //         name:'default',
                //         //说明
                //         explain:'默认插槽'
                //     }
                // ]

            }
        },
        computed: {},
        methods: {
            demoLinkClickHandle() {
                this.$router.push({path: '/AceHVBoxDemo'})
            }
        }
    }
</script>

<style scoped>

</style>
