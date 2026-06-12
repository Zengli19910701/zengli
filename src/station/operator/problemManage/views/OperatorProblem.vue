<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <pause-report ref="PauseReport" @refresh="refresh"></pause-report>

    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" :model="formInline" label-width="88px">
          <div style="display: flex">
                <div style="text-align: left; flex: 1">
          <el-form-item label="工号名称">
            <el-input
              clearable
              v-model="formInline.co_descom"
              placeholder="请输入工号名称"
              @keyup.enter.native="queryData"
            ></el-input>
          </el-form-item>

          <el-form-item label="批次号">
            <el-input
              clearable
              v-model="formInline.ol_codice"
              placeholder="请输入批次号"
              @keyup.enter.native="queryData"
            ></el-input>
          </el-form-item>

          <el-form-item label="零件图号">
            <el-input
              clearable
              v-model="formInline.ar_codice"
              placeholder="请输入零件图号"
              @keyup.enter.native="queryData"
            ></el-input>
          </el-form-item>

          <el-form-item label="零件名称">
            <el-input
              clearable
              v-model="formInline.ar_desart"
              placeholder="请输入零件名称"
              @keyup.enter.native="queryData"
            ></el-input>
          </el-form-item>

          <el-form-item label="设备名称">
            <el-input
              clearable
              v-model="formInline.ma_desmac"
              placeholder="请输入设备名称"
              @keyup.enter.native="queryData"
            ></el-input>
          </el-form-item>
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            @click="queryData"
            style="background-color:#409Eff;color:#fff;margin-left:40px"
            >查 询
          </el-button>
          <!-- <br> -->
           <!-- <div style="display:inline-block;float:right">
          <vxe-toolbar
           style="padding:10px 10px 0px 0px"
           custom 
           print 
           export 
           :refresh="{ query: this.refresh }"
           >
          </vxe-toolbar></div> -->
                <br>
        
        <!-- <vxe-toolbar
          custom
          print
          export
          :refresh="{ query: this.refresh }"
          style="margin-right: 1%"
        > -->
          <!-- <template v-slot:tools> -->

            </div></div>
            </el-form>
            <br>
      </div>
         
        <!-- </vxe-toolbar> -->
      <!-- </div> -->
    <div slot="body">
      <div 
        style="background-color:white;height:50px;padding-top:8px;margin-right: 1%">
      <vxe-toolbar
        style="padding:10px 10px 0px 0px;margin-top:-8px;float:right;"
        custom 
        print 
        export 
        :refresh="{ query: this.refresh }"
        >
      </vxe-toolbar>
      <div 
        style="margin-top:2px;margin-left:10px;">
        <el-button
          round
          plain
          type="primary"
          @click="prePare"
          icon="el-icon-tickets"
          >准 备</el-button
        >
        <el-button
          round
          plain
          type="primary"
          @click="pauseReport"
          icon="el-icon-close"
          >暂 停</el-button
        >
        <el-button
          round
          plain
          type="primary"
          @click="recoveryReport"
          icon="el-icon-refresh-left"
          >恢 复</el-button
        >
        <el-button
          round
          plain
          type="primary"
          @click="gyInfo"
          style="margin-right: 12px"
          icon="el-icon-view"
        >
          工 艺
        </el-button>
      </div>
      </div>
      <vxe-table
        slot="body"
        style="margin-right: 1%;"
        align="center"
        size="mini"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :cell-style="cellStyle"
        :loading="dataListLoading"
        :data="dataList"
        @cell-dblclick="prePare"
        @cell-click="handleClick"
      >
        <vxe-table-column
          title="任务状态"
          field="laStatus"
          align="center"
          min-width="6%"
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
          title="订单批次号"
          field="olCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
          sortable
        />
        <vxe-table-column
          title="工号名称"
          field="projectname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        />
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
          sortable
        />
        <vxe-table-column
          title="零件名称"
          field="ardesart"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
          sortable
        />
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="工序名称"
          field="bpname"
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
          title="计划开始时间"
          field="laDtinprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="备注"
          field="bz"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :edit-render="{
            name: 'input',
          }"
        />
        <vxe-table-column
          title="设备名称"
          field="devbm"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
          sortable
        />
        <vxe-table-column
          title="检验组"
          field="ckname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="定额单件工时"
          field="cpRaTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="工作中心"
          field="wcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          sortable
        />
        <vxe-table-column
          title="计划结束时间"
          field="laDtfiprv"
          align="center"
          min-width="9%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          title="操 作"
          width="300px"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="primary"
              @click="zbHandle(scope.row)"
              v-if="false"
              >准备</el-button
            >
            <el-button
              size="mini"
              type="primary"
              :disabled="
                !(scope.row.laStatus < 20) ||
                scope.row.qxwgfg == 1 ||
                scope.row.sbzyfg == 1
              "
              @click="lqHandle(scope.row.laId)"
              >领取</el-button
            >
            <el-button
              size="mini"
              type="primary"
              :disabled="!(scope.row.laStatus == 20)"
              @click="kgHandle(scope.row.laId, scope.row.laStatus)"
              >开工</el-button
            >
            <el-button
              size="mini"
              type="primary"
              :disabled="scope.row.laStatus < 25 || scope.row.laStatus > 40"
              @click="bJHandle(scope.row)"
              >报检</el-button
            >
            <el-button
              size="mini"
              type="primary"
              :disabled="!(scope.row.laStatus >= 25)"
              @click="bgHandle(scope.row)"
              >报工</el-button
            >
          </template>
        </vxe-table-column>
      </vxe-table>
      <vxe-pager
        style="margin-right: 1%"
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
      </div>
    </single-page>
  </article>
</template>

<script>
import PauseReport from "../components/ProbleManagePause";
import Utils from "@/utils.js";

export default {
  name: "Process",
  inject: ["reload"],
  data() {
    return {
      disabled: true,
      formInline: {
        co_descom: "",
        ol_codice: "",
        ar_codice: "",
        ar_desart: "",
        ma_desmac: "",
      },
      dataList: [],
      dataListLoading: false,
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      //勾选传到后台的数据
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      data1: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      data2: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      laid: "",
      maco: "",
      lasta: "",
      projectno: "",
      snodeid: "",
      arcodice: "",
      laCodseq: "",
      olcodice: "",
    };
  },
  components: {
    PauseReport,
  },
  created() {
    this.getDataList();
    var that = this;
    Utils.$on("Process", function () {
      that.getDataList();
    });
  },
  mounted() {},

  destroyed() {
    Utils.$off("Process");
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

    //点击单元格行
    handleClick({ row }) {
      this.laid = row.laId;
      this.maco = row.maCodice;
      this.lasta = row.laStatus;
      this.projectno = row.projectno;
      this.snodeid = row.scsnodeid;
      this.arcodice = row.arcodice;
      this.laCodseq = row.laCodseq;
      this.olcodice = row.olCodice;
    },

    //重置刷新
    refresh() {
      this.formInline.co_descom = "";
      this.formInline.ol_codice = "";
      this.formInline.ar_codice = "";
      this.formInline.ar_desart = "";
      this.formInline.ma_desmac = "";
      this.getDataList();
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

    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },
    //获取列表数据
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formInline);
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data.page.records:" + JSON.stringify(data.page.records));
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

    //点击 准备 按钮
    zbHandle(row) {
      this.data.title = "生产准备";
      this.data.path = "OperatorProblem" + Math.floor(Math.random() * 100) + 1;
      this.data.name = this.data.path;
      this.data.url = "station/operator/problemManage/components/zbTabs";
      this.$router.createDynamicRoute(
        this.data,
        { id: row.laId, smnum: row.olCodice, gxseq: row.laCodseq },
        true
      );
      // this.$router.push({name: 'PlanEdit', params: {workOrderId: row.id}});
    },
    //数据表显示格式 调整
    cellStyle({ row, rowIndex, column, columnIndex }) {
      if (columnIndex === 0) {
        if (row.laStatus === "25") {
          return {
            color: "Gold",
          };
        }
        if (row.laStatus === "15") {
          return {
            color: "green",
          };
        }
        if (row.laStatus === "20") {
          return {
            color: "Plum",
          };
        }
        if (row.laStatus === "23") {
          return {
            color: "Snow3",
          };
        }
        if (row.laStatus === "30") {
          return {
            color: "Peru",
          };
        }
        if (row.laStatus === "35") {
          return {
            color: "Purple",
          };
        }
        if (row.laStatus === "45") {
          return {
            color: "Magenta",
          };
        }
        if (row.laStatus === "48") {
          return {
            color: "Snow4",
          };
        }
        if (row.laStatus === "50") {
          return {
            color: "ForesGreen",
          };
        }
      }
    },
    //点击 领取 按钮
    lqHandle(id) {
      this.dataListLoading = true;
      //console.log("领取id:" + id);
      //判断工号是否停工：
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/takeJob"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message.success("任务领取成功.");
          this.getDataList();
        } else {
          this.$message.warning(data.info);
        }
        this.dataListLoading = false;
      });
    },

    //点击 开工 按钮
    kgHandle(id, laStatuss) {
      this.dataListLoading = true;
      //判断工号是否停工：
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/startJob"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: id,
        }),
      }).then(({ data }) => {
        console.log("data:" + JSON.stringify(data));
        if (data && data.code === 40000) {
          this.$message.success(data.info);
          this.getDataList();
        } else {
          this.$message.error(data.info);
        }
        this.dataListLoading = false;
      });
    },

    // 点击 报工 按钮
    bgHandle(row) {
      this.data1.title = "任务报工";
      this.data1.path = "OperatorProblem" + Math.floor(Math.random() * 100) + 1;
      this.data1.name = this.data1.path;
      this.data1.url =
        "station/operator/problemManage/components/ProblemManageBG";
      this.$router.createDynamicRoute(
        this.data1,
        { id: row.laId, maCodice: row.maCodice, laStatuss: row.laStatus },
        true
      );
    },

    //点击 报检 按钮
    bJHandle(row) {
      this.data2.title = "任务报检";
      this.data2.path = "OperatorProblem" + Math.floor(Math.random() * 100) + 1;
      this.data2.name = this.data2.path;
      this.data2.url =
        "station/operator/problemManage/components/ProblemManageBJ";
      this.$router.createDynamicRoute(
        this.data2,
        { id: row.laId, qkflag: row.wgflag },
        true
      );
    },

    //准备
    prePare() {
      var msg = "";
      if (typeof this.laid == "undefined" || this.laid == "") {
        msg = "请先点选任务，再点击准备按钮。";
        this.$message.warning(msg);
        return;
      }
      console.log("this.laid:" + this.laid);
      this.data.title = "生产准备";
      this.data.path = "OperatorProblem" + Math.floor(Math.random() * 100) + 1;
      this.data.name = this.data.path;
      this.data.url = "station/operator/problemManage/components/zbTabs";
      this.$router.createDynamicRoute(
        this.data,
        { id: this.laid, smnum: this.olcodice, gxseq: this.laCodseq },
        true
      );
    },

    //暂停
    pauseReport() {
      var msg = "";
      if (typeof this.laid == "undefined" || this.laid == "") {
        msg = "请先点选任务，再点击暂停按钮。";
        this.$message.warning(msg);
        return;
      }
      if (this.lasta < 16 || this.lasta > 44 || this.lasta == 23) {
        msg = "任务状态控制，无需暂停。";
        this.$message.warning(msg);
        return;
      }
      this.$nextTick(() => {
        this.$refs.PauseReport.init(this.laid, this.maco, this.lasta);
      });
    },

    //恢复
    recoveryReport() {
      this.dataListLoading = true;
      var msg = "";
      if (typeof this.laid == "undefined" || this.laid == "") {
        msg = "请先点选任务，再点击恢复按钮。";
        this.$message.warning(msg);
        return;
      }
      if (this.lasta != 23) {
        msg = "任务未暂停，无需执行恢复。";
        this.$message.warning(msg);
        return;
      }
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对任务进行恢复操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("taskOperate/recoveryReport"),
            method: "get",
            params: this.appHttp.adornParams({
              laId: this.laid,
              maco: this.maco,
            }),
          }).then((result) => {
            let data = result.data;
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: "任务恢复成功!",
                type: "success",
                //duration: 1500,
                onClose: () => {},
              });
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.stat);
            }
            this.dataListLoading = false;
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消恢复",
          });
        });
    },

    //工艺查看
    gyInfo() {
      this.dataListLoading = true;
      if (this.laid == "") {
        this.$message.warning("请选择数据！");
        return;
      }
      if (
        this.snodeid == undefined ||
        this.snodeid == null ||
        this.snodeid == ""
      ) {
        this.$message.warning("该生产订单无工艺节点ID,无法查看工艺信息！");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/ProcessView"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laid,
          maco: this.maco,
          laCodseq: this.laCodseq,
          projectno: this.projectno,
          snodeid: this.snodeid,
          arcodice: this.arcodice,
        }),
      }).then((result) => {
        let data = result.data;
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "工艺查看数据写入成功!",
            type: "success",
            onClose: () => {},
          });
          // this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
        this.dataListLoading = false;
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
