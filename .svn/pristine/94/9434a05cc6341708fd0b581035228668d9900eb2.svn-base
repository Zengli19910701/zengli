<template>
    <article style="margin-top: 10px">
        <el-row>

            <el-col :span="24" style=";margin-bottom: 10px;margin-left: 10px">
                        <file-uploader style="float: right;margin-right: 50px"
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
                </el-col>
        </el-row>

        <vxe-table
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
        <vxe-pager
                style="position: absolute;bottom: 0px;width: 100%"
                perfect
                size="small"
                :current-page="current"
                :page-size="size"
                :total="total"
                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                @page-change="currentChangeHandle"
        ></vxe-pager>
    </article>
</template>

<script>
    import FileUploader from "@/platform/common/components/uploader/Uploader"

    export default {
        name: "ProductProcessEdit",
        data() {
            return {
                configurationKey: 'productDrawing',
                dataListLoading: false,
                formId: '',
                bomNodeId: '',
                fileData: [],
                disabled: true,
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                //当前页面索引
                current: 1,
                //当前页显示多少条
                size: 100,
                //总页数
                total: 0,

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
                this.formId = this.bomNodeId;
                this.getFileList()
            },
            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getFileList()
            },
            //分页改变
            currentChangeHandle({type, currentPage, pageSize}) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getFileList();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
            },
            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id)
                    this.dataListSelectionsName.push(val.records[i].processName)
                }
            },

            getFileList() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology/getFileListByFromId'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        formId: this.bomNodeId,
                        configurationKey: 'productDrawing'
                    })
                }).then(({data}) => {
                    this.fileData = data.list
                    console.log(data)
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