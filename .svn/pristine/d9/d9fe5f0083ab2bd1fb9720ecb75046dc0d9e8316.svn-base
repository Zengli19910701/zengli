<template>
    <el-dialog
            :title="'询比价'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="500px"
            append-to-body>
        <div style="height: 300px">
            <file-uploader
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
        </div>
    </el-dialog>
</template>
<script>
    import FileUploader from "@/platform/common/components/uploader/FileUploader"

    export default {
        name:'OutsourceUpLoad',
        data() {
            return {
                visible: false,
                configurationKey: 'Outsource',
                formId:'',
                allowUpload: true,
                allowDelete: true,
                allowDownload: true,

            }
        },
        components: {
            FileUploader
        },

        methods:{
            init(erpOrderId){
                // console.log("123456486"+erpOrderId)
                this.formId = erpOrderId+"waibao";
                this.visible=true;
            },
            scopeChange() {
            },
            uploadComplete() {
            },
            uploadSuccess() {
            },
            uploadError() {
            },
            uploadFinished() {
            },
            error() {
            }
        }
    }
</script>
