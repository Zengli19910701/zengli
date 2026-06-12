<template>
  <el-dialog
      :title="title"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="500px"
      append-to-body>

    <div v-if="loading">
      <img style="position:absolute;margin-left: 100px;margin-top: -100px" src="../components/2.gif">
    </div>

    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="handleOk()" label-width="80px">
      <el-form-item label="版本号" prop="versionNo">
        <el-input v-model="dataForm.versionNo" placeholder="请输入新的版本号" @change="this.selectChange()">

        </el-input>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="handleOk()" :disabled="isSubmitDisable">确定</el-button>
      </span>
  </el-dialog>
</template>
​
<script>
export default {
  data() {
    return {
      loading: false,

      title: '',
      code: '',
      dataList: [],
      versionId: '',
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        versionNo: '',
        inventoryId: '',
        flowCode: 'technologyEditApplication'
      },
      dataRule: {
        versionNo: [
          {required: true, message: '版本号不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(id, code, versionId, versionNo) {
      if (versionId) {
        this.title = '版本迭代';
      } else {
        this.title = '新版本创建'
      }
      this.dataForm.versionNo = '';
      this.visible = true;
      this.dataForm.inventoryId = id;
      this.code = code
      this.versionId = versionId;
      this.versionNo = versionNo;
    },

    // 表单提交
    handleOk() {
      if (this.versionId) {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            this.$confirm('即将为编码为  ' + this.code + '  的产品的版本号为 ' + this.versionNo + '    的工艺版本迭代为新的工艺版本,并将版本号定义为  ' + this.dataForm.versionNo + ' 是否继续?', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              this.isSubmitDisable = true
              this.loading = true
              this.dataForm.id = this.getUuid();
              this.appHttp({
                url: this.appHttp.adornAppUrl(`tecVersion/versionCopy`),
                method: 'post',
                params: this.appHttp.adornParams({
                  'versionId': this.versionId,
                  'versionNo': this.dataForm.versionNo,
                  'newVersionId': this.dataForm.id
                })
              }).then((request) => {
                if (request.data.code === 40000) {
                  this.visible = false;
                  this.loading = false;
                  this.isSubmitDisable = false;
                  this.$emit('refreshDataList')
                  this.$router.openTaskWindow({
                    flowCode: this.dataForm.flowCode,
                    formId: this.dataForm.id,
                    // params: {inventoryId: id}
                  });
                  // this.processShell.reloadPage({
                  //     formId: this.dataForm.id,
                  //     flowCode: this.dataForm.flowCode
                  // })
                } else {
                  this.loading = false;
                  this.isSubmitDisable = false;
                  this.messageBox && this.messageBox.close();
                  this.messageBox = this.$message.error(request.data.msg)
                }
              })

            }).catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              });
            });
          }
        });

      } else {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            this.$confirm('即将为编码为  ' + this.code + '  的产品创建新的工艺版本,并将版本号定义为  ' + this.dataForm.versionNo + ' 是否继续?', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              this.isSubmitDisable = true
              this.loading = true
              this.dataForm.id = this.getUuid();
              this.appHttp({
                url: this.appHttp.adornAppUrl(`tecVersion/add/addTechnologyVersion`),
                method: 'post',
                data: this.appHttp.adornData(this.dataForm)
              }).then((request) => {
                if (request.data.code === 40000) {
                  this.visible = false;
                  this.loading = false;
                  this.isSubmitDisable = false;
                  this.$emit('refreshDataList')
                  this.$router.openTaskWindow({
                    flowCode: this.dataForm.flowCode,
                    formId: this.dataForm.id,
                    // params: {inventoryId: id}
                  });
                  // this.processShell.reloadPage({
                  //     formId: this.dataForm.id,
                  //     flowCode: this.dataForm.flowCode
                  // })
                } else {
                  this.loading = false
                  this.isSubmitDisable = false
                  this.messageBox && this.messageBox.close();
                  this.messageBox = this.$message.error(request.data.msg)
                }
              })

            }).catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              });
            });
          }
        });
      }
    },

    getUuid() {
      let s = [];
      let hexDigits = "0123456789abcdef";
      for (let i = 0; i < 36; i++) {
        s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
      }
      s[14] = "4";  // bits 12-15 of the time_hi_and_version field to 0010
      s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1);  // bits 6-7 of the clock_seq_hi_and_reserved to 01
      s[8] = s[13] = s[18] = s[23] = "-";

      let uuid = s.join("");
      return uuid;
    },
  }
}
</script>