<template>
    <div style="padding: 20px;">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>集团授控域选择器(Bate)</h1>
                    <p style="margin-top: 10px">集团授控域选择器提供了集团选择并赋予用户授控域的功能。</p>
                    <p style="margin-top: 10px">组件路径：src/platform/common/components/OrgGroupControlDomainManage.vue</p>
                    <p style="margin-top: 10px">demo路径：src/demo/views/GroupControlDomainDemo.vue
                        <el-button plain size="mini" type="primary" @click="demoLinkClickHandle">Demo</el-button>
                    </p>
                    <img style="margin-top: 15px" src="../img/groupControlDomain.png">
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
                        name: 'showDialog',
                        //说明
                        explain: '组件的触发方法',
                        //参数
                        params: 'roleType，userId,groups',
                        //备注
                        remarks: `roleType作为当前赋予管理员的类别选择，如果为null,则在组件中可以选择类别；userId作为被赋予授控域的用户；groups作为回显数据ID传入组件中`
                    }
                ],
                events: [
                    {
                        //事件名称
                        name: 'refreshDataList',
                        //说明
                        explain: '组件选中数据的回调函数',
                        //参数
                        params: '——',
                        //备注
                        remarks: '事件会将事务相关的数据作为回调参数传给事件方法，、例：selectResultHandler(){}'
                    }
                ],
                attributes: [],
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
                this.$router.push({path: '/GroupControlDomainDemo'})
            }
        }
    }
</script>

<style scoped>

</style>
