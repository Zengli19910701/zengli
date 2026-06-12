<template>
  <article >
    <single-page>
      <div slot="header" style="padding-top: 16px;" class="plist">
      
            <el-form
              :inline="true"
              :model="formDataList"
              label-width="88px"
            >
            <div style="display: flex">
                <div style="text-align: left; flex: 1">
              <el-form-item label="工号名称" prop="coDescom">
                <el-input
                  
                  clearable
                  v-model="formDataList.coDescom"
                  placeholder="请输入工号名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
              >&nbsp;&nbsp;&nbsp;
              <el-form-item label="BOM序号" prop="BOMORDER">
                <el-input
                  
                  clearable
                  v-model="formDataList.BOMORDER"
                  placeholder="请输入BOM序号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="批次号" prop="olCodice">
                <el-input
                  
                  clearable
                  v-model="formDataList.olCodice"
                  placeholder="请输入批次号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件图号" prop="arCodice">
                <el-input
                  
                  clearable
                  v-model="formDataList.arCodice"
                  placeholder="请输入零件图号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称" prop="arDesart">
                <el-input
                  
                  clearable
                  v-model="formDataList.arDesart"
                  placeholder="请输入零件名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
              >
              <el-form-item label="工序号" prop="laCodseq">
                <el-input
                  
                  clearable
                  v-model="formDataList.laCodseq"
                  placeholder="请输入工序号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
              >&nbsp; &nbsp;&nbsp;<el-form-item label="报工人" prop="name">
                <el-input
                  
                  clearable
                  v-model="formDataList.name"
                  placeholder="请输入报工人"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="起始时间">
                <el-input
                  style="width:140%;"
                  type="date"
                  clearable
                  v-model="formDataList.fbDateBegin"
                  placeholder="起始时间"
                >
                </el-input>
                </el-form-item>&nbsp; &nbsp;&nbsp;&nbsp;
              <el-form-item label="结束时间" style="margin-left:20px">
                <el-input
                 style="width:140%;"
                  type="date"
                  clearable
                  v-model="formDataList.fbDateEnd"
                  placeholder="结束时间"
                >
                </el-input
              ></el-form-item>
          &nbsp;&nbsp;&nbsp;&nbsp;
              <el-button
                type="primary"
                icon="el-icon-search"
                round
                size="mini"
                @click="onSubmit"
                style="background-color:#409Eff;color:#fff;margin-left:60px"
                >查 询
              </el-button>
              <br>
              <el-button
              
                round
                plain
                type="primary"
                @click="exportAll()"
               style="margin-left: 25px"
                >导出所有数据
              </el-button>

                </div>
                
            </div>
            <br>
            </el-form>
      </div>

      <div slot="body">
       <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
        </vxe-toolbar>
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
        ref="pgTable"
        :loading="dataListLoading"
        :data="dataList"
      >
        <vxe-table-column
          title="序号"
          type="seq"
          width="60px"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="任务状态"
          field="laStatus"
          align="center"
          min-width="8%"
          sortable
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
          field="coDescom"
          min-width="9%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          min-width="15%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="arDesart"
          min-width="10%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          min-width="6%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序名称"
          field="fname"
          min-width="8%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
         <vxe-table-column
          title="设备名称"
          field="maDesmac"
          min-width="11%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="工作中心"
          field="wcname"
          sortable
          min-width="8%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="批次号"
          field="olCodice"
          min-width="6%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="派工单号"
          field="laId"
          min-width="5%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="BOM序号"
          field="bomorder"
          min-width="6%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        
        <vxe-table-column
          title="计划数量"
          field="laQntprv"
          min-width="4%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单件定额工时"
          field="cpRaTime"
          min-width="5%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="汇报人"
          field="name"
          min-width="4%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="汇报工时"
          field="fbTime"
          min-width="4%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否跨月"
          field="mesky"
          min-width="3%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        
      
        <vxe-table-column
          title="领取时间"
          field="receivedate"
          min-width="6%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="实际开始时间"
          field="FactStart"
          min-width="6%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="实际结束时间"
          field="FactEnd"
          min-width="6%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="报工时间"
          field="fbDate"
          min-width="6%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="强制完工人"
          field="qzwg"
          min-width="4%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
       
        <vxe-table-column
          title="部门名称"
          field="reDesrep"
          min-width="6%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否MES上线"
          field="ismes"
          min-width="4%"
          :show-overflow-tooltip="true"
          sortable
        >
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
      </div>
    </single-page>
    
    <!-- <div>
      <h3 style="margin-left: 77%">工时汇总（h）：{{ hour }}</h3>
    </div> -->
  </article>
</template>

<script>
//import input from "../../../platform/vendor/elementui/input/src/input.vue";
export default {
  name: "hourQueryForJD",
  data() {
    return {
      hour: "",
      formDataList: {
        coDescom: "",
        BOMORDER: "",
        olCodice: "",
        arCodice: "",
        arDesart: "",
        laCodseq: "",
        name: "",
        fbDateBegin: "",
        fbDateEnd: "",
      },
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  created() {
    //this.getDataList();
  },
  mounted() {
    // var that = this;
    // Utils.$on("demo", function () {
    //   that.functionB();
    // });
  },
  methods: {
    // functionB() {
    //   //console.log("12")
    //   this.getDataList();
    // },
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

    onSubmit() {
      this.current = 1;
      this.getDataList();
    },

    //获取文件名称
    getFilename() {
      var dt = new Date();
      var y = dt.getFullYear();
      var m = dt.getMonth() + 1;
      var d = dt.getDate();
      var hh = dt.getHours();
      var mm = dt.getMinutes();
      var ss = dt.getSeconds();
      if (m < 10) m = "0" + m;
      if (d < 10) d = "0" + d;
      this.filename = "工时查询" + y + m + d + hh + mm + ss;
    },

    //导出所有数据
    exportAll() {
      if (this.total > 8000) {
        var msg = "导出数据量超过8000，请联系管理员处理!";
        this.$message.warning(msg);
        return;
      }

      this.getFilename();
      this.dataListLoading = true;
      this.btnabled = true;
      this.formDataList.coDescom = this.formDataList.coDescom.replace(
        /\s*/g,
        ""
      );
      this.formDataList.BOMORDER = this.formDataList.BOMORDER.replace(
        /\s*/g,
        ""
      );
      this.formDataList.olCodice = this.formDataList.olCodice.replace(
        /\s*/g,
        ""
      );
      this.formDataList.arCodice = this.formDataList.arCodice.replace(
        /\s*/g,
        ""
      );
      this.formDataList.arDesart = this.formDataList.arDesart.replace(
        /\s*/g,
        ""
      );
      this.formDataList.laCodseq = this.formDataList.laCodseq.replace(
        /\s*/g,
        ""
      );
      this.formDataList.name = this.formDataList.name.replace(/\s*/g, "");
      this.formDataList.fbDateBegin = this.formDataList.fbDateBegin.replace(
        /\s*/g,
        ""
      );
      this.formDataList.fbDateEnd = this.formDataList.fbDateEnd.replace(
        /\s*/g,
        ""
      );
      var searchjson = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //获取派工任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/hourQuery/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          search: searchjson,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined && data.page.length > 0) {
            // this.dataList = data.page.records;
            // this.total = data.page.total;
            //导出到Excel
            const list = data.page;
            this.$refs.pgTable.exportData({
              //默认勾选源
              filename: this.filename,
              //是否显示头部
              isHeader: true,
              //是否显示尾部
              isFooter: true,
              //原数据是否显示，有则不渲染表格，无则渲染表格
              original: false,
              type: "xml",
              data: list,
              isMerge: true,
              message: true,
            });
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.btnabled = false;
        this.dataListLoading = false;
      });
    },

    getDataList() {
      // this.formDataList.user = this.userInfo.user.userName;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/hourQuery/jdhourQuery"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          searchModel1: json,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            console.log("this.dataList:" + JSON.stringify(this.dataList));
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
  },
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

/* .el-button--mini,
.el-button--mini.is-round {
  padding: 7px 1px;
} */
/* .button {
  color: #2d6be9;
  background-color: #eaf0fc;
  border-color: #eaf0fc;
  width: 80px;
}
.button3 {
  color: #2d6be9;
  background-color: #eaf0fc;
  border-color: #eaf0fc;
  width: 100px;
} */
/* .bac {
  background-color: white;
  margin-top: 1%;
  width: 100%;
} */
.textinput {
  width: 170px;
}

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