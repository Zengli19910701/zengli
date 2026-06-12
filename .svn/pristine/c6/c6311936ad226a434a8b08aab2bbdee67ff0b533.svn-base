<template>
    <div style="padding: 20px;" class="formDoc">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>AceForm表单容器组件使用文档</h1>
                    <p style="margin-top: 10px">此组件用以收集、校验、提交数据。</p>
                    <p style="margin-top: 10px">本组件基于2.13.1版本Element表单组件进行二次封装，原有表单属性不再重复赘述。相关内容请参考：<a target="_blank"
                                                                                                       href="https://element.eleme.cn/#/zh-CN/component/form#form-attributes"
                                                                                                       style="color: #62a0ff;cursor: pointer">Element表单组件</a>。
                    </p>
                    <p style="margin-top: 10px">demo路径：src/demo/views/FormDemo.vue<el-button plain size="mini" style="margin-left: 20px" type="primary" @click="$router.push({path: '/FormDemo'})">Demo</el-button></p>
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">AceForm属性</h2>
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">AceForm方法</h2>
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">AceForm事件</h2>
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
            <el-col :span="24" style="margin-top: 15px">
                <el-card>
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">
                        AceFormItem属性</h2>
                    <el-table
                            default-expand-all
                            :data="itemAttributes"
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">
                        AceFormItem方法</h2>
                    <el-table
                            default-expand-all
                            :data="itemMethods"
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">
                        AceFormItem事件</h2>
                    <el-table
                            default-expand-all
                            :data="itemEvents"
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
        name: "AceFormDoc",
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
                        explain: '表单容器宽度',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '100%',
                        isMust: false
                    },
                    {
                        name: 'height',
                        explain: '表单容器高度',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '100%',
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
                    },
                    {
                        name: 'popErrorMessage',
                        explain: '校验失败时是否以弹出形式显示错误信息',
                        type: 'Boolean',
                        optionalVal: 'true / false',
                        DefaultVal: 'false',
                        isMust: false
                    },
                    {
                        name: 'tipsColor',
                        explain: '提示图标颜色,该属性在设置tipsText属性后才会生效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '#b7bac3',
                        isMust: false
                    },
                    {
                        name: 'tipsText',
                        explain: '提示文字',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    }
                ],
                itemAttributes: [
                    {
                        name: 'popErrorMessage',
                        explain: '校验失败时是否以弹出形式显示错误信息',
                        type: 'Boolean',
                        optionalVal: 'true / false',
                        DefaultVal: 'false',
                        isMust: false
                    },
                    {
                        name: 'tipsColor',
                        explain: '提示图标颜色,该属性在设置tipsText属性后才会生效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '#b7bac3',
                        isMust: false
                    },
                    {
                        name: 'tipsText',
                        explain: '提示文字',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    }],
                itemMethods: [],
                itemEvents: [],
                Slots: [
                    {}
                ]
            }
        },
        computed: {},
        methods: {},
        mounted() {
            this.code = `<ace-view backgroundColor="#a29bfe" padding="30px" font-size="50px" height="500px" color="#74b9ff" border="2px solid #636e72" margin="20px" lineHeight="2">
    view容器组件
</ace-view>`
        }
    }
</script>

<style>
    .formDoc .CodeMirror {
        height: 70px;
    }
</style>
