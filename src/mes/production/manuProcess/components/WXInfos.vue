<template>
  <el-dialog
    :title="'查看详细信息'"
    :visible.sync="visible"
    width="1420px"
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
          <el-form-item label="外协申请单号">
            <el-tag>{{ dataForm.wxreqnum }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="申请日期">
            <el-tag>{{ dataForm.reqdate }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="单据状态">
            <el-tag v-if="dataForm.status === '1'">保存</el-tag>
            <el-tag v-if="dataForm.status === '2'">提交</el-tag>
            <el-tag v-if="dataForm.status === '3'" type="success">审核</el-tag>
            <el-tag v-if="dataForm.status === '4'" type="danger">关闭</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="申请部门">
            <el-tag>{{ dataForm.reqdept }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="申请人">
            <el-tag>{{ dataForm.reqer }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="协作部门">
            <el-tag>{{ dataForm.xzdept }}</el-tag>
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
        :scroll-x="{ enabled: true, gt: 1 }"
      >
        <vxe-table-column
          title="工序号"
          field="gxseq"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="工序名称"
          field="gxname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="订单号"
          field="smnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="外协厂家"
          field="wxer"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="协作工作中心"
          field="wxwc"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="出厂时间"
          field="outdate"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="出厂数量"
          field="outqty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="回厂时间"
          field="indate"
          align="center"
          min-width="6%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="回厂数量"
          field="inqty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="定额工时"
          field="workhour"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="检验组"
          field="checkgroup"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="原部门"
          field="deptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="原工作中心"
          field="wcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
      </vxe-table>
    </el-form>

    <span slot="footer" class="dialog-footer">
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
  name: "nxInfos",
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
        xzdept: "",
        xzdeptname: "",
        dataList: [],
      },
    };
  },
  methods: {
    //处理弹框
    init(row) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      // console.log("userInfo:" + JSON.stringify(this.userInfo));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm.wxreqnum = row.wxnum;
      this.dataForm.reqdate = this.formatData(row.createdate);
      this.dataForm.status = row.status;
      this.dataForm.reqdept = row.deptname;
      this.dataForm.reqer = row.creatername;
      this.dataForm.xzdept = row.xzdeptname;
      this.dataListLoading = false;

      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuNX/wx/" + row.wxnum),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("data.instance:" + JSON.stringify(data.instance));
          this.dataForm.dataList = data.instance;
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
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
  },
};
</script>
<style>
</style>

