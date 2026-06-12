<template>
  <article :style={height:height}>
    <div>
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
  </article>
</template>

<script>
import FileUploader from "@/platform/common/components/uploader/FileUploader"
// import FileUploader from '@/platform/common/components/ace-ui/WorkflowUpload.js'

export default {
  name: "ProductProcessEdit",
  data() {
    return {
      height: document.documentElement.clientHeight - 180 + 'px',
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

      allowUpload: true,
      allowDelete: true,
      allowDownload: true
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
      // this.getFileList()
    },
    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      // this.getFileList()
    },
    //分页改变
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        // this.getFileList();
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

    // getFileList() {
    //     this.appHttp({
    //         url: this.appHttp.adornAppUrl('/technology/getFileListByFromId'),
    //         method: 'get',
    //         params: this.appHttp.adornParams({
    //             formId: this.bomNodeId,
    //             configurationKey: 'productDrawing'
    //         })
    //     }).then(({data}) => {
    //         this.fileData = data.list
    //         console.log(data)
    //     })
    // },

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