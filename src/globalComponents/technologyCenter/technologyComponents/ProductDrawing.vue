<template>
  <article>
    <el-row>
      <el-col :span="24">
        <file-uploader
            style="margin-top: 50px;padding: 10px"
            :configuration-key="configurationKey"
            operationName="add"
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

    <!--        <vxe-table-->
    <!--                align="center"-->
    <!--                size="small"-->
    <!--                show-overflow-->
    <!--                export-config-->
    <!--                highlight-hover-row-->
    <!--                highlight-hover-column-->
    <!--                resizable-->
    <!--                row-key-->
    <!--                auto-resize-->
    <!--                sync-resize-->
    <!--                :loading="dataListLoading"-->
    <!--                @checkbox-change="selectionChangeHandle"-->
    <!--                @checkbox-all="selectionChangeHandle"-->
    <!--                :data="fileData"-->
    <!--        >-->
    <!--            <vxe-table-column type="seq" width="60"></vxe-table-column>-->
    <!--            <vxe-table-column field="fileName" title="文件名"></vxe-table-column>-->
    <!--            <vxe-table-column field="secretLevel" title="密级">-->
    <!--                <template slot-scope="scope">-->
    <!--                    <el-tag type="success" v-if="scope.row.secretLevel === 1">绝密</el-tag>-->
    <!--                    <el-tag type="success" v-if="scope.row.secretLevel === 2">机密</el-tag>-->
    <!--                    <el-tag type="success" v-if="scope.row.secretLevel === 3">秘密</el-tag>-->
    <!--                    <el-tag type="success" v-if="scope.row.secretLevel === 4">内部</el-tag>-->
    <!--                    <el-tag type="success" v-if="scope.row.secretLevel === 5">非密</el-tag>-->
    <!--                </template>-->
    <!--            </vxe-table-column>-->
    <!--            <vxe-table-column title="操作">-->
    <!--                <template slot-scope="scope">-->
    <!--                    <el-button-->
    <!--                            type="text"-->
    <!--                            size="mini"-->
    <!--                            @click="download(scope.row.id)"-->
    <!--                            title="下载">下载-->
    <!--                    </el-button>-->
    <!--                    <el-button-->
    <!--                            type="text"-->
    <!--                            size="mini"-->
    <!--                            @click="deleteFileByFileId(scope.row.id,scope.row.fileName)"-->
    <!--                            title="删除">删除-->
    <!--                    </el-button>-->
    <!--                </template>-->
    <!--            </vxe-table-column>-->
    <!--        </vxe-table>-->
    <!--        <vxe-pager-->
    <!--                style="position: absolute;bottom: 0px;width: 100%"-->
    <!--                perfect-->
    <!--                size="small"-->
    <!--                :current-page="current"-->
    <!--                :page-size="size"-->
    <!--                :total="total"-->
    <!--                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"-->
    <!--                @page-change="currentChangeHandle"-->
    <!--        ></vxe-pager>-->
  </article>
</template>

<script>
// import FileUploader from "@/platform/common/components/uploader/Uploader"
import FileUploader from '@/platform/common/components/ace-ui/WorkflowUpload.js'

export default {
  name: "ProductProcessEdit",
  data() {
    return {
      configurationKey: 'productDrawing',
      dataListLoading: false,
      formId: '',
      versionId: '',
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
    init(versionId) {
      this.versionId = versionId;
      this.formId = this.versionId;
    },

    uploadComplete() {

    },
    uploadSuccess() {

    },
    uploadError() {

    },
    uploadFinished() {
      // this.getFileList()
    },
    error() {

    },
  }
}
</script>

<style scoped>

</style>