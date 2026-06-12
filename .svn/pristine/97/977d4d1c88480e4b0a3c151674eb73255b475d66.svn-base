<template>
  <article>
    <single-page>
      <div slot="header"  style="padding-top: 16px" class="plist">
        <el-form :inline="true" :model="formInline"  label-width="88px">
          <div style="display: flex">
           <div style="text-align: left; flex: 1">

          
          <el-form-item label="工号:">
            <el-input
              clearable
              v-model="formInline.projectName"
              placeholder="请输入工号">
            </el-input>
          </el-form-item>
          <el-form-item label="订单号:">
            <el-input
              clearable
              v-model="formInline.scNum"
              placeholder="请输入订单号">
            </el-input>
          </el-form-item>
          <el-form-item label="批次号:">
            <el-input
              clearable
              v-model="formInline.olCodice"
              placeholder="请输入批次号">
            </el-input>
          </el-form-item>
          <el-form-item label="零件图号:">
            <el-input
              clearable
              v-model="formInline.arCodice"
              placeholder="请输入零件图号">
            </el-input>
          </el-form-item>
          <el-form-item label="零件名称:">
            <el-input
              clearable
              v-model="formInline.arDesart"
              placeholder="请输入零件名称">
            </el-input>
          </el-form-item>
          <el-form-item label="设备:">
            <el-input
              clearable
              v-model="formInline.deviceName"
              placeholder="请输入设备名称">
            </el-input>
          </el-form-item>
          <el-form-item label="部门:">
            <el-input
              clearable
              v-model="formInline.departmentName"
              placeholder="请输入部门名称">
            </el-input>
          </el-form-item>
          <el-button
            size="mini"
            round
            type="primary"
            @click="onSubmit"
            style="background-color:#409Eff;color:#fff;margin-left:40px"
            icon="el-icon-search">查 询
          </el-button>
          <el-button
            style="margin-bottom:10px"
            type="primary"
            round
            plain
            size="mini"
            @click="refresh()"
            icon="el-icon-refresh-left">重 置
          </el-button>
           </div></div>
        </el-form>
      </div>
      <vxe-table
        slot="body"
        align="center"
        size="mini"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataList">
        <vxe-table-column
          title="序号"
          type="seq"
          width="50px">
        </vxe-table-column>
        <vxe-table-column
          title="任务号"
          field="laId"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="单件号"
          field="singleNo"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="工号"
          field="projectName"
          min-width="2%"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="批次号"
          field="olCodice"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="arCodice"
          min-width="4%"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="arDesart"
          min-width="2%"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="部门"
          field="departmentName"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="工序名称"
          field="processName"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="设备"
          field="deviceName"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="计划数量"
          field="laQntprv"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="计划开始"
          field="laDtinprv"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="计划结束"
          field="laDtfiprv"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          title="电子跟道卡"
          width="90px">
          <template slot-scope="scope">
            <el-button size="mini" type="primary" @click="eCard(scope.row)">查阅</el-button>
          </template>
        </vxe-table-column>
        <vxe-table-column
          header-align="center"
          align="center"
          title="首检"
          width="80px">
          <template slot-scope="scope">
            <el-button size="mini" type="primary" @click="fCheck(scope.row)">首检</el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
      <vxe-pager
        slot="footer"
        perfect
        size="small"
        :current-page="current"
        :page-size="size"
        :total="total"
        :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]"
        @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
  </article>
</template>

<script>
import Utils from "@/utils.js";

export default {
  name: "checkInfoList",
  inject: ["reload"],
  data() {
    return {
      disabled: true,
      formInline: {
        projectName: "",
        scNum: "",
        olCodice: "",
        arCodice: "",
        arDesart: "",
        deviceName: "",
        departmentName: "",
      },
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
    };
  },
  components: {},

  created() {
    this.getDataList();
    var that = this;
    Utils.$on("demo", function () {
      that.getDataList();
    });
  },

  mounted() {
    
  },

  destroyed(){
    Utils.$off('demo');
  },

  methods: {

    functionB() {
      this.getDataList();
    },

    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
    },

    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },
    refresh() {
      this.formInline.projectName = "";
      this.formInline.olCodice = "";
      this.formInline.scNum = "";
      this.formInline.arCodice = "";
      this.formInline.arDesart = "";
      this.formInline.deviceName = "";
      this.formInline.departmentName = "";
      this.getDataList();
    },
    getDataList() {
      this.dataList = [];
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      console.log(this.userInfo);
      this.dataListLoading = true;
      var json = JSON.stringify(this.formInline);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          searchModel: json,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },
    onSubmit() {
      this.getDataList();
    },
    eCard(row) {
      this.data.title = "电子跟道卡";
      this.data.path = "电子跟道卡" + row.singleNo;
      this.data.name = "电子跟道卡" + row.singleNo;
      this.data.url =
        "station/operator/problemManage/components/ProblemManageRouterCart";
      this.$router.createDynamicRoute(
        this.data,
        { singlenum: row.singleNo,
          id: row.laId},
        true
      );
    },
    fCheck(row) {
      this.data.title = "首件检验明细";
      this.data.path = "首件检验明细" + row.laId + row.osId;
      this.data.name = "首件检验明细" + row.laId + row.osId;
      this.data.url = "mes/check/checkInfo/conponents/FastCheckInfo";
      this.$router.createDynamicRoute(
        this.data,
        { laId: row.laId, 
          osId: row.osId, 
          psId: row.psId, 
          projectName: row.projectName,
          arCodice: row.arCodice,
          arDesart: row.arDesart,
          laCodseq: row.laCodseq,
          singleNo: row.singleNo,
        },
        true
      );
    },
  },
};
</script>
<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}
</style>
