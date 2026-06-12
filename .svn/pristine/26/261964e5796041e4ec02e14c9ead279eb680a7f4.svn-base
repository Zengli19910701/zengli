<template>
    <div style="padding: 20px;">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>角色选择器(Bate)</h1>
                    <p style="margin-top: 10px">角色选择器提供了应用下角色选择的功能。</p>
                    <p style="margin-top: 10px">组件路径：src/platform/common/components/select/SelectRole.vue</p>
                    <p style="margin-top: 10px">demo路径：src/demo/views/SelectRoleDemo.vue
                        <el-button plain size="mini" type="primary" @click="demoLinkClickHandle">Demo</el-button>
                    </p>
                    <img style="margin-top: 15px" src="../img/selectRole.png">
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
                        name: 'init',
                        //说明
                        explain: '组件的触发方法',
                        //参数
                        params: 'data',
                        //备注
                        remarks: `传入的参数与组件中获取的数据相比较，进行默认勾选`
                    }
                ],
                events: [
                    {
                        //事件名称
                        name: 'submit',
                        //说明
                        explain: '组件选中数据的回调函数',
                        //参数
                        params: '选中数据信息',
                        //备注
                        remarks: '事件会将事务相关的数据作为回调参数传给事件方法，、例：selectResultHandler(data){//roles}'
                    }
                ],
                attributes: [
                    {
                        //参数名
                        name: 'title',
                        //说明
                        explain: '弹窗组件的标题',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '选择角色',
                        isMust: true
                    },
                    {
                        //参数名
                        name: 'enableMultiSelect',
                        //说明
                        explain: '组件数据是否可以多选',
                        //类型
                        type: 'Boolean',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: 'true',
                        isMust: true
                    },
                    {
                        //参数名
                        name: 'appId',
                        //说明
                        explain: '当前选择角色的应用ID',
                        //类型
                        type: 'String',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '——',
                        isMust: true
                    },
                    {
                        //参数名
                        name: 'height',
                        //说明
                        explain: '组件设置的高度',
                        //类型
                        type: 'Number',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '500',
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
                this.$router.push({path: '/SelectRoleDemo'})
            }
        }
    }
</script>

<style scoped>

</style>
