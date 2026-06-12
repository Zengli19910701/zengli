<template>
    <div style="padding: 20px;" class="toolbarDoc">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>AceToolbar工具栏容器组件使用文档</h1>
                    <p style="margin-top: 10px">此组件用以作为工具栏容器。</p>
                    <p style="margin-top: 10px">demo路径：src/demo/views/ToolbarDemo.vue<el-button plain size="mini" style="margin-left: 20px" type="primary" @click="$router.push({path: '/ToolbarDemo'})">Demo</el-button>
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">AceToolbar属性</h2>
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">AceToolbar方法</h2>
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">AceToolbar事件</h2>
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
        name: "AceToolbarDoc",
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
                        name: 'align',
                        explain: '工具栏条目位置',
                        type: 'String',
                        optionalVal: 'left / center / right ',
                        DefaultVal: 'left',
                        isMust: false
                    },
                    {
                        name: 'gutter',
                        explain: '工具栏条目间距',
                        type: 'Number',
                        optionalVal: '——',
                        DefaultVal: '0',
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
                        DefaultVal: '——',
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
        methods: {},
        mounted() {
            this.code = `<ace-toolbar margin="10px" direction="horizontal" align="right" border="1px solid red" :gutter="10" background-color="#74b9ff" layout="fit" width="500px" height="35px" >
        <ace-tool-bar-item>
            <ace-button>按钮1</ace-button>
        </ace-tool-bar-item>
        <ace-tool-bar-item>
            <ace-button>按钮2</ace-button>
        </ace-tool-bar-item>
    </ace-toolbar>


     <ace-toolbar margin="10px" border-width="1px" border-color="orange" border-style="dotted" padding="20px" :gutter="0" background-color="#74b9ff" layout="fit" width="500px" >
        <ace-tool-bar-item>
            <el-button>按钮1</el-button>
        </ace-tool-bar-item>
        <ace-tool-bar-item>
            <el-button>按钮2</el-button>
        </ace-tool-bar-item>
        <ace-tool-bar-fill></ace-tool-bar-fill>
        <ace-tool-bar-item>
            <el-button>按钮3</el-button>
        </ace-tool-bar-item>
    </ace-toolbar>`
        }
    }
</script>

<style>
    .toolbarDoc .CodeMirror {
        height: 480px;
    }
</style>
