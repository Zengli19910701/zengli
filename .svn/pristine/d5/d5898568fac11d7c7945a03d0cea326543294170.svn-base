<template>
    <div style="padding: 20px;">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>树状结构选择器2(Bate)</h1>
                    <p style="margin-top: 10px">树状结构选择器2提供了树状结构数据的选择功能。</p>
                    <p style="margin-top: 10px">组件路径：src/platform/common/components/select/components/SelectBox.vue</p>
                    <p style="margin-top: 10px">demo路径：src/demo/views/SelectBoxDemo.vue
                        <el-button plain size="mini" type="primary" @click="demoLinkClickHandle">Demo</el-button>
                    </p>
                    <img style="margin-top: 15px" src="../img/SingleSelectionTree.png">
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
                                align="left"
                                show-overflow-tooltip>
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
                                align="left"
                                show-overflow-tooltip>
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
        name: "Demo",
        data() {
            return {
                methods: [
                    {
                        //方法名
                        name: 'defultInputVal',
                        //说明
                        explain: '将参数值赋做输入框选中的值',
                        //参数
                        params: 'name',
                        //备注
                        remarks: `——`
                    },
                ],
                events: [
                    {
                        //事件名称
                        name: 'select',
                        //说明
                        explain: '点击选中的列表数据触发 ',
                        //参数
                        params: '选中数据',
                        //备注
                        remarks: '事件会将事务相关的数据作为回调参数传给事件方法，、例：getSelectedDataId(data){//data}'
                    }
                ],
                attributes: [
                    {
                        //参数名
                        name: 'icon',
                        //说明
                        explain: '点击选择的按钮图标',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: 'fa fa-th-list',
                        isMust: false
                    },
                    {
                        //参数名
                        name: 'treeInputWidth',
                        //说明
                        explain: '选择器数据列表显示的宽度',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '400',
                        isMust: false
                    },
                    {
                        //参数名
                        name: 'size',
                        //说明
                        explain: '输入框和按钮的大小',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '400',
                        isMust: false
                    },
                    {
                        //参数名
                        name: 'treeData',
                        //说明
                        explain: '选择器显示的数据列表',
                        //类型
                        type: 'List',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '——',
                        isMust: true
                    },
                    {
                        //参数名
                        name: 'placeholder',
                        //说明
                        explain: '输入框默认显示值',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '请选择',
                        isMust: false
                    },
                    {
                        //参数名
                        name: 'width',
                        //说明
                        explain: '输入框的宽度',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '——',
                        isMust: false
                    },
                    {
                        //参数名
                        name: 'model',
                        //说明
                        explain: '输入框显示的值',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '——',
                        isMust: false
                    }
                ],
                Slots: [
                    {
                        //name
                        //说明
                    }
                ]

            }
        },
        computed: {},
        methods: {
            demoLinkClickHandle() {
                this.$router.push({path: '/SelectBoxDemo'})
            }
        }
    }
</script>

<style scoped>

</style>
