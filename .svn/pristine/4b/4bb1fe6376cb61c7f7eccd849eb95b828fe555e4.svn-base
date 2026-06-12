<template>
  <el-dialog
    :title="'暂停原因(可多选)'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="500px"
    append-to-body
  >
    <el-checkbox-group v-model="checkedList" style="margin-left: 1.5%">
      <el-checkbox label="物料问题" style="width: 140px"> </el-checkbox>
      <el-checkbox label="工艺问题" style="width: 140px"> </el-checkbox>
      <el-checkbox label="设备问题" style="width: 140px"> </el-checkbox><br />
      <el-checkbox label="自制件不齐套" style="width: 140px"> </el-checkbox>
      <el-checkbox label="配套件不齐套" style="width: 140px"> </el-checkbox>
      <el-checkbox label="工装/夹具/刀具/量具不齐套" style="width: 140px">
      </el-checkbox
      ><br />
      <el-checkbox label="工艺资料不齐套" style="width: 140px"> </el-checkbox>
      <el-checkbox label="计划调整" style="width: 140px"> </el-checkbox>
      <el-checkbox label="是否停机" style="width: 140px"> </el-checkbox> <br />
      <el-checkbox label="其他" style="width: 140px"> </el-checkbox>
    </el-checkbox-group>
    <span slot="footer" class="dialog-footer"
      ><br />
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        style="margin-right: 30px"
        >确定</el-button
      ><el-button
        type="primary"
        @click="visible = false"
        style="margin-right: 210px"
        >取消</el-button
      >
    </span>
  </el-dialog>
</template>

<script>
export default {
  name: "PauseReport",
  data() {
    return {
      visible: false,
      checkedList: [],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      laid: "",
      userInfo: "",
      macodice: "",
      stat: "",
    };
  },
  created() {
    this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
  },
  methods: {
    init(id, maCodice, laStatuss) {
      this.visible = true;
      this.checkedList = [];
      this.laid = id;
      this.macodice = maCodice;
      this.stat = laStatuss;
    },

    // 表单提交
    dataFormSubmit() {
      //console.log(this.checkedList.toString())
      if (this.checkedList.length < 1) {
        this.$message({
          type: "warning",
          message: "未选择暂停原因，不允许提交！",
        });
      } else {
        this.appHttp({
          url: this.appHttp.adornAppUrl("taskOperate/pauseReport"),
          method: "get",
          params: this.appHttp.adornParams({
            laId: this.laid,
            reas: this.checkedList.toString(),
            maco: this.macodice,
          }),
        }).then((result) => {
          let data = result.data;
          //console.log("data:" + JSON.stringify(data));
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: "任务暂停成功！",
              type: "success",
              duration: 1500,
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.stat);
          }
          this.visible = false;
          this.$emit("refresh");
        });
      }
    },
  },
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

.el-checkbox__label {
  display: inline-block;
  padding-left: 10px;
  line-height: 35px;
  font-size: 15px;
}

.button1 {
  width: 67px;
}

.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 67px;
}
</style>