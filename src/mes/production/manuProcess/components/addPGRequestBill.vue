<template>
  <el-dialog
    :title="'新增派工单'"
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
          <el-form-item label="派工单号" prop="nxreqnum">
            <el-tag>{{ dataForm.pgreqnum }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="派工日期" prop="reqdate">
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
          <el-form-item label="部门" prop="reqdept">
            <el-tag>{{ dataForm.reqdept }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="派工人" prop="reqer">
            <el-tag>{{ dataForm.reqer }}</el-tag>
          </el-form-item>
        </el-col>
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
          title="计划开始时间"
          field="laDtinprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="计划结束时间"
          field="laDtfiprv"
          align="center"
          min-width="8%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="工作中心"
          field="clCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="设备编号"
          field="maCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="检验组"
          field="checkGroup"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="定额单件工时"
          field="cpRaTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="数量"
          field="laQntprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="备注"
          field="bz"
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
        >提交</el-button
      >
      <el-button
        type="primary"
        icon="el-icon-circle-close"
        @click="visible = false"
        >关闭</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "addPGRequestBill",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      wclist: [],
      devlist: [],
      dataListLoading: false,
      userInfo: "",
      dataForm: {
        pgreqnum: "",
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
      // console.log("sessionStorage:" + JSON.stringify(sessionStorage));
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      // console.log("userInfo:" + JSON.stringify(this.userInfo));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm.pgreqnum = reqnum;
      this.dataForm.reqdate = this.formatData(new Date());
      this.dataForm.status = "新增";
      this.dataForm.reqdept = dept;
      this.dataForm.deptcode = deptcode;
      this.dataForm.reqer = this.userInfo.user.realName;
      this.dataForm.reqerNum = this.userInfo.user.userName;
      this.dataForm.dataList = reqlist;
      this.dataListLoading = false;
    },
    //table显示时，格式化时间类型
    FormData({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var dt = new Date(cellValue);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        var hh = dt.getHours();
        var mm = dt.getMinutes();
        var ss = dt.getSeconds();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d + " " + hh + ":" + mm + ":" + ss;
      }
    },
    //JS代码格式化时间类型
    formatData(value) {
      if (value != null && value != "") {
        var dt = new Date(value);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        var hh = dt.getHours();
        var mm = dt.getMinutes();
        var ss = dt.getSeconds();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d + " " + hh + ":" + mm + ":" + ss;
      }
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true;

      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuPG"),
        method: "post",
        data: this.appHttp.adornParams({
          dataform: this.dataForm,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "请确保条码已经打印和派工已完成",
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
  },
};
</script>
