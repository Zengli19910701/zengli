<template>
  <el-dialog
    :title="'新增内协申请单'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1280px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="150px"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="外协申请单号" prop="nxreqnum">
            <el-tag>{{ dataForm.wxreqnum }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="申请日期" prop="reqdate">
            <el-tag>{{ dataForm.reqdate }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="单据状态" prop="status">
            <el-tag>{{ dataForm.status }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="申请部门" prop="reqdept">
            <el-tag>{{ dataForm.reqdept }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="申请人" prop="reqer">
            <el-tag>{{ dataForm.reqer }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="责任部门" prop="xzdept">
            <el-tag>{{ dataForm.xzdeptname }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>
      <vxe-table
        align="center"
        size="small"
        show-overflow
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataForm.dataList"
        ref="nxTable"
        @edit-closed="checkDate"
        :edit-config="{
          trigger: 'click',
          model: 'row',
        }"
      >
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="工序名称"
          field="opname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="订单号"
          field="olCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="工作中心"
          field="clCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="设备"
          field="maCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="计划出厂时间"
          field="planouttime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
          :formatter="FormData"
          :edit-render="{
            name: '$input',
            props: { type: 'date' },
          }"
        />
        <vxe-table-column
          title="计划回厂时间"
          field="planintime"
          align="center"
          min-width="8%"
          :formatter="FormData"
          :edit-render="{
            name: '$input',
            props: { type: 'date' },
          }"
        />
        <vxe-table-column
          title="数量"
          field="laQntprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
      </vxe-table>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        icon="el-icon-receiving"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >提 交</el-button
      >
      <el-button
        type="primary"
        icon="el-icon-circle-close"
        @click="visible = false"
        >关 闭</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "addWxRequestBill",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataListLoading: false,
      userInfo: "",
      dataForm: {
        wxreqnum: "",
        reqdate: "",
        status: "",
        reqdept: "",
        deptcode: "",
        reqer: "",
        reqerNum: "",
        dataList: [],
      },
    };
  },
  methods: {
    //处理弹框
    initSet(reqnum, dept, deptcode, reqlist) {
      //console.log("reqlist:" + JSON.stringify(reqlist));
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      // console.log("userInfo:" + JSON.stringify(this.userInfo));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm.wxreqnum = reqnum;
      this.dataForm.reqdate = this.formatData(new Date());
      this.dataForm.status = "新增";
      this.dataForm.reqdept = dept;
      this.dataForm.deptcode = deptcode;
      this.dataForm.reqer = this.userInfo.user.realName;
      this.dataForm.reqerNum = this.userInfo.user.userName;
      this.dataForm.dataList = reqlist;
      this.dataForm.xzdeptname = "物资保障部";
      this.dataListLoading = false;
    },
    //table显示时，格式化时间类型
    FormData({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var dt = new Date(cellValue);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d;
      }
    },

    //JS代码格式化时间类型
    formatData(value) {
      if (value != null && value != "") {
        var dt = new Date(value);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d;
      }
    },

    //分录校验是否通过
    checkFl() {
      var msg = "";
      var flag = 0;
      if (this.dataForm.dataList.length == 0) {
        flag++;
        msg = "请至少录入一条外协信息!";
      } else {
        for (var i = 0; i < this.dataForm.dataList.length; i++) {
          var dt = this.dataForm.dataList[i];
          if (
            dt.planouttime == "" ||
            typeof dt.planouttime == "undefined" ||
            dt.planouttime == null
          ) {
            flag++;
            msg += "第" + (i + 1) + "行请选择计划出厂时间!";
          }
          if (
            dt.planintime == "" ||
            dt.planintime == null ||
            typeof dt.planintime == "undefined"
          ) {
            flag++;
            msg += "第" + (i + 1) + "行请选择计划回厂时间!";
          }
        }
      }

      if (flag > 0) {
        this.$message.warning(msg);
        return false;
      } else {
        return true;
      }
    },

    // 表单提交
    dataFormSubmit() {
      if (!this.checkFl()) {
        return;
      }
      this.isSubmitDisable = true;

      this.appHttp({
        url: this.appHttp.adornAppUrl("manuNX/wx"),
        method: "post",
        data: this.appHttp.adornParams({
          dataform: this.dataForm,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
          this.visible = false;
          this.$emit("refresh");
          //this.$parent.refresh();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },

    //修改结束，保存数据
    checkDate({ row }) {
      var dt = this.formatData(new Date());
      var stime = this.formatData(row.planouttime);
      var etime = this.formatData(row.planintime);
      var diff = (new Date(row.planouttime) - new Date()) / (1000 * 3600 * 24);

      if (stime > etime) {
        var msg = "计划回厂时间不能早于计划出厂时间!";
        this.$message.error(msg);
        //row.planstime = this.oldstime;
        row.planintime = stime;
      }
    },
  },
};
</script>
<style>
.vxe-input--panel {
  z-index: 9998 !important;
}
</style>
