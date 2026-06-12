<template>
    <div style="padding: 16px;">
        <el-row>
            <el-col :span="6">
                <file-uploader :configuration-key="configurationKey"
                               :form-id="formId1"
                               :allow-upload="allowUpload"
                               :allow-delete="allowDelete"
                               :allow-download="allowDownload"
                               @uploadComplete="uploadComplete"
                               @uploadSuccess="uploadSuccess"
                               @uploadError="uploadError"
                               @uploadFinished="uploadFinished"
                               @error="error"/>
            </el-col>
            <el-col :span="2" >
                <el-button type="primary" @click="getDataList" style="width: 100%">加载</el-button>
            </el-col>


            <vxe-table
                    style="margin-top: 100px"
                    align="center"
                    show-overflow
                    highlight-current-row
                    highlight-hover-column
                    resizable
                    row-key
                    :data="tableData">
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
<!--                        <el-button-->
<!--                                type="text"-->
<!--                                size="mini"-->
<!--                                @click="deleteFileByFileId(scope.row.id,scope.row.fileName)"-->
<!--                                title="删除">删除-->
<!--                        </el-button>-->
                    </template>
                </vxe-table-column>
            </vxe-table>
        </el-row>


    </div>
</template>

<script>
    import FileUploader from "@/platform/common/components/uploader/Uploader"
    import * as VueCookie from "vue-cookie";

    export default {
        name: "model7",
        data() {
            return{
                tableData: [],
                configurationKey: 'testEnclosure1',
                formId1: "111",
                allowUpload: true,
                allowDelete: true,
                allowDownload: true,
            }
        },
        components:{
            FileUploader
        },
        created() {
            this.getDataList()
        },
        methods:{
            uploadFinished() {
                this.getDataList()
            },
            getDataList() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/model7'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                    })
                }).then(({data}) => {
                    this.tableData = data.list
                        console.log(data)
                })
            },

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
                            this.getDataList()
                        } else {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                }).catch(() => {
                })
            }

        }
    }
</script>

<style scoped>

</style>