<template>
    <div style="padding: 20px;" class="viewDoc">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>AceView视窗容器组件使用文档</h1>
                    <p style="margin-top: 10px">此组件用于提供最基本的容器功能。</p>
                    <p style="margin-top: 10px">demo路径：src/demo/views/ViewDemo.vue<el-button plain size="mini" style="margin-left: 20px" type="primary" @click="$router.push({path: '/ViewDemo'})">Demo</el-button>
                    </p>
                    <codemirror
                            class="mirror_class"
                            style="disabled: true;margin-top: 10px;"
                            :value="code"
                            :options="editorOption"
                            ref="codeEditor">
                    </codemirror>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">组件属性</h2>
                    <el-table
                            default-expand-all
                            :data="attributes"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="属性名"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                min-width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                            <template slot-scope="slot">
                                <span v-if="slot.row.isMust" style="font-size: 20px;color: #ff2a44;">*</span>
                                {{slot.row.name}}
                            </template>
                        </el-table-column>
                        <el-table-column
                                label="组件简介"
                                prop="explain"
                                min-width="300"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left">
                        </el-table-column>
                        <el-table-column
                                label="类型"
                                prop="type"
                                min-width="200"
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
                                min-width="200"
                                header-align="left"
                                fixed="left"
                                align="left">
                        </el-table-column>
                        <el-table-column
                                label="默认值"
                                prop="DefaultVal"
                                default-expand-all
                                min-width="200"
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">方法</h2>
                    <el-table
                            default-expand-all
                            :data="methods"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="方法名"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                min-width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="说明"
                                prop="explain"
                                min-width="300"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="参数"
                                prop="params"
                                default-expand-all
                                min-width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="备注"
                                prop="remarks"
                                min-width="300"
                                header-align="left"
                                fixed="left"
                                align="left">
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">事件</h2>
                    <el-table
                            default-expand-all
                            :data="events"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="事件名"
                                default-expand-all
                                header-align="left"
                                prop="name"
                                min-width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="方法简介"
                                prop="explain"
                                min-width="300"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="参数"
                                prop="params"
                                default-expand-all
                                min-width="200"
                                header-align="left"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="备注"
                                prop="remarks"
                                min-width="300"
                                header-align="left"
                                fixed="left"
                                align="left">
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>
<script>
    export default {
        name: "AceViewDoc",
        data() {
            return {
                code: '',
                editorOption: {
                    mode: 'text/html',
                    highlightDifferences: true,
                    theme: 'shadowfox',
                    height: "auto",
                    readOnly: true
                },
                methods: [],
                events: [],
                attributes: [
                    {
                        name: 'width',
                        explain: '视窗宽度',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '100%',
                        isMust: false
                    },
                    {
                        name: 'height',
                        explain: '视窗高度',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '100%',
                        isMust: false
                    },
                    {
                        name: 'color',
                        explain: '内容区域字体颜色',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'fontSize',
                        explain: '内容区域字体大小',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'lineHeight',
                        explain: '内容区域行内高度',
                        type: 'String|Number',
                        optionalVal: 'Number类型表示倍数（相对于当前字体大小）',
                        DefaultVal: '1.5',
                        isMust: false
                    },
                    {
                        name: 'margin',
                        explain: `组件外边距，其值有以下几种格式：上外边距 右外边距 下外边距 左外边距，如1px 2px 3px 4px；上/下外边距 左/右外边距，如1px 2px; 上/下/左/右外边距，如1px;`,
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'marginLeft',
                        explain: '左外边距，如果同时设置margin属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'marginRight',
                        explain: '右外边距，如果同时设置margin属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'marginTop',
                        explain: '上外边距，如果同时设置margin属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'marginBottom',
                        explain: '下外边距，如果同时设置margin属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'padding',
                        explain: '组件内边距，其值有以下几种格式：上内边距 右内边距 下内边距 左内边距，如1px 2px 3px 4px；上/下内边距 左/右内边距，如1px 2px; 上/下/左/右内边距，如1px;',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'paddingLeft',
                        explain: '左内边距，如果同时设置padding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'paddingRight',
                        explain: '右内边距，如果同时设置padding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'paddingTop',
                        explain: '上内边距，如果同时设置padding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'paddingBottom',
                        explain: '下内边距，如果同时设置padding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'border',
                        explain: '组件外边框，其值分为三部分，分别为边框宽度、边框样式、边框颜色，三者可以打乱顺序，如1px solid red',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: 'none',
                        isMust: false
                    },
                    {
                        name: 'borderWidth',
                        explain: '组件外边框宽度',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '0',
                        isMust: false
                    },
                    {
                        name: 'borderStyle',
                        explain: '组件外边框样式',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: 'solid',
                        isMust: false
                    },
                    {
                        name: 'borderColor',
                        explain: '组件外边框，其值分为三部分，分别为边框宽度、边框样式、边框颜色，三者可以打乱顺序，如1px solid red',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'backgroundColor',
                        explain: '组件背景色',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'layout',
                        explain: '组件内布局',
                        type: 'String',
                        optionalVal: 'fit，当取值为fit时，内容区域将充满整个视窗，padding、paddingTop、paddingBottom、paddingLeft、paddingRight属性将会失效',
                        DefaultVal: '——',
                        isMust: false
                    }
                ],
                Slots: [
                    {}
                ]

            }
        },
        computed: {},
        methods: {
            demoLinkClickHandle() {
                this.$router.push({path: '/SelectRoleDemo'})
            }
        },
        mounted() {
            this.code = `<ace-view backgroundColor="#74b9ff" padding="30px" font-size="50px" color="#ffeaa7" width="100%" height="300px" border="2px solid #0984e3" lineHeight="1">
        视窗内容区域
</ace-view>`
        }
    }
</script>

<style>
    .viewDoc .CodeMirror {
        height: 85px;
    }
</style>
