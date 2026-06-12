<template>
  <el-dialog
    :title="'查看详细信息'"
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
          <el-form-item label="派工单号">
            <el-tag>{{ dataForm.laId }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="配送条码">
            <el-tag>{{ dataForm.psCode }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="创建人">
            <el-tag>{{ dataForm.createman }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="创建时间">
            <el-tag>{{ dataForm.createtime }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="部门编号">
            <el-tag>{{ dataForm.department }}</el-tag>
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
          title="协作工作中心"
          field="nxwcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="协作设备"
          field="nxdevname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="计划开始时间"
          field="planstime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="计划结束时间"
          field="planetime"
          align="center"
          min-width="6%"
        />
        <vxe-table-column
          title="数量"
          field="qty"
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
        <vxe-table-column
          title="原设备"
          field="devname"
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
  name: "ddetielwin",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataListLoading: false,
      userInfo: "",
      dataForm: {
        laId: "",
        psCode: "",
        createman: "",
        createtime: "",
        department: "",
        id: "",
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
      this.dataForm.laId = row.laId;
      this.dataForm.psCode = row.psCode;
      this.dataForm.createman = row.status;
      this.dataForm.createtime = row.deptname;
      this.dataForm.department = row.creatername;
      this.dataForm.id = row.xzdeptname;
      this.dataListLoading = false;

      this.appHttp({
        url: this.appHttp.adornAppUrl("/Distribution/manulist"),
        method: "get",
        params: this.appHttp.adornParams({
          id: this.dataForm.id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data.instance:" + JSON.stringify(data.instance));
          this.dataForm.dataList = data.instance;
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    // //table显示时，格式化时间类型
    // FormData({ cellValue }) {
    //   if (cellValue != null && cellValue != "") {
    //     var dt = new Date(cellValue);
    //     var y = dt.getFullYear();
    //     var m = dt.getMonth() + 1;
    //     var d = dt.getDate();
    //     if (m < 10) m = "0" + m;
    //     if (d < 10) d = "0" + d;
    //     return y + "-" + m + "-" + d;
    //   }
    // },

    // //JS代码格式化时间类型
    // formatData(value) {
    //   if (value != null && value != "") {
    //     var dt = new Date(value);
    //     var y = dt.getFullYear();
    //     var m = dt.getMonth() + 1;
    //     var d = dt.getDate();
    //     if (m < 10) m = "0" + m;
    //     if (d < 10) d = "0" + d;
    //     return y + "-" + m + "-" + d;
    //   }
    // },
  },
};
</script>
