<template>
  <el-dialog
    :title="'入库'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="500px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="150px"
    >
      <el-row>
        <el-col :span="18">
          <el-form-item label="请选择库位" prop="bgr">
            <el-select
              v-model="dataForm.kw"
              filterable
              clearable
              placeholder="请选择库位"
            >
              <el-option
                v-for="item in kwlist"
                :key="item.psName"
                :label="item.psDesc"
                :value="item.psName"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="dataFormSubmit()" :disabled="isSubmitDisable"
        >提 交</el-button
      >
      <el-button @click="visible = false">取 消</el-button>
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "addDoneIn",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      kwlist: [],
      laId: "",
      osIdList: [],
      singleNoList: [],
      dtlist: "",
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        kw: "",
      },
      dataRule: {
        kw: [{ required: true, message: "库位不能为空", trigger: "blur" }],
      },
    };
  },

  methods: {
    init(laid, oslist, solist) {
      this.osIdList = oslist;
      this.singleNoList = solist;
      this.laId = laid;
      this.visible = true;
      this.dataForm.kw = "";
      console.log("this.osIdList:" + JSON.stringify(this.osIdList));
      console.log("this.singleNoList:" + JSON.stringify(this.singleNoList));

      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/getKwList"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.kwlist = data.info;
        }
        this.dataListLoading = false;
      });
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true;
      this.visible = false;
      if (typeof this.dataForm.kw == "undefined" || this.dataForm.kw == "") {
        this.$message.warning("请选择库位后再提交。");
      } else {
        this.appHttp({
          url: this.appHttp.adornAppUrl("taskOperate/rjToStorage"),
          method: "get",
          params: this.appHttp.adornParams({
            laid: this.laId,
            osid: JSON.stringify(this.osIdList),
            kw: this.dataForm.kw,
            singleNo: JSON.stringify(this.singleNoList),
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.success(data.info);
            this.visible = false;
            this.$emit("refresh");
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.info);
          }
        });
      }

      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>