<template>
    <el-form style="overflow-y: auto; height: 100%;">
        <div style="padding-left: 10px; padding-top: 10px; text-align: left;">
            <el-checkbox v-model="allowUpload">允许上传</el-checkbox>
            <el-checkbox v-model="allowDownload">允许下载</el-checkbox>
            <el-checkbox v-model="allowDelete">允许删除</el-checkbox>
            <el-input v-model="configurationKey"></el-input>
            <el-input v-model="formId"></el-input>
            <el-input v-model="formId1"></el-input>
            <el-input v-model="message"/>
            <el-button @click="getFiles">获取文件列表</el-button>
        </div>
        <el-row>
            <file-uploader ref="fileUploader"
                           :configuration-key="configurationKey"
                           :form-id="formId1"
                           :allow-upload="allowUpload"
                           :allow-delete="allowDelete"
                           :allow-download="allowDownload"/>

        </el-row>
    </el-form>
</template>

<script>
    import FileUploader from "../platform/common/components/uploader/FileUploader";

    export default {
        name: "UploadTest",
        components: {FileUploader},
        data() {
            return {
                configurationKey: '1',
                formId: '123456789',
                formId1: '1234567890',
                allowUpload: true,
                allowDownload: true,
                allowDelete: true,
                message: ''
            }
        },
        methods: {
            uploadComplete(file) {
                this.message = 'uploadComplete';
            },
            uploadSuccess(file, response) {
                this.message = 'uploadSuccess';
            },
            uploadError(file, reason) {
                this.message = 'uploadError';
            },
            uploadFinished() {
                this.message = 'uploadFinished';
                this.$refs.fileUploader.refresh();
            },
            error(type) {
                this.message = 'error';
            },
            getFiles() {
                this.message = this.$refs.fileUploader.getFiles().length;
            }
        }
    }
</script>

<style scoped>

</style>