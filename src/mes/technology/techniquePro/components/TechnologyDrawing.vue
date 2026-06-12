<template>
    <article style="margin-top: 52px">
        <div style="width: 100%;height: 4px;background-color: #DDDDDD">
        </div>
        <div class="split-pane" style="position: absolute;top: 56px">
            <split-pane :default-percent='75' :min-percent="25" split="vertical">
                <template slot="paneL">
                    <div style="margin-top: 10px">
                        <el-row>
                            <el-col :span="24" >
                                <vxe-table
                                        align="center"
                                        size="small"
                                        show-overflow
                                        export-config
                                        :max-height="maxHeight"
                                        highlight-current-row
                                        highlight-hover-column
                                        resizable
                                        auto-resize
                                        row-key
                                        :loading="dataListLoading"
                                        @current-change="handleCurrentChange"
                                        @checkbox-change="selectionChangeHandle"
                                        @checkbox-all="selectionChangeHandle"
                                        :data="dataList"
                                >
                                    <vxe-table-column
                                            field="id"
                                            v-if="false">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="sequence"
                                            align="center"
                                            title="工序序号">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="processNo"
                                            align="center"
                                            title="工序编号"
                                            :show-overflow-tooltip="true">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="processName"
                                            align="center"
                                            title="工序名称"
                                            :show-overflow-tooltip="true">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="processCategory"
                                            align="center"
                                            title="工序类别"
                                            :show-overflow-tooltip="true">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="processContent"
                                            align="center"
                                            title="工序内容"
                                            :show-overflow-tooltip="true">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="inspectionRequirement"
                                            align="center"
                                            title="检验标准"
                                            :show-overflow-tooltip="true">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="processCycle"
                                            align="center"
                                            title="工序周期"
                                            :show-overflow-tooltip="true">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="remarks"
                                            align="center"
                                            title="备注"
                                            :show-overflow-tooltip="true">
                                    </vxe-table-column>
                                </vxe-table>
                            </el-col>
                        </el-row>
                    </div>
                </template>
                <template slot="paneR">
                    <el-col :span="24" style="line-height: 33px;margin-bottom: 10px;margin-top: 10px">
                        <file-uploader style="margin-left: 10px"
                                       :configuration-key="configurationKey"
                                       :form-id="formId"
                                       :allow-upload="allowUpload"
                                       :allow-delete="allowDelete"
                                       :allow-download="allowDownload"
                                       @uploadComplete="uploadComplete"
                                       @uploadSuccess="uploadSuccess"
                                       @uploadError="uploadError"
                                       @uploadFinished="uploadFinished"
                                       @error="error"/>

                        <vxe-table
                                style="margin-top: 10px"
                                align="center"
                                size="small"
                                show-overflow
                                export-config
                                highlight-hover-row
                                highlight-hover-column
                                resizable
                                row-key
                                auto-resize
                                sync-resize
                                :loading="dataListLoading"
                                @checkbox-change="selectionChangeHandle"
                                @checkbox-all="selectionChangeHandle"
                                :data="fileData"
                        >
                            <vxe-table-column type="seq" width="60"></vxe-table-column>
                            <vxe-table-column field="fileName" title="文件名"></vxe-table-column>
                            <vxe-table-column field="secretLevel" title="密级">
                                <template slot-scope="scope">
                                    <el-tag type="success" v-if="scope.row.secretLevel === 1">绝密</el-tag>
                                    <el-tag type="success" v-if="scope.row.secretLevel === 2">机密</el-tag>
                                    <el-tag type="success" v-if="scope.row.secretLevel === 3">秘密</el-tag>
                                    <el-tag type="success" v-if="scope.row.secretLevel === 4">内部</el-tag>
                                    <el-tag type="success" v-if="scope.row.secretLevel === 5">非密</el-tag>
                                </template>
                            </vxe-table-column>
                            <vxe-table-column title="操作">
                                <template slot-scope="scope">
                                    <el-button
                                            type="text"
                                            size="mini"
                                            @click="download(scope.row.id)"
                                            title="下载">下载
                                    </el-button>
                                    <el-button
                                            type="text"
                                            size="mini"
                                            @click="deleteFileByFileId(scope.row.id,scope.row.fileName)"
                                            title="删除">删除
                                    </el-button>
                                </template>
                            </vxe-table-column>
                        </vxe-table>
                    </el-col>
                </template>
            </split-pane>
        </div>
    </article>
</template>

<script>
    import FileUploader from "@/platform/common/components/uploader/Uploader"

    export default {
        name: "TechnologyDrawing",
        data() {
            return {
                configurationKey: 'technologyDrawing',
                formId: '',
                bomNodeId: '',
                dataList: [],
                fileData: [],
                dataListLoading: false,
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                //当前页面索引
                current: 1,
                //当前页显示多少条
                size: 100,
                //总页数
                total: 0,
                //表格高度控制
                maxHeight:'',

                allowUpload: '',
                allowDelete: '',
                allowDownload: ''
            }
        },
        created() {
        },
        components: {
            FileUploader
        },
        methods: {

            init(bomNodeId) {
                this.bomNodeId = bomNodeId;
                this.getDataList()
            },
            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList(1)
            },
            // 分页空间 当前页改变 触发事件方法
            currentChangeHandle(val) {
                this.current = val
                this.getDataList(1)
            },

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.length; i++) {
                    this.dataListSelectionsId.push(val[i].id)
                    this.dataListSelectionsName.push(val[i].processName)
                }
            },

            getDataList() {
                this.dataList = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        current: '1',
                        size: '10000',
                        'bomNodeId': this.bomNodeId
                    })
                }).then((response) => {
                    this.dataList = response.data.list.records
                    this.total = response.data.list.total
                    this.dataListLoading = false
                }).catch(() => {
                    this.dataList = []
                    this.total = 0
                    this.dataListLoading = false
                })
            },



            // 表点击事件
            handleCurrentChange(val) {
                console.log(val);
                // this.allowUpload = true;
                this.formId = val.row.id
                // this.xxx=val.xxx
                this.getFileList();

            },

            /**
             * 获取文件列表
             **/
            getFileList() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology/getFileListByFromId'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        formId: this.formId,
                        configurationKey: 'technologyDrawing'
                    })
                }).then(({data}) => {
                    this.fileData = data.list
                    console.log(data)
                })
            },


            /**
             * 以下皆为附件相关配置
             */

            download(id) {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/model7/download'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        fileToken: 'd408cd64-b92b-492b-aab8-4429eea78f2b',
                        configurationKey:this.configurationKey,
                        //     appName:'znzz-tot'
                    })
                }).then(({data}) => {
                    // this.tableData = data.list
                    console.log(data)
                })
            },

            deleteFileByFileId(id, name) {
                this.$confirm('p', '提示', {
                    message: `
                        <p style="word-wrap:break-word">
                        您确定要对名称为&nbsp ${name}&nbsp 的文件进行删除操作?
                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/model7/deleteFileByFileId'),
                        method: 'delete',
                        data: this.appHttp.adornParams({fileId:id,configurationKey:this.configurationKey})
                    }).then(result => {
                        let data = result.data
                        if (data && data.code === 40000) {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message({
                                message: '操作成功',
                                type: 'success',
                                //duration: 1500,
                                onClose: () => {
                                }
                            })
                            this.getFileList()
                        } else {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                }).catch(() => {
                })
            },

            uploadComplete() {

            },
            uploadSuccess() {

            },
            uploadError() {

            },
            uploadFinished() {
                this.getFileList()
            },

            error() {

            },
        }
    }
</script>

<style scoped>

</style>