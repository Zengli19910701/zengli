<template>
  <el-dialog title="大屏预览"
             top="0"
             fullscreen
             append-to-body
             width="100%"
             :visible.sync="dialogVisible"
             custom-class="report-design-dialog">
    <div style="height:100%;">
      <iframe ref="reportWindow"
              width="100%"
              height="100%"
              v-if="dialogVisible"
              frameborder="0"
              :src="currentUrl"></iframe>
    </div>
  </el-dialog>
</template>
<script>
export default {
  data () {
    return {
      dialogVisible: false,
      dialogLoading: true,
      currentUrl: ''
    };
  },
  methods: {
    init (title, appId) {
      let url = ''
      this.$http({
        url: this.$http.adornUrl('/bladeVisuals/action/getIdByTitle'),
        method: 'get',
        params: this.$http.adornParams({
          'title': title,
          'appId': appId,
        })
      }).then((response) => {
        if (response.data && response.data.code === 40000) {
          let id = response.data.id
          url = this.$http.adornUrl('/#/view/' + id, false)
          this.dialogVisible = true;
          this.currentUrl = url
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(response.data.msg)
        }
      }).catch(() => {
      })

    }
  }
};
</script>
<style lang="scss">
.report-design-dialog {
  overflow: hidden;
  margin: 0 !important;

  .el-dialog__body {
    position: absolute;
    width: 100%;
    top: 55px;
    bottom: 0;
    padding: 0 !important;
    max-height: none;
    overflow: hidden;
  }

  .el-dialog__header {
    padding: 15px;
  }
}
</style>
