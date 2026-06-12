<template>
  <el-dialog
      :title="'附件管理'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <div style="height: 500px">
      <el-tabs v-model="scope" type="card" @tab-click="scopeChange">
        <el-tab-pane label="项目策划" name="1">
          <file-uploader
              :configuration-key="configurationKey"
              :form-id="formId1"
              :allow-upload="allowUpload"
              :allow-delete="allowDelete"
              :allow-download="allowDownload"
              @uploadComplete="uploadComplete"
              @uploadSuccess="uploadSuccess"
              @uploadError="uploadError"
              @uploadFinished="uploadFinished"
              @error="error"/>
        </el-tab-pane>
        <el-tab-pane label="工艺评审" name="2">
          <file-uploader
              :configuration-key="configurationKey"
              :form-id="formId2"
              :allow-upload="allowUpload"
              :allow-delete="allowDelete"
              :allow-download="allowDownload"
              @uploadComplete="uploadComplete"
              @uploadSuccess="uploadSuccess"
              @uploadError="uploadError"
              @uploadFinished="uploadFinished"
              @error="error"/>
        </el-tab-pane>
        <el-tab-pane label="首件鉴定" name="3">
          <file-uploader
              :configuration-key="configurationKey"
              :form-id="formId3"
              :allow-upload="allowUpload"
              :allow-delete="allowDelete"
              :allow-download="allowDownload"
              @uploadComplete="uploadComplete"
              @uploadSuccess="uploadSuccess"
              @uploadError="uploadError"
              @uploadFinished="uploadFinished"
              @error="error"/>
        </el-tab-pane>
        <el-tab-pane label="产品质量评审" name="4">
          <file-uploader
              :configuration-key="configurationKey"
              :form-id="formId4"
              :allow-upload="allowUpload"
              :allow-delete="allowDelete"
              :allow-download="allowDownload"
              @uploadComplete="uploadComplete"
              @uploadSuccess="uploadSuccess"
              @uploadError="uploadError"
              @uploadFinished="uploadFinished"
              @error="error"/>
        </el-tab-pane>
        <el-tab-pane label="报验相关资料" name="5">
          <file-uploader
              :configuration-key="configurationKey"
              :form-id="formId5"
              :allow-upload="allowUpload"
              :allow-delete="allowDelete"
              :allow-download="allowDownload"
              @uploadComplete="uploadComplete"
              @uploadSuccess="uploadSuccess"
              @uploadError="uploadError"
              @uploadFinished="uploadFinished"
              @error="error"/>
        </el-tab-pane>
      </el-tabs>
    </div>
  </el-dialog>
</template>
​
<script>

import FileUploader from "@/platform/common/components/uploader/FileUploader"

export default {
  name: "add-or-update",
  data() {
    return {
      visible: false,
      scope: '',

      configurationKey: 'erpOrderEnclosure',
      formId1: '',
      formId2: '',
      formId3: '',
      formId4: '',
      formId5: '',

      allowUpload: true,
      allowDelete: true,
      allowDownload: true
      
    }
  },

  components: {
    FileUploader
  },

  methods: {
    init(erpOrderId) {
      this.scope = '1'
      this.formId1 = erpOrderId + "1"
      this.formId2 = erpOrderId + "2"
      this.formId3 = erpOrderId + "3"
      this.formId4 = erpOrderId + "4"
      this.formId5 = erpOrderId + "5"
      this.visible = true;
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