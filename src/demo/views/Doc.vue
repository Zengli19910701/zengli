<template>
    <div style="padding: 20px;">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card class="pf-card">
                    <h1>组件使用说明</h1>
                    <p style="margin-top: 10px">前端快速开发项目提供了一些平台业务相关的组件，希望能帮到你。</p>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 15px">
                <el-card class="pf-card">
                    <span slot="header"  style="font-size: 16px">目录</span>
                    <el-table
                            default-expand-all
                            :data="tableData"
                            border
                            class="pf-table pf-table-borderNone"
                            cell-class-name="pf-table-cell"
                            header-cell-class-name="pf-table-header-cell"
                            row-key="id"
                            style="width: 100%">
                        <el-table-column
                                label="目录"
                                default-expand-all
                                header-align="left"
                                min-width="300"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                            <template slot-scope="scope">
                                {{scope.row.name}}
                            </template>
                        </el-table-column>
                        <el-table-column
                                label="组件简介"
                                prop="shortName"
                                default-expand-all
                                header-align="left"
                                fixed="left"
                                min-width="400"
                                align="left"
                                show-overflow-tooltip>
                        </el-table-column>
                        <el-table-column
                                label="更多"
                                default-expand-all
                                header-align="left"
                                min-width="200"
                                fixed="left"
                                align="left"
                                show-overflow-tooltip>
                            <template slot-scope="scope">
                                <el-button-group>
                                    <el-button v-if="scope.row.demoUrl" size="mini"
                                               @click="demoBtnHandler(scope.row.demoUrl)">Demo
                                    </el-button>
                                    <el-button v-if="scope.row.docUrl" size="mini"
                                               @click="demoBtnHandler(scope.row.docUrl)">文档
                                    </el-button>
                                </el-button-group>
                            </template>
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
                list: [],
                tableData: [
                    {
                        name: '工作流事务办理',
                        id: 'a1',
                        url: '',
                        children: [
                            {
                                name: '我的工作',
                                id: 'a1-1',
                                docUrl: '',
                                demoUrl: '/MyJob',
                            },
                            {
                                name: '工作任务容器',
                                id: 'a1-2',
                                shortName: 'demo 通过我的工作列表点击进入',
                                docUrl: '/ProcessShellDoc',
                            },
                        ]
                    },
                    {
                        name: '树状结构选择器组件',
                        id: 'a2',
                        demoUrl: '/SingleSelectionTreeDemo',
                        docUrl: '/SingleSelectionTreeDoc',
                    },
                    {
                        name: '树状结构选择器2组件',
                        id: 'a2-1',
                        demoUrl: '/SelectBoxDemo',
                        docUrl: '/SelectBoxDoc',
                    },
                    {
                        name: '角色选择组件',
                        id: 'a3',
                        demoUrl: '/SelectRoleDemo',
                        docUrl: '/SelectRoleDoc',
                    },
                    {
                        name: '岗位选择组件',
                        id: 'a4',
                        demoUrl: '/SelectPostDemo',
                        docUrl: '/SelectPostDoc',
                    },
                    {
                        name: '职务选择组件',
                        id: 'a5',
                        demoUrl: '/SelectJobDemo',
                        docUrl: '/SelectJobDoc',
                    },
                    {
                        name: '部门选择组件',
                        id: 'a6',
                        demoUrl: '/SelectDepDemo',
                        docUrl: '/SelectDepDoc',
                    },
                    {
                        name: '集团选择组件',
                        id: 'a7',
                        demoUrl: '/SelectGroupDemo',
                        docUrl: '/SelectGroupDoc',
                    },
                    {
                        name: '组织选择组件',
                        id: 'a8',
                        demoUrl: '/SelectOrgDemo',
                        docUrl: '/SelectOrgDoc',
                    },
                    {
                        name: '个人档案选择组件(针对所有集团)',
                        id: 'a9',
                        shortName: '所有集团下的所有个人档案都作为选择项，根据业务单元选择',
                        demoUrl: '/SelectPersonForAllDemo',
                        docUrl: '/SelectPersonForAllDoc',
                    },
                    {
                        name: '个人档案选择组件(针对集团管理员)',
                        id: 'a9_1',
                        shortName: '当前集团下的所有个人档案都作为选择项，根据组织选择',
                        demoUrl: '/SelectPersonDemo',
                        docUrl: '/SelectPersonDoc',
                    },
                    {
                        name: '用户选择组件(针对用户所在的集团及下级集团)',
                        id: 'a10',
                        shortName: '当前登录用户所在的集团及下级集团，集团对应的业务单元及下级业务单元，业务单元对应的部门及下级部门作为选择项',
                        demoUrl: '/SelectUserForAllDemo',
                        docUrl: '/SelectUserForAllDoc',
                    },
                    {
                        name: '用户选择组件(针对用户所在的集团的业务单元及下级业务单元)',
                        id: 'Q10-1',
                        shortName: '当前用户所在的集团对应的业务单元及下级业务单元，业务单元对应的部门及下级部门作为选择项',
                        demoUrl: '/SelectUserForGroupDemo',
                        docUrl: '/SelectUserForGroupDoc',
                    },
                    {
                        name: '用户选择组件(针对密级)',
                        id: 'a11',
                        shortName: '当前登录用户所在的组织下的用户作为选择项，根据部门和应用下角色选择，同时选择项用户的密级不得高于登录用户',
                        demoUrl: '/SelectUserForSecretLevelDemo',
                        docUrl: '/SelectUserForSecretLevelDoc',
                    },
                    {
                        name: '用户选择组件(针对应用管理员)',
                        id: 'a12',
                        shortName: '当前登录用户所在的应用授控域下的用户作为选择项，根据组织和角色选择',
                        demoUrl: '/SelectUserForAppDemo',
                        docUrl: '/SelectUserForAppDoc',
                    },
                    {
                        name: '应用授控域选择组件',
                        id: 'a13',
                        shortName: '',
                        demoUrl: '/AppControlDomainDemo',
                        docUrl: '/AppControlDomainDoc',
                    },
                    {
                        name: '组织授控域选择组件',
                        id: 'a14',
                        shortName: '',
                        demoUrl: '/OrgControlDomainDemo',
                        docUrl: '/OrgControlDomainDoc',
                    },
                    {
                        name: '集团授控域选择组件',
                        id: 'a15',
                        shortName: '',
                        demoUrl: '/GroupControlDomainDemo',
                        docUrl: '/GroupControlDomainDoc',
                    },
                    {
                        name: '用户组授控域选择组件',
                        id: 'a16',
                        shortName: '',
                        demoUrl: '/UserGroupControlDomainDemo',
                        docUrl: '/UserGroupControlDomainDoc',
                    },
                    {
                        name: '图标选择组件',
                        id: 'a17',
                        shortName: '',
                        demoUrl: '/IconSelectionDemo',
                        docUrl: '/IconSelectionDoc',
                    },
                    {
                        name: 'API选择组件',
                        id: 'a18',
                        shortName: '',
                        demoUrl: '/SelectApiDemo',
                        docUrl: '/SelectApiDoc',
                    },
                    {
                        name: 'Url选择组件',
                        id: 'a19',
                        shortName: '',
                        demoUrl: '/SelectUrlDemo',
                        docUrl: '/SelectUrlDoc',
                    },
                    {
                        name: '卡片页面样式组件',
                        id: 'a20',
                        shortName: '',
                        demoUrl: '/SubPageCardBoxDemo',
                        docUrl: '/SubPageCardBoxDoc',
                    },
                    {
                        name: '内容页弹窗组件',
                        id: 'a21',
                        shortName: '',
                        demoUrl: '/SubPagePopperDemo',
                        docUrl: '/SubPagePopperDoc',
                    },
                    {
                        name: '视窗组件',
                        id: 'a22',
                        shortName: '',
                        demoUrl: '/ViewDemo',
                        docUrl: '/ViewDoc'
                    },
                    {
                        name: '表单组件',
                        id: 'a23',
                        shortName: '',
                        demoUrl: '/FormDemo',
                        docUrl: '/FormDoc'
                    },
                    {
                        name: '折叠面板组件',
                        id: 'a24',
                        shortName: '',
                        demoUrl: '/CollapseDemo',
                        docUrl: '/CollapseDoc'
                    },
                    {
                        name: '走马灯组件',
                        id: 'a25',
                        shortName: '',
                        demoUrl: '/CarouselDemo',
                        docUrl: '/CarouselDoc'
                    },
                    {
                        name: '工具栏组件',
                        id: 'a26',
                        shortName: '',
                        demoUrl: '/ToolbarDemo',
                        docUrl: '/ToolbarDoc'
                    },
                    {
                        name: '弹窗组件',
                        id: 'a27',
                        shortName: '',
                        demoUrl: '/PopoverDemo',
                        docUrl: '/PopoverDoc'
                    },
                    {
                        name: 'H/V布局组件',
                        id: 'a22',
                        shortName: '',
                        demoUrl: '/HVBoxDemo',
                        docUrl: '/AceHVBoxDoc',
                    },
                    {
                        name: 'Card组件',
                        id: 'a23',
                        shortName: '',
                        demoUrl: '/CardDemo',
                        docUrl: '/AceCardDoc',
                    },
                    {
                        name: 'Tabs组件',
                        id: 'a24',
                        shortName: '',
                        demoUrl: '/TabsDemo',
                        docUrl: '/AceTabsDoc',
                    },
                    {
                        name: 'Menu弹窗组件',
                        id: 'a25',
                        shortName: '',
                        demoUrl: '/MenuDemo',
                        docUrl: '/AceNavMenuDoc',
                    },
                    {
                        name: 'Tree树形组件',
                        id: 'a26',
                        shortName: '',
                        demoUrl: '/TreeDemo',
                        docUrl: '/AceTreeDoc',
                    },
                ]
            }
        },
        computed: {},
        methods: {
            demoBtnHandler(url) {
                if (!url) return;
                this.$router.push({path: url})
            }
        }
    }
</script>

<style scoped>

</style>
