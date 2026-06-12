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
            <el-tag>{{ dataForm.pgnum }}</el-tag>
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
      </el-row>
      <vxe-toolbar custom print export> </vxe-toolbar>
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
        ref="pgTable"
        :export-config="{}"
        :print-config="{}"
      >
        <vxe-table-column
          title="工序号"
          field="gxseq"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
          sortable
        />
        <vxe-table-column
          title="工序名称"
          field="gxname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
          sortable
        />
        <vxe-table-column
          title="数量"
          field="qty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
          sortable
        />
        <vxe-table-column
          title="工作中心"
          field="wcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        />
        <vxe-table-column
          title="设备"
          field="devname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
          sortable
        />
        <vxe-table-column
          title="检验组"
          field="ckname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
          sortable
        />
        <vxe-table-column
          title="计划开始时间"
          field="planstime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="计划结束时间"
          field="planetime"
          align="center"
          min-width="6%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="行状态"
          field="hstatus"
          align="center"
          min-width="4%"
          sortable
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.hstatus === '1'">保存</el-tag>
            <el-tag v-if="scope.row.hstatus === '2'">提交</el-tag>
            <el-tag v-if="scope.row.hstatus === '3'">审核</el-tag>
            <el-tag v-if="scope.row.hstatus === '4'">关闭</el-tag>
          </template>
        </vxe-table-column>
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
        pgnum: "",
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
      this.dataForm.pgnum = row.pgnum;
      this.dataForm.reqdate = this.formatData(row.createdate);
      this.dataForm.status = row.status;
      this.dataForm.reqdept = row.deptname;
      this.dataForm.reqer = row.creatername;
      this.dataListLoading = false;

      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuPG/" + row.pgnum),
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

    //数据导出
    exportData() {
      const $table = this.$refs.pgTable.value;
      $table.exportData({
        //默认勾选源
        filename: this.dataForm.pgnum + "派工明细",
        //是否显示头部
        isHeader: true,
        //是否显示尾部
        isFooter: true,
        //数据源是否显示
        original: true,
        //导出文件格式 csv、html、xml、txt
        type: "xml",
        //导出选择数据还是全部数据 current、selected、all
        mode: all,
        //支持单元格合并
        isMerge: true,
        //是否显示提示
        messgae: false,
      });
    },
  },
};
</script>
