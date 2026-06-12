<template>
    <div style="padding: 20px;">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>个人档案选择器(针对所有集团)(Bate)</h1>
                    <p style="margin-top: 10px">个人档案选择器(针对所有集团)提供了个人档案选择的功能。</p>
                    <p style="margin-top: 10px">组件路径：src/platform/common/components/select/SelectPersonForAll.vue</p>
                    <p style="margin-top: 10px">demo路径：src/demo/views/SelectPersonForAllDemo.vue
                        <el-button plain size="mini" type="primary" @click="demoLinkClickHandle">Demo</el-button>
                    </p>
                    <img style="margin-top: 15px" src="../img/selectPersonForAll.png">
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
                        params: '——',
                        //备注
                        remarks: `——`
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
                        remarks: '事件会将事务相关的数据作为回调参数传给事件方法，、例：selectResultHandler(data){//persons}'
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
                        DefaultVal: '选择个人档案',
                        isMust: true
                    },
                    {
                        //参数名
                        name: 'importData',
                        //说明
                        explain: '选中数据的回显数据',
                        //类型
                        type: 'Array',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '[]',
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
                    },
                    {
                        //参数名
                        name: 'isSingle',
                        //说明
                        explain: '组件是否单选',
                        //类型
                        type: 'Boolean',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: 'false',
                        isMust: true
                    },
                    {
                        //参数名
                        name: 'isDataFromApi',
                        //说明
                        explain: '组件内数据是否来自于API查询',
                        //类型
                        type: 'Boolean',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: 'false',
                        isMust: true
                    },
                    {
                        //参数名
                        name: 'sourceData',
                        //说明
                        explain: ' 传入数据:  如果 isDataFromApi 为 false  则必须传入源数据',
                        //类型
                        type: 'Array',
                        //可选值
                        optionalVal: '——',
                        //默认值
                        DefaultVal: '[]',
                        isMust: false
                    },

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
                this.$router.push({path: '/SelectPersonForAllDemo'})
            }
        }
    }
</script>

<style scoped>

</style>
