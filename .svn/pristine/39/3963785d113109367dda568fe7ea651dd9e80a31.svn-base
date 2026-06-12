<template>
    <div>
        <el-dialog
                :title="'查看图纸'"
                :close-on-click-modal="false"
                append-to-body
                width="900px"
                :visible.sync="visible">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="产品图纸" name="productDrawing" style="min-height: 500px">
                    <el-row>
                        <el-col :span="6" class="left-menu">
                            <el-collapse accordion class="user-left-menu">
                                <el-collapse-item>
                                    <template slot="title">
                                        <span class="el-icon-info"></span>产品列表
                                    </template>
                                    <template>
                                        <el-scrollbar class="default-scrollbar"
                                                      wrap-class="default-scrollbar__wrap"
                                                      view-class="scrollbar__view"
                                                      style="height: 350px">
                                            <el-tree
                                                    ref="menuLeft"
                                                    :highlight-current="true"
                                                    :data="productData"
                                                    node-key="orgId"
                                                    :expand-on-click-node="false"
                                                    :props="productDefaultProps"
                                                    @node-click="productNodeClickHandler">
                                            </el-tree>
                                        </el-scrollbar>
                                    </template>
                                </el-collapse-item>
                            </el-collapse>
                        </el-col>

                        <el-col :span="18" style="line-height: 33px;margin-bottom: 10px;margin-top: 0px">
                            <file-uploader style="margin-left: 10px"
                                           :configuration-key="configurationKey"
                                           :form-id="formId"
                                           :allow-upload="false"
                                           :allow-delete="false"
                                           :allow-download="true"
                                           @error="error"/>
                            <!--                            <vxe-table-->
                            <!--                                    style="margin-top: 0px"-->
                            <!--                                    size="small"-->
                            <!--                                    align="center"-->
                            <!--                                    show-overflow-->
                            <!--                                    highlight-current-row-->
                            <!--                                    highlight-hover-column-->
                            <!--                                    resizable-->
                            <!--                                    row-key-->
                            <!--                                    :data="fileData"-->
                            <!--                            >-->
                            <!--                                <vxe-table-column type="seq" width="60"></vxe-table-column>-->
                            <!--                                <vxe-table-column field="fileName" title="文件名"></vxe-table-column>-->
                            <!--                                <vxe-table-column field="secretLevel" title="密级">-->
                            <!--                                    <template slot-scope="scope">-->
                            <!--                                        <el-tag type="success" v-if="scope.row.secretLevel === 1">绝密</el-tag>-->
                            <!--                                        <el-tag type="success" v-if="scope.row.secretLevel === 2">机密</el-tag>-->
                            <!--                                        <el-tag type="success" v-if="scope.row.secretLevel === 3">秘密</el-tag>-->
                            <!--                                        <el-tag type="success" v-if="scope.row.secretLevel === 4">内部</el-tag>-->
                            <!--                                        <el-tag type="success" v-if="scope.row.secretLevel === 5">非密</el-tag>-->
                            <!--                                    </template>-->
                            <!--                                </vxe-table-column>-->
                            <!--                                <vxe-table-column title="操作">-->
                            <!--                                    <template slot-scope="scope">-->
                            <!--                                        <el-button-->
                            <!--                                                type="text"-->
                            <!--                                                size="mini"-->
                            <!--                                                @click="download(scope.row.id)"-->
                            <!--                                                title="下载">下载-->
                            <!--                                        </el-button>-->
                            <!--                                    </template>-->
                            <!--                                </vxe-table-column>-->
                            <!--                            </vxe-table>-->
                        </el-col>
                    </el-row>
                </el-tab-pane>
                <el-tab-pane label="工序图纸" name="processDrawing" style="min-height: 500px">
                    <el-row>
                        <el-col :span="24">
                            <file-uploader style="margin-left: 10px"
                                           :configuration-key="configurationKey"
                                           :form-id="formId"
                                           :allow-upload="false"
                                           :allow-delete="false"
                                           :allow-download="true"
                                           @error="error"/>
                        </el-col>
                    </el-row>
                </el-tab-pane>
            </el-tabs>
        </el-dialog>
    </div>
</template>

<script>

    import FileUploader from "../../../../platform/common/components/uploader/FileUploader";

    export default {
        name: "Drawing",
        data() {
            return {
                visible: false,
                //当前页面索引
                pageIndex: 1,
                //当前页显示多少条
                pageSize: 5,
                //总页数
                totalPage: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                //表单重复提交
                isActiveSubmitDisable: false,
                currentAppId: '',
                appDataLoading: false,
                appData: [],

                activeName: 'productDrawing',

                productDefaultProps: {
                    children: 'children',
                    label: 'code'
                },

                productData: [],
                processData: [],
                currentProductId: '',
                currentProductName: '',

                dataList: [],
                dataListLoading: false,
                effectiveAuths: [],
                effectiveAuthsLoading: false,

                organizationData: [],
                userGroupData: [],

                userInfo: '',
                activeNames: ['1', '2'],

                productHighlight: false,
                progressDialog: {
                    percentage: 0,
                    visible: false,
                    // completeFlg:true,
                },
                configurationKey: 'productDrawing',
                formId: '',
                fileData: [],
                productId:'',
                processId:'',
            }
        },

        components: {
            FileUploader
        },

        methods: {
            showDialog(row) {
                this.visible = true
                this.processId=row.processId
                this.queryProductList(row.orderNo)
                this.formId=this.productId
                this.getFileList()
            },
            // 获取要激活的用户列表和角色列表
            queryProductList(orderNo) {
                this.dataList = []
                this.$http({
                    url: this.appHttp.adornAppUrl('/operatorReceive/queryProductList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'orderNo': orderNo
                    })
                }).then(({data}) => {
                    if (data !== undefined) {
                        console.log("instance",data.instance)
                        this.productData = data.instance
                        this.productId=data.instance[0].id
                    } else {
                        this.dataList = []
                        // this.totalPage = 0
                    }
                    this.dataListLoading = false
                })
            },
            productNodeClickHandler(data) {
                this.productHighlight = true

                this.formId = data.id
                this.getFileList();
            },

            handleClick(tab, event) {
                if (tab.index == 0) {
                    this.formId=this.productId
                    console.log("formId",this.formId)
                } else if (tab.index == 1) {
                    this.formId=this.processId
                    console.log("formId",this.formId)
                }
            },

            getFileList() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/operatorReceive/getFileListByFromId'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        formId: this.formId
                    })
                }).then(({data}) => {
                    this.fileData = data.list
                    console.log(data)
                })
            },

            download(id) {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/operatorReceive/download'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        fileToken: this.formId,
                        configurationKey: this.configurationKey,
                    })
                }).then(({data}) => {
                    // this.tableData = data.list
                    console.log(data)
                })
            },
        }
    }
</script>

<style scoped>

</style>