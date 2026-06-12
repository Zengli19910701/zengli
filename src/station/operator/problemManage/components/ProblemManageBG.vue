<template>
  <article>
    <add-report-gs ref="addReportGS" @refreshDataList="getInfo"></add-report-gs>
    <add-report-ky-gs
      ref="addReportKYGS"
      @refreshDataList="getInfo"
    ></add-report-ky-gs>
    <add-done-in ref="addDoneIn" @refresh="getInfo"></add-done-in>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getInfo }">
          <template v-slot:tools>
            <el-button
              round
              plain
              type="primary"
              @click="inHandle"
              style="margin-right: 12px"
              v-if="false"
              >完工入库</el-button
            >
            <el-button
              round
              plain
              type="primary"
              @click="reportGS"
              :disabled="!(zjs === 'iszj')"
              style="margin-right: 12px"
              >工时汇报</el-button
            >
            <el-button
              round
              plain
              type="primary"
              @click="reportYGS"
              :disabled="!(zjs === 'isky')"
              style="margin-right: 20px"
              >跨月报工</el-button
            >
          </template>
        </vxe-toolbar>
      </div>
      <div slot="body">
        <div style="height: 30px"><h2 align="center">报工信息</h2></div>
        <vxe-table
          slot="body"
          align="center"
          size="small"
          style="width: 100%"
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
            title="序号"
            type="seq"
            width="50px"
            fixed="left"
          ></vxe-table-column>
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
            min-width="9%"
          >
          </vxe-table-column>
          <vxe-table-column
            title="入库数量"
            field="INQTY"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="返工次数"
            field="fgTime"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
        </vxe-table>
        <div style="height: 40px"></div>
      </div>
      <div slot="body">
        <vxe-toolbar custom print export :refresh="{ query: this.getInfo }">
          <template v-slot:tools>
            <el-button
              round
              plain
              type="primary"
              @click="reportCX"
              style="margin-right: 10px"
              >撤销报工</el-button
            >
          </template>
        </vxe-toolbar>
        <div style="height: 30px"><h2 align="center">已汇报任务信息</h2></div>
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
        :data="dataList1"
        @checkbox-change="selectionChangeHandle1"
        @checkbox-all="selectionChangeHandle1"
      >
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="序号"
          type="seq"
          width="100px"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="所报单件号"
          field="singleno"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报工人"
          field="fbMan"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报工工时"
          field="fbTime"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报工时间"
          field="fbDate"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否跨月报工"
          field="isky"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.isky === 1">是</el-tag>
            <el-tag v-if="scope.row.isky === 0" effect="dark">否</el-tag>
          </template>
        </vxe-table-column>
      </vxe-table>
    </single-page>
  </article>
</template>


<script>
import addReportGs from "./addReportGs";
import addReportKyGs from "./addReportKyGs";
import addDoneIn from "./addDoneIn";

export default {
  name: "ProblemManageBG",
  inject: ["reload"],
  data() {
    return {
      laStatuss: "",
      zjs: "",
      rjrk: "",
      SY_time: 0,
      //拼接字符串
      BJSingle_No: "",
      //判断报工和跨月报工
      KY_Rtime: "",
      La_Time: "",
      count19: "",
      maCodice: "",
      laId: "",
      ERP_Code: "",
      //入库人下拉
      options: [],
      //库位下拉框数据
      options1: [],
      //表单form1
      form: {
        kw: "",
        xl: "",
      },
      //表单form1
      form1: {
        bgr: "",
        sl: "",
        gs: "",
      },
      //勾选的所有Single_No集合
      dataListSelectionsSingle_No: [],
      //勾选的所有os_id
      dataListSelectionsos_id: [],
      //加载于否
      dataListLoading: true,
      //弹框于否
      dialogTableVisable: false,
      visible: false,
      //报工界面数据
      dataList: [],
      //报工工时界面
      dataList1: [],
      //检验量具插入
      dataList2: [],
      //勾选传到后台的数据
      paramss: [],
      //申请报工列表
      bglist: [],
      bglenlist: 0,
      //动态路由
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
    };
  },
  components: { addReportGs, addReportKyGs, addDoneIn },
  mounted() {
    //接收父页面传递的参数
    this.laId = this.$route.query.id;
    this.maCodice = this.$route.query.maCodice;
    this.laStatuss = this.$route.query.laStatus;
    //调用方法获取数据
    this.getInfo();
  },

  methods: {
    //获取报工信息
    getInfo() {
      // this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/reportProcess"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          maCodice: this.maCodice,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data.info));
          this.dataList = data.info.maps;
          this.dataList1 = data.info.map1;
          this.options = data.info.men;
          this.KY_Rtime = data.info.kygs;
          this.La_Time = data.info.sumCpRaTime;
          this.count19 = 1;
          this.options1 = data.info.pSnameSel;
          this.SY_time = data.info.SY_time;
          this.zjs = data.info.zjs;
          this.rjrk = data.info.rjrk;
        }
        this.dataListLoading = false;
      });
    },

    // 撤销报工表格checkBox多选
    selectionChangeHandle1(val) {
      this.paramss = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramss.push(val.records[i].id);
      }
    },

    //报工信息 表格 checkBox勾选
    selectionChangeHandle(val) {
      this.form1.gs = 0;
      this.form1.sl = val.records.length;
      this.dataListSelectionsos_id = [];
      this.dataListSelectionsSingle_No = [];
      this.bglenlist = 0;
      this.bglenlist = val.records.length;
      (this.BJSingle_No = ""), (this.dataListSelectionsSingle_No = []);
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsSingle_No.push(val.records[i].SINGLE_NO);
        this.dataListSelectionsos_id.push(val.records[i].ID);
        this.BJSingle_No += val.records[i].SINGLE_NO + ";";
        this.form1.gs += val.records[i].cpRaTime - 0;
      }
      this.BJSingle_No = this.BJSingle_No.substring(
        0,
        this.BJSingle_No.length - 1
      );
    },

    //入库
    inHandle() {
      var sl = this.form1.sl;
      if (sl == 0 || typeof sl == "undefined") {
        var msg = "请选择任意一件入库。";
        this.$message.error(msg);
        return;
      }

      //已入库的不允许再入库,只有自检合格的才可以入库
      this.bglist = [];
      var arr = "" + this.dataListSelectionsos_id;
      arr = arr.split(",");
      console.log("arr:" + arr);
      for (var i in arr) {
        for (var j = 0; j < this.dataList.length; j++) {
          if (
            this.dataList[j].ID === arr[i] &&
            this.dataList[j].SELFRESULT === "合格" &&
            this.dataList[j].INQTY === 0
          ) {
            this.bglist.push(arr[i]);
          }
        }
      }

      if (this.bglist.length == 0) {
        var msg = "请选择未入库且自检合格的任务。";
        this.$message.error(msg);
        return;
      }
      this.$nextTick(() => {
        this.$refs.addDoneIn.init(this.laId, this.bglist, this.BJSingle_No);
      });
    },

    //报工
    reportGS() {
      var sl = this.form1.sl;
      if (sl == 0 || typeof sl == "undefined") {
        var msg = "请选择任意一件进行报工。";
        this.$message.error(msg);
        return;
      }
      //只有自检合格的才可以报工时
      this.bglist = [];
      var arr = "" + this.dataListSelectionsos_id;
      arr = arr.split(",");
      for (var i in arr) {
        for (var j = 0; j < this.dataList.length; j++) {
          if (
            this.dataList[j].ID === arr[i] &&
            this.dataList[j].SELFRESULT === "合格"
          ) {
            this.bglist.push(arr[i]);
          }
        }
      }
      console.log("858585858585:" + this.bglist);
      if (this.bglist.length == 0) {
        var msg = "未自检合格的任务，无法报工。";
        this.$message.error(msg);
        return;
      }
      this.$nextTick(() => {
        this.$refs.addReportGS.init(
          this.laId,
          this.maCodice,
          this.bglenlist,
          this.bglist,
          this.BJSingle_No,
          this.SY_time
        );
      });
    },

    //跨月工时汇报
    reportYGS() {
      var sl = this.form1.sl;
      if (sl == 0 || typeof sl == "undefined") {
        var msg = "请选择任意一件进行报工。";
        this.$message.error(msg);
        return;
      }
      //只有自检合格的才可以报工时
      this.bglist = [];
      var arr = "" + this.dataListSelectionsos_id;
      arr = arr.split(",");
      for (var i in arr) {
        for (var j = 0; j < this.dataList.length; j++) {
          if (
            this.dataList[j].ID === arr[i] &&
            this.dataList[j].SELFRESULT === "合格"
          ) {
            this.bglist.push(arr[i]);
          }
        }
      }

      // if (this.bglist.length == 0) {
      //   var msg = "未自检合格的任务，无法报工。";
      //   this.$message.error(msg);
      //   return;
      // }
      this.$nextTick(() => {
        this.$refs.addReportKYGS.init(
          this.laId,
          this.maCodice,
          this.bglenlist,
          this.bglist,
          this.BJSingle_No,
          this.SY_time
        );
      });
    },

    //撤销汇报
    reportCX() {
      var sl = this.paramss;
      if (sl == 0 || typeof sl == "undefined") {
        var msg = "请选择任意一行报工信息进行撤销。";
        this.$message.error(msg);
        return;
      }

      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/cancelProcessRep"),
        method: "get",
        params: this.appHttp.adornParams({
          wpids: JSON.stringify(this.paramss),
          laId: this.laId,
        }),
      }).then(({ data }) => {
        //console.log("data:" + JSON.stringify(data));
        this.getInfo();
        this.messageBox && this.messageBox.close();
        this.messageBox = this.$message({
          message: data.msg,
          type: "success",
          duration: 1500,
        });
      });
    },

    RKHandle() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/RKHandle"),
        method: "get",
        params: this.appHttp.adornParams({
          single_No: JSON.stringify(this.dataListSelectionsSingle_No),
          ps_name: this.form.xl,
          laId: this.laId,
          userName: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          alert(data.info + "条数据入库成功!!!"),
            this.getInfo(),
            (this.dataListLoading = false);
        } else if (data && data.code === 40000) {
          alert(data.info);
        }
      });
    },

    BGHandle() {
      if (this.form1.bgr === "") {
        alert("请添加报工人!");
        return;
      }
      if (this.form1.sl == 0) {
        alert("报工数量需大于0,请选择报工单件!");
        return;
      }
      if (this.form1.gs === "") {
        alert("请输入工时!");
        return;
      }
      if (this.form1.gs > this.SY_time) {
        alert("工时超出!");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/BGHandle"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          sl: this.form.sl,
          gs: this.form1.gs,
          bgMen: this.form1.bgr,
          strBJSingle_No: this.BJSingle_No,
          osId: this.BJBJos_id,
          userName: this.userInfo.user.userName,
          osId: JSON.stringify(this.dataListSelectionsos_id),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          alert(data.info);
          this.getInfo();
          this.form1.gs = "";
          this.form1.sl = "0";
        }
      });
    },

    KYBGHandle() {
      if (!confirm("确定要跨月报工吗?")) {
        return;
      }
      if (this.form1.sl == 0) {
        alert("报工数量需大于0,请选择报工单件!");
        return;
      }
      if (this.form1.gs === "") {
        alert("请输入工时!");
        return;
      }
      if (this.form1.gs > this.dataList[0].sy_time) {
        alert("工时超出!");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/KYBGHandle"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          osId: JSON.stringify(this.dataListSelectionsos_id),
          sl: this.form1.sl,
          gs: this.form1.gs,
          bgMen: this.form1.bgr,
          strBJSingle_No: this.BJSingle_No,
          userName: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getInfo();
          this.form1.gs = "";
          this.form1.sl = "0";
          alert(data.info);
        }
      });
    },
  },
};
</script>

