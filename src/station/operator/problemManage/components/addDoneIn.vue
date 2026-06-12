<template>
  <el-dialog
    :title="'入库'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="800px"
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
        <el-col :span="11">
          <el-form-item label="入库数量" prop="bgsl">
            <el-tag>{{ dataForm.rksl }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="库位" prop="bgr">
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
      <el-button @click="visible = false">取消</el-button>
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >确定</el-button
      >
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
      singleNoList: "",
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        rksl: "",
        kw: "",
      },
      dataRule: {
        kw: [{ required: true, message: "库位不能为空", trigger: "blur" }],
      },
    };
  },

  methods: {
    init(laid, osidlist, sNoList) {
      this.dataForm.rksl = osidlist.length;
      this.laId = laid;
      this.osIdList = osidlist;
      this.singleNoList = sNoList;
      this.visible = true;
      if (this.$refs["dataForm"] !== undefined) {
        this.$refs["dataForm"].resetFields();
      }
      // console.log("this.osId:" + this.osId);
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
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          //console.log("打开 osIdList:" + this.osIdList);
          //console.log("打开 singleNoList:" + this.singleNoList);
          this.appHttp({
            url: this.appHttp.adornAppUrl("taskOperate/doneToStorage"),
            method: "get",
            params: this.appHttp.adornParams({
              laid: this.laId,
              osid: JSON.stringify(this.osIdList),
              sl: this.dataForm.rksl,
              kw: this.dataForm.kw,
              singleNo: this.singleNoList,
            }),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: "入库成功！",
                type: "success",
                duration: 1500,
              });
              this.visible = false;
              this.$emit("refresh");
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>