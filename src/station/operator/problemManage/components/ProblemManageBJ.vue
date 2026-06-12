<template>
  <article>
    <add-djrk ref="addDjrk" @refresh="getInfo"></add-djrk>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getInfo }">
          <template v-slot:tools>
            <el-button round plain type="primary" @click="rjrk()"
              >入 库</el-button
            >
            <el-button
              round
              plain
              type="primary"
              @click="HBsaveInfo()"
              :disabled="hbbcflag"
              >合并保存</el-button
            >
            <el-button
              round
              plain
              type="primary"
              @click="lastCheck()"
              style="margin-right: 12px"
              :disabled="tjzjflag"
              >提交专检</el-button
            >
          </template>
        </vxe-toolbar>
      </div>

      <div slot="body">
        <vxe-table
          slot="body"
          align="center"
          size="small"
          style="width: 100%"
          show-overflow
          :print-config="{}"
          :export-config="{}"
          :checkbox-config="{ trigger: 'row' }"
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
          >
          </vxe-table-column>
          <vxe-table-column title="序号" type="seq" width="50px" fixed="left">
          </vxe-table-column>
          <vxe-table-column
            title="任务状态"
            field="OLS_STATUS"
            :show-overflow-tooltip="true"
          >
            <template slot-scope="scope">
              <el-tag
                v-if="scope.row.OLS_STATUS === '0'"
                type="danger"
                effect="dark"
                >提交首检</el-tag
              >
              <el-tag
                v-if="scope.row.OLS_STATUS === '5'"
                type="danger"
                effect="dark"
                >首检通过</el-tag
              >
              <el-tag
                v-if="scope.row.OLS_STATUS === '10'"
                type="danger"
                effect="dark"
                >首检未通过</el-tag
              >
              <el-tag v-if="scope.row.OLS_STATUS === '15'" effect="dark"
                >自检中</el-tag
              >
              <el-tag v-if="scope.row.OLS_STATUS === '16'" effect="dark"
                >自检结束</el-tag
              >
              <el-tag v-if="scope.row.OLS_STATUS === '20'" effect="dark"
                >专检中</el-tag
              >
              <el-tag v-if="scope.row.OLS_STATUS === '25'" effect="dark"
                >流检中</el-tag
              >
              <el-tag v-if="scope.row.OLS_STATUS === '35'" effect="dark"
                >返工</el-tag
              >
              <el-tag v-if="scope.row.OLS_STATUS === '40'" effect="dark"
                >返修</el-tag
              >
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="工号名称"
            field="PROJECT_NAME"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="零件图号"
            field="ARCODICE"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="零件名称"
            field="ARDESART"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="批 次"
            field="OL_CODICE"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="检验组"
            field="TESTGROUPNAME"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="单件编号"
            field="SINGLE_NO"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="额定工时"
            field="cpRaTime"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="返工次数"
            field="fgTime"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="自检人"
            field="SELFER"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="自检状态"
            field="SELFRESULT"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="所在库位"
            field="PS_NAME"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            title="操 作"
            width="150px"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-tickets"
                label="首 检"
                @click="SJHandle(scope.row)"
                v-if="issj == '1' && sjtjflag == false"
                :disabled="
                  sjwcflag == 1 ||
                  (sjtjflag == true && scope.row.NUMS == 0) ||
                  scope.row.OLS_STATUS == '0'
                "
                >首 检
              </el-button>
              <el-button
                size="mini"
                type="text"
                icon="el-icon-tickets"
                label="自 检"
                @click="ZJHandle1(scope.row)"
                :disabled="
                  (sjwcflag == 0 && issj == '1') ||
                  scope.row.OLS_STATUS == '5' ||
                  scope.row.OLS_STATUS == '10'
                "
                >自 检
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <div style="height: 40px"></div>
      </div>
    </single-page>
  </article>
</template>

<script>
import addDjrk from "./addDjrk";
import Utils from "@/utils.js";

export default {
  components: { addDjrk },
  name: "ProblemManageBJ",
  inject: ["reload", "closeCurrentTab"],
  data() {
    return {
      disabled: true,
      laId: "",
      osId: "",
      laStatus: "",
      olsStatus: "",
      selfResult: "",
      issj: "0",
      nums: 0,
      sjwcflag: 0,
      sjtjflag: false,
      SY_time: 0,
      flag: "",
      tjzjflag: false,
      hbbcflag: false,
      //判断报工和跨月报工
      kygs: "",
      sumCpRaTime: "",
      zjFlag: "",
      qkflag: "",
      //加载于否
      dataListLoading: true,
      //报工界面数据
      dataList: [],
      //勾选行的ID
      paramss: [],
      //动态路由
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
      osIdList: [],
      singleNoList: [],
    };
  },

  created() {
    this.laId = this.$route.query.id;
    this.qkflag = this.$route.query.qkflag;
    this.getInfo();
    var that = this;
    Utils.$on("ProblemManageBJ", function () {
      that.getInfo();
    });
  },

  mounted() {},

  destroyed() {
    Utils.$off("ProblemManageBJ");
  },

  methods: {
    functionB() {
      // this.getInfo();
    },

    getInfo() {
      this.dataListLoading = true;
      this.dataList = [];
      this.sjtjflag = false;
      // this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/reportCheck"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.dataList = data.info.maps;
          this.kygs = data.info.kygs;
          this.sumCpRaTime = data.info.sumCpRaTime;
          this.zjFlag = data.info.zjFlag;
          this.flag = data.info.flag;
          this.SY_time = data.info.SY_time;
          if (this.dataList.length > 2) {
            this.issj = "1";
          }
          //首检完成标识
          for (var i = 0; i < this.dataList.length; i++) {
            if (this.dataList[i].OLS_STATUS == "5") {
              this.sjwcflag = 1;
              break;
            }
          }
          //初始化首检控制标识(提交)
          for (var i = 0; i < this.dataList.length; i++) {
            if (this.dataList[i].OLS_STATUS == "0") {
              this.sjtjflag = true;
              break;
            }
          }
        }
        this.dataListLoading = false;
      });
    },
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      this.singleNoList = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramss.push(val.records[i].ID);
        this.singleNoList.push(val.records[i].SINGLE_NO);
        this.osId = val.records[i].ID;
        this.olsStatus = val.records[i].OLS_STATUS;
        this.selfResult = val.records[i].SELFRESULT;
        this.nums = val.records[i].NUMS;
      }
    },

    //燃机车间首检或自检前先入库
    rjrk() {
      var msg = "";
      if (this.paramss.length < 1) {
        msg = "请至少选择一个单件入库。";
        this.$message.warning(msg);
        return;
      }

      this.$nextTick(() => {
        this.$refs.addDjrk.init(this.laId, this.paramss, this.singleNoList);
      });
    },

    //首检
    SJHandle(row) {
      if (this.qkflag == 1 && row.KTYPE == 0) {
        var msg = "请先入库再进行首检。";
        this.$message.error(msg);
        return;
      }
      this.data.title = "首检检验";
      this.data.path = "ProbleManageSJ" + Math.floor(Math.random() * 100) + 1;
      this.data.name = this.data.path;
      this.data.url =
        "station/operator/problemManage/components/ProbleManageSJHand";
      this.$router.createDynamicRoute(
        this.data,
        { laId: this.laId, os_id: row.ID, olSta: row.OLS_STATUS },
        true
      );
    },

    //自检
    ZJHandle1(row) {
      if (this.qkflag == 1 && row.KTYPE == 0) {
        var msg = "请先入库再进行自检！";
        this.$message.error(msg);
        return;
      }
      if (this.sjwcflag == 0 && this.issj == "1") {
        this.$message.error("首检未通过，不允许自检！");
        return;
      }
      //console.log("row.ID:" + JSON.stringify(row.ID));
      this.data.title = "自检检验";
      this.data.path = "ProbleManageZJ" + Math.floor(Math.random() * 100) + 1;
      this.data.name = this.data.path;
      this.data.url =
        "station/operator/problemManage/components/ProblemManageZJHand1";
      this.$router.createDynamicRoute(
        this.data,
        { laId: this.laId, osId: row.ID, olSta: row.OLS_STATUS },
        true
      );
    },

    //合并保存
    HBsaveInfo() {
      this.hbbcflag = true;

      console.log("this.olsStatus:" + this.olsStatus);
      if (this.paramss.length != 1) {
        this.$message.warning("请选择一行数据!");
        this.hbbcflag = false;
        return;
      }
      if (this.sjwcflag == 0 && this.issj == "1") {
        this.$message.warning("首检未完成，不允许合并保存！");
        this.hbbcflag = false;
        return;
      }
      if (this.nums == 0) {
        this.$message.warning("该单件下未新增检验项，不允许合并保存！");
        this.hbbcflag = false;
        return;
      }
      if (
        typeof this.olsStatus == "undefined" ||
        this.olsStatus == 10 ||
        this.olsStatus == 15
      ) {
        this.$message.warning("自检未完成，不允许合并保存！");
        this.hbbcflag = false;
        return;
      }
      if (this.selfResult == "不合格") {
        this.$message.warning("自检不合格，不允许合并保存。");
        this.hbbcflag = false;
        return;
      }
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/mergeSaveCheck"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          osId: this.osId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.hbbcflag = false;
          this.getInfo();
          this.$message.success("合并保存成功!");
        }
      });
      this.dataListLoading = false;
    },

    removeTabHandle() {
      this.closeCurrentTab();
    },

    //提交专检 除首检外的其他自检完且都合格，一并提交专检
    lastCheck() {
      this.tjzjflag = true;
      for (var i = 0; i < this.dataList.length; i++) {
        if (this.sjwcflag == 0 && this.issj == "1") {
          this.$message.error("首检未通过，不允许提交专检!");
          this.tjzjflag = false;
          return;
        }
        if (
          this.dataList[i].issj == "0" &&
          typeof this.dataList[i].SELFRESULT == "undefined"
        ) {
          this.$message.error(
            "单件：" + this.dataList[i].SINGLE_NO + "未自检，不允许提交专检。"
          );
          this.tjzjflag = false;
          return;
        } else if (this.dataList[i].SELFRESULT == "不合格") {
          this.$message.error(
            "单件：" +
              this.dataList[i].SINGLE_NO +
              "自检不合格，不允许提交专检!"
          );
          this.tjzjflag = false;
          return;
        }
      }

      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/setAuditorSelfCheck"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.tjzjflag = false;
          Utils.$emit("Process");
          this.removeTabHandle();
          this.$message.success(data.info);
        }
      });
    },
  },
};
</script>


