<template>
  <article>
    <!-- 弹窗-->
    <single-page>
      <div slot="header"  style="padding-top: 16px" class="plist">
        <el-form :inline="true" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="工号名称" prop="proname">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.proname"
                  
                  placeholder="输入工号名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="订单编号" prop="olcodice">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.olcodice"
                  
                  placeholder="输入订单编号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件图号" prop="arcodiec">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.arcodiec"
                  
                  placeholder="输入零件图号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称" prop="ardesc">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.ardesc"
                  
                  placeholder="输入零件名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="内协单号" prop="dh">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.dh"
                 
                  placeholder="输入内协单号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="工作中心" prop="wcno">
                <el-select
                  v-model="sesrchParas.wcno"
                  filterable
                  default-first-option
                  placeholder="选择工作中心"
                  clearable
                  size="small"
                  
                >
                  <el-option
                    v-for="item in wcparalist"
                    :key="item.wcno"
                    :label="item.wcname"
                    :value="item.wcno"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-button
                round
               
                type="primary"
                @click="queryData"
                style="background-color:#409Eff;color:#fff;margin-left:40px"
              
                >查 询</el-button
              >
              <el-button
                round
                plain
                type="primary"
                @click="auditList()"
                >审 核</el-button
              >
            </div>
          </div>
        </el-form>
        <br>
      </div>
      <vxe-table
        slot="body"
        align="center"
        size="small"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataList"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
      >
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="单据状态"
          field="status"
          align="center"
          min-width="5%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status === '0'" effect="dark">保存</el-tag>
            <el-tag v-if="scope.row.status === '1'" effect="dark">提交</el-tag>
            <el-tag v-if="scope.row.status === '2'" effect="dark" type="success"
              >审核</el-tag
            ><el-tag v-if="scope.row.status === '3'" effect="dark" type="danger"
              >关闭</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="内协单号"
          field="nxnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="任务状态"
          field="laStatus"
          align="center"
          min-width="8%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.laStatus === '05'">未计划</el-tag>
            <el-tag v-if="scope.row.laStatus === '10'" effect="dark"
              >已计划</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '15'"
              effect="dark"
              class="stat-15"
              >已派工</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '20'"
              effect="dark"
              class="stat-20"
              >已领取</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '23'"
              effect="dark"
              type="warning"
              >暂停</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '25'"
              effect="dark"
              class="stat-25"
              >加工开始</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '30'"
              effect="dark"
              class="stat-30"
              >提交首检</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '35'"
              effect="dark"
              type="danger"
              >首检不通过</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '40'"
              effect="dark"
              class="stat-40"
              >首检通过</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '45'"
              effect="dark"
              class="stat-45"
              >提交专检</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '48'"
              effect="dark"
              class="stat-48"
              >正在专检</el-tag
            >
            <el-tag
              v-if="scope.row.laStatus === '50'"
              effect="dark"
              type="success"
              >任务完成</el-tag
            >
          </template>
        </vxe-table-column>
          <vxe-table-column
          title="工号名称"
          field="projectname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
        />
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="15%"
        />
        <vxe-table-column
          title="零件名称"
          field="ardesart"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="工序名称"
          field="bpname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="订单批次号"
          field="smnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="12%"
        />
      
        <vxe-table-column
          title="原部门"
          field="deptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="原工作中心"
          field="wcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
        />

        <vxe-table-column
          title="协作部门"
          field="xzdeptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="协作工作中心"
          field="nxwcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
        />
        <vxe-table-column
          title="协作设备"
          field="nxdevname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="申请人"
          field="creatername"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="申请时间"
          field="createtime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="7%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="定额单件工时"
          field="workhour"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="数量"
          field="qty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="审核人"
          field="auditername"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="审核时间"
          field="auditdate"
          align="center"
          :show-overflow-tooltip="true"
          min-width="7%"
          :formatter="FormData"
        />
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="160"
          title="操  作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-circle-check"
              label="审 核"
              @click="auditOne(scope.row)"
              :disabled="scope.row.status != '1' || btndisable"
              >审 核
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-circle-check"
              label="传递ERP"
              @click="sendERP(scope.row)"
              :disabled="scope.row.status != '2' || scope.row.istatus != '1'"
              >传递ERP
            </el-button>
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
export default {
  name: "NXEDList",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 15,
      total: 0,
      btndisable: false,
      wcparalist: [],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      sesrchParas: {
        proname: "",
        olcodice: "",
        arcodiec: "",
        ardesc: "",
        wcno: "",
        sta: "",
        dh: "",
      },
    };
  },

  created() {
    //console.log("created");
    this.getDataList();
    this.getWcList();
  },
  methods: {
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
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];

      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
      }
    },
    refresh() {
      this.sesrchParas.proname = "";
      this.sesrchParas.olcodice = "";
      this.sesrchParas.arcodiec = "";
      this.sesrchParas.ardesc = "";
      this.sesrchParas.wcno = "";
      this.sesrchParas.sta = "";
      this.sesrchParas.dh = "";
      this.getDataList();
    },

    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },

    //获取当前登录部门的工作中心信息
    getWcList() {
      //获取工作中心下的设备信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("basWorkcenter/getWcByCurrentUser"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.wcparalist = data.instance;
        }
      });
    },

    getDataList() {
      this.dataListLoading = true;
      this.dataList = [];
      this.sesrchParas.proname = this.sesrchParas.proname.replace(/\s*/g, "");
      this.sesrchParas.olcodice = this.sesrchParas.olcodice.replace(/\s*/g, "");
      this.sesrchParas.arcodiec = this.sesrchParas.arcodiec.replace(/\s*/g, "");
      this.sesrchParas.ardesc = this.sesrchParas.ardesc.replace(/\s*/g, "");
      this.sesrchParas.dh = this.sesrchParas.dh.replace(/\s*/g, "");
      var searchjson = JSON.stringify(this.sesrchParas);
      //获取任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuNX/getpageListByDept"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: searchjson,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log(JSON.stringify(data.page));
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

    //批量审核
    auditList() {
      this.dataListLoading = true;
      this.btndisable = true;
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行审核!";
        this.$message.error(msg);
        return;
      }
      this.$confirm("操作后不可恢复，是否确认审核？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuNX/setAuditList"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: this.dataListSelectionsId,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$alert(data.msg, "审核结果", {
              confirmButtonText: "确定",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
          this.dataListLoading = false;
          this.btndisable = false;
        });
      });
    },

    //单个审核
    auditOne(row) {
      var ids = '["' + row.id + '"]';
      this.$confirm("操作后不可恢复，是否确认审核？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("manuNX/setAuditList"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: ids,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: "已审核！",
              type: "success",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },

    //申请调用接口，将审核后的信息发送到ERP
    sendERP(row) {
      //获取工作中心下的设备信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuNX/nxSendToERP"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.id,
        }),
      }).then(({ data }) => {
        this.$message.info(data.msg);
        this.getDataList();
      });
    },
  },
};
</script>

<style scoped>
.stat-15 {
  background: #4aa02c;
}

.stat-20 {
  background: #c9be62;
}

.stat-25 {
  background: #347235;
}

.stat-30 {
  background: #e2a76f;
}

.stat-40 {
  background: #b87333;
}

.stat-45 {
  background: #e77461;
}

.stat-48 {
  background: #7f525d;
}
</style>
