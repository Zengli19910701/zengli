<template>
    <div style="padding: 20px;" class="collapseDoc">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>AceCollapse折叠面板组件使用文档</h1>
                    <p style="margin-top: 10px">此容器组件可灵活收纳内容区域。</p>
                    <p style="margin-top: 10px">本组件基于2.13.1版本Element折叠面板组件进行二次封装，原有表单属性不再重复赘述。相关内容请参考：<a target="_blank"
                                                                                                         href="https://element.eleme.cn/#/zh-CN/component/collapse#collapse-attributes"
                                                                                                         style="color: #62a0ff;cursor: pointer">Element折叠面板组件</a>。
                    </p>
                    <p style="margin-top: 10px">demo路径：src/demo/views/CollapseDemo.vue<el-button plain size="mini" style="margin-left: 20px" type="primary" @click="$router.push({path: '/CollapseDemo'})">Demo</el-button></p>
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">
                        AceCollapse属性</h2>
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
                        <el-table-column
                                label="属性说明"
                                prop="explain"
                                min-width="300"
                                default-expand-all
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
                        AceCollapse方法</h2>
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
                    <h2 style="font-size: 18px; border-bottom: 1px solid #E4E7ED;padding-bottom: 10px">
                        AceCollapse事件</h2>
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
                        AceCollapseItem属性</h2>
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
                        <el-table-column
                                label="属性说明"
                                prop="explain"
                                min-width="300"
                                default-expand-all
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
                        AceCollapseItem方法</h2>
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
                        AceCollapseItem事件</h2>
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
        name: "AceCollapseDoc",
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
                        explain: '面板宽度',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '100%',
                        isMust: false
                    },
                    {
                        name: 'height',
                        explain: '面板高度',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '100%',
                        isMust: false
                    },
                    {
                        name: 'margin',
                        explain: `面板外边距，其值有以下几种格式：上外边距 右外边距 下外边距 左外边距，如1px 2px 3px 4px；上/下外边距 左/右外边距，如1px 2px; 上/下/左/右外边距，如1px;`,
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'marginLeft',
                        explain: '面板左外边距，如果同时设置margin属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'marginRight',
                        explain: '面板右外边距，如果同时设置margin属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'marginTop',
                        explain: '面板上外边距，如果同时设置margin属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'marginBottom',
                        explain: '面板下外边距，如果同时设置margin属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'padding',
                        explain: '面板内边距，其值有以下几种格式：上内边距 右内边距 下内边距 左内边距，如1px 2px 3px 4px；上/下内边距 左/右内边距，如1px 2px; 上/下/左/右内边距，如1px;',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'paddingLeft',
                        explain: '面板左内边距，如果同时设置padding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'paddingRight',
                        explain: '面板右内边距，如果同时设置padding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'paddingTop',
                        explain: '面板上内边距，如果同时设置padding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'paddingBottom',
                        explain: '面板下内边距，如果同时设置padding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'layout',
                        explain: '面板内部布局',
                        type: 'String',
                        optionalVal: 'fit，当取值为fit时，内容区域将充满整个面板，padding、paddingTop、paddingBottom、paddingLeft、paddingRight等属性将会失效',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemHeight',
                        explain: '面板子组件内容区高度',
                        type: 'String',
                        optionalVal: '',
                        DefaultVal: '由内容区域决定',
                        isMust: false
                    },
                    {
                        name: 'itemHeaderPadding',
                        explain: '面板子组件头部内边距，其值有以下几种格式：上内边距 右内边距 下内边距 左内边距，如1px 2px 3px 4px；上/下内边距 左/右内边距，如1px 2px; 上/下/左/右内边距，如1px;',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemHeaderPaddingLeft',
                        explain: '面板子组件头部左内边距，如果同时设置itemHeaderPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemHeaderPaddingRight',
                        explain: '面板子组件头部右内边距，如果同时设置itemHeaderPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemHeaderPaddingTop',
                        explain: '面板子组件头部上内边距，如果同时设置itemHeaderPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemHeaderPaddingBottom',
                        explain: '面板子组件头部下内边距，如果同时设置itemHeaderPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemBodyPadding',
                        explain: '面板子组件内容区内边距，其值有以下几种格式：上内边距 右内边距 下内边距 左内边距，如1px 2px 3px 4px；上/下内边距 左/右内边距，如1px 2px; 上/下/左/右内边距，如1px;',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemBodyPaddingLeft',
                        explain: '面板子组件内容区左内边距，如果同时设置itemBodyPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemBodyPaddingRight',
                        explain: '面板子组件内容区右内边距，如果同时设置itemBodyPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemBodyPaddingTop',
                        explain: '面板子组件内容区上内边距，如果同时设置itemBodyPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemBodyPaddingBottom',
                        explain: '面板子组件内容区下内边距，如果同时设置itemBodyPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemHeaderColor',
                        explain: '面板子组件头部字体颜色',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'itemBodyColor',
                        explain: '面板子组件内容区字体颜色',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    }
                ],
                itemAttributes: [{
                    name: 'height',
                    explain: '面板子组件内容区高度',
                    type: 'String',
                    optionalVal: '',
                    DefaultVal: '由内容区域决定',
                    isMust: false
                },
                    {
                        name: 'headerPadding',
                        explain: '面板子组件头部内边距，其值有以下几种格式：上内边距 右内边距 下内边距 左内边距，如1px 2px 3px 4px；上/下内边距 左/右内边距，如1px 2px; 上/下/左/右内边距，如1px;',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'headerPaddingLeft',
                        explain: '面板子组件头部左内边距，如果同时设置itemHeaderPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'headerPaddingRight',
                        explain: '面板子组件头部右内边距，如果同时设置itemHeaderPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'headerPaddingTop',
                        explain: '面板子组件头部上内边距，如果同时设置itemHeaderPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'headerPaddingBottom',
                        explain: '面板子组件头部下内边距，如果同时设置itemHeaderPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'bodyPadding',
                        explain: '面板子组件内容区内边距，其值有以下几种格式：上内边距 右内边距 下内边距 左内边距，如1px 2px 3px 4px；上/下内边距 左/右内边距，如1px 2px; 上/下/左/右内边距，如1px;',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'bodyPaddingLeft',
                        explain: '面板子组件内容区左内边距，如果同时设置itemBodyPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'bodyPaddingRight',
                        explain: '面板子组件内容区右内边距，如果同时设置itemBodyPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'bodyPaddingTop',
                        explain: '面板子组件内容区上内边距，如果同时设置itemBodyPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'bodyPaddingBottom',
                        explain: '面板子组件内容区下内边距，如果同时设置itemBodyPadding属性，那么该属性会失效',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'headerColor',
                        explain: '面板子组件头部字体颜色',
                        type: 'String',
                        optionalVal: '——',
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        name: 'bodyColor',
                        explain: '面板子组件内容区字体颜色',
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
        methods: {
            demoLinkClickHandle() {
                this.$router.push({path: '/SelectRoleDemo'})
            }
        },
        mounted() {
            this.code = `<ace-collapse layout="fit" item-height="100px" item-header-color="#fff" itemHeight="80px" item-body-color="#fff" item-header-font-size="15px" item-body-font-size="18px" item-background-color="#ffeaa7" item-active-background-color="#fdcb6e" item-header-padding="10px" item-body-padding="10px">
                <ace-collapse-item>
                    <template slot="title">
                        一致性 Consistency<i class="header-icon el-icon-info"></i>
                    </template>
                    <div>与现实生活一致：与现实生活的流程、逻辑保持一致，遵循用户习惯的语言和概念；</div>
                    <div>在界面中一致：所有的元素和结构需保持一致，比如：设计样式、图标和文本、元素的位置等。</div>
                </ace-collapse-item>
                <ace-collapse-item title="反馈 Feedback" header-font-size="18px" body-font-size="20px" header-color="#74b9ff" body-color="#74b9ff" body-padding="20px" header-padding="20px">
                    <div>控制反馈：通过界面样式和交互动效让用户可以清晰的感知自己的操作；</div>
                    <div>页面反馈：操作后，通过页面元素的变化清晰地展现当前状态。</div>
                </ace-collapse-item>
                <ace-collapse-item title="效率 Efficiency">
                    <div>简化流程：设计简洁直观的操作流程；</div>
                    <div>清晰明确：语言表达清晰且表意明确，让用户快速理解进而作出决策；</div>
                    <div>帮助用户识别：界面简单直白，让用户快速识别而非回忆，减少用户记忆负担。</div>
                </ace-collapse-item>
                <ace-collapse-item title="可控 Controllability">
                    <div>用户决策：根据场景可给予用户操作建议或安全提示，但不能代替用户进行决策；</div>
                    <div>结果可控：用户可以自由的进行操作，包括撤销、回退和终止当前操作等。</div>
                </ace-collapse-item>
            </ace-collapse>`
        }
    }
</script>

<style>
    .collapseDoc .CodeMirror {
        height: 480px;
    }
</style>
