<template>
  <el-dialog
    :title="'跨月工时汇报'"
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
        <el-col :span="8">
          <el-form-item label="报工数量" prop="slaa">
            <!-- <el-tag>{{ dataForm.bgsl }}</el-tag> -->
            <el-input
              @input="changesl()"
              class="textinput"
              v-model="slaa"
              style="width: 60%"
              :disabled="true"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="报工工时" prop="gs">
            <el-input v-model="dataForm.gs" type="number"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="报工人" prop="bgr">
            <el-select
              v-model="dataForm.bgr"
              filterable
              clearable
              placeholder="请选择报工人"
            >
              <el-option
                v-for="item in bgrlist"
                :key="item.personid"
                :label="item.personname"
                :value="item.personid"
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
  name: "addReportGs",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      bgrlist: [],
      laId: "",
      maCodice: "",
      osIdList: [],
      singleNoList: "",
      //message实例容器  用于关闭上一个message
      messageBox: null,
      slaa: 0,
      sygs: 0,
      dataForm: {
        bgsl: "",
        gs: "",
        bgr: "",
      },
      dataRule: {
        gs: [{ required: true, message: "工时不能为空", trigger: "blur" }],
        bgr: [{ required: true, message: "报工人不能为空", trigger: "blur" }],
      },
    };
  },

  methods: {
    init(laid, macodice, bglenlist, osidlist, sNoList, sygs) {
      //this.dataForm.bgsl = osidlist.length;
      this.dataForm.bgsl = 0;
      this.dataForm.bgsl = bglenlist;
      this.slaa = bglenlist;
      this.laId = laid;
      this.maCodice = macodice;
      this.osIdList = osidlist;
      this.singleNoList = sNoList;
      this.sygs = sygs;
      this.visible = true;
      if (this.$refs["dataForm"] !== undefined) {
        this.$refs["dataForm"].resetFields();
      }
      // console.log("this.osId:" + this.osId);
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/getBgrList"),
        method: "get",
        params: this.appHttp.adornParams({
          maCodice: this.maCodice,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data.info));
          this.bgrlist = data.info;
        }
        this.dataListLoading = false;
      });
    },

    // 表单提交
    dataFormSubmit() {
      // this.isSubmitDisable = true;
      this.visible = false;
      console.log(this.dataForm.gs + "/////" + this.sygs);
      if (this.dataForm.gs > this.sygs) {
        //var msg = "汇报工时数超出剩余工时:" + this.sygs + "，无法提交。";
        var msg = "汇报工时数超出，无法提交!";
        this.$message.error(msg);
        return;
      }
      if (this.dataForm.gs < 0) {
        //var msg = "汇报工时数超出剩余工时:" + this.sygs + "，无法提交。";
        var msg = "工时有误!";
        this.$message.error(msg);
        return;
      }
      if (this.dataForm.bgr.length == 0) {
        var msg = "未选择报工人!";
        this.$message.error(msg);
        return;
      }
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        跨月工时汇报后无法撤消！<br/>
                        您确定要对任务进行跨月报工吗？
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.$refs["dataForm"].validate((valid) => {
          if (valid) {
            console.log("打开 osIdList:" + this.osIdList);
            console.log("打开 singleNoList:" + this.singleNoList);
            this.appHttp({
              url: this.appHttp.adornAppUrl("taskOperate/saveProcessRep"),
              method: "get",
              params: this.appHttp.adornParams({
                laid: this.laId,
                osid: JSON.stringify(this.osIdList),
                sl: this.slaa,
                gs: this.dataForm.gs,
                bgr: this.dataForm.bgr,
                singleNo: this.singleNoList,
                ty: 1,
              }),
            }).then(({ data }) => {
              if (data && data.code === 40000) {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message({
                  message: "跨月汇报成功！",
                  type: "success",
                  duration: 1500,
                });
                this.visible = false;
                this.$emit("refreshDataList");
              } else {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message.error(data.msg);
              }
            });
          }
        });
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>