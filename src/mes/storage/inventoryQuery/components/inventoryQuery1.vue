<template>
  <article v-if="buttonFlag === '0'">
    <single-page>
      <div slot="header" class="plist">
        <el-form
          :inline="true"
          :model="formDataList"
          label-width="88px"
          class="plist"
        >
          <div style="display: flex">
            <div style="text-align: left; flex: 1; margin-left: 20px">
              <el-form-item label="部门" prop="DEPARTMENT">
                <el-select
                  v-model="formDataList.DEPARTMENT"
                  filterable
                  default-first-option
                  placeholder="请选择部门"
                  clearable
                  size="small"
                  @change="selectDepart"
                >
                  <el-option
                    v-for="item in DEPARTMENTData"
                    :key="item.DEPARTMENT"
                    :label="item.DEPARTMENTN"
                    :value="item.DEPARTMENT"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="物料类别" prop="wllb">
                <el-select
                  v-model="formDataList.wllb"
                  clearable
                  filterable
                  default-first-option
                  placeholder="请选择物料类别"
                  size="small"
                  @change="selectwllb"
                >
                  <el-option label="材料" value="4"></el-option>
                  <el-option label="成品/配套件" value="6"></el-option>
                  <el-option label="刀具工装" value="8"></el-option>
                  <el-option label="设备备件" value="9"></el-option>
                  <el-option label="半成品" value="11"></el-option>
                  <el-option label="废品" value="14"></el-option>
                  <el-option label="售后备件" value="17"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="存放地点" prop="PSNOTE">
                <el-select
                  clearable
                  v-model="formDataList.PSNOTE"
                  filterable
                  default-first-option
                  placeholder="请选择存放地点"
                  size="small"
                >
                  <el-option
                    v-for="item in psNoteData"
                    :key="item.PSNOTEW"
                    :label="item.PSNOTEW"
                    :value="item.PSNOTEW"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="物料名称" prop="MNAME">
                <el-input
                  clearable
                  v-model="formDataList.MNAME"
                  placeholder="请输入物料名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="图号" prop="TH">
                <el-input
                  clearable
                  v-model="formDataList.TH"
                  placeholder="请输入图号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="规格型号" prop="GGXH">
                <el-input
                  clearable
                  v-model="formDataList.GGXH"
                  placeholder="请输入规格型号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="库位编码" prop="PSNAME">
                <el-input
                  clearable
                  v-model="formDataList.PSNAME"
                  placeholder="请输入库位编码"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="条码/二维码" prop="ERPCODE">
                <el-input
                  clearable
                  v-model="formDataList.ERPCODE"
                  placeholder="请输入条码/二维码"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="工号名称" prop="COCODICE">
                <el-input
                  clearable
                  v-model="formDataList.COCODICE"
                  placeholder="请输入工号名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="材料牌号" prop="BJLX">
                <el-input
                  clearable
                  v-model="formDataList.BJLX"
                  placeholder="材料牌号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="物料编码" prop="WLBM">
                <el-input
                  clearable
                  v-model="formDataList.WLBM"
                  placeholder="请输入图号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="物料编码" prop="OLCODICE">
                <el-input
                  clearable
                  v-model="formDataList.OLCODICE"
                  placeholder="请输入批次号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>

              <el-button
                type="primary"
                icon="el-icon-search"
                round
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: 40px;
                "
                @click="onSubmit"
                >查 询
              </el-button>
              <el-button
                round
                plain
                type="primary"
                @click="exportAll()"
                style="margin-left: 25px"
                >导出所有数据
              </el-button>
              <!-- <div style="display:inline-block;float:right">     
          <el-button
            type="primary"
            icon="el-icon-search"
            round
        style="background-color:#409Eff;color:#fff;margin-left:40px"
            @click="onSubmit"
            >查 询
          </el-button>  
          <template v-slot:tools>
              </template>
        </vxe-toolbar></div> -->
            </div>
          </div>
        </el-form>
      </div>

      <div slot="body">
        <vxe-toolbar
          style="padding: 10px 10px 0px 0px"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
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
            type="seq"
            title="序号"
            width="50"
          ></vxe-table-column>
          <vxe-table-column
            title="whid"
            field="whid"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="工号名称"
            field="projectname"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="库房"
            field="whname"
            :show-overflow-tooltip="true"
            sortable
            width="70"
          >
          </vxe-table-column>
          <vxe-table-column
            title="库位"
            field="psname"
            :show-overflow-tooltip="true"
            width="150"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="条码/二维码"
            field="erpcode"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="物料名称"
            field="mname"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            field="partname"
            title="零件名称"
          ></vxe-table-column>
          <vxe-table-column
            title="图号"
            field="virtualGGXH"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="物料编码"
            field="mnum"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="现行编码"
            field="xxbm"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="规格型号"
            field="ggxh"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="材料牌号"
            field="clph"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="序列号"
            field="xlh"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="批次号"
            field="olcodice"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="库存数量"
            field="qty"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="部门"
            field="department"
            :show-overflow-tooltip="true"
            width="70"
          >
          </vxe-table-column>
          <vxe-table-column
            title="最后操作日期"
            field="lasttime"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="90"
            title="操 作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                title="查看"
                icon="el-icon-view"
                @click="addNew(scope.row)"
                >查看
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
      </div>
    </single-page>
  </article>
</template>

<script>
export default {
  name: "inventoryQuery1",
  data() {
    return {
      buttonFlag: "0",
      button: {
        buttonFlag1: "0",
        erpcode: "",
        psname: "",
      },
      DEPARTMENTData: [],
      formDataList: {
        DEPARTMENTN: "",
        wllb: "",
        WHID: "",
        MNAME: "",
        GGXH: "",
        PSNAME: "",
        ERPCODE: "",
        PSNOTE: "",
        COCODICE: "",
        OLCODICE: "",
        TH: "",
        BJLX: "",
        WLBM: "",
      },
      activeName: ["model"],
      dataList: [],
      psNoteData: [],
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
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
    };
  },
  created() {
    this.getDepartData();
    this.getpsNoteData();
  },
  methods: {
    setButtonFlag(arg) {
      // console.log("")
      this.buttonFlag = arg;
      if (arg === "0") {
        this.button = {};
        this.button = { buttonFlag1: "0" };
        this.$emit("update:msg", this.button);
        this.getDataList();
      }
    },

    setButtonFlag2(arg) {
      this.buttonFlag = arg;
      this.button.buttonFlag1 = arg;
      if (arg === "0") {
        this.getDataList();
      }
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

    onSubmit() {
      this.current = 1;
      this.getDataList();
    },

    getDataList() {
      this.dataList = [];
      //this.dataList1 = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/inventoryQuery"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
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
          this.total = 0;
        }
        this.dataListLoading = false;
      });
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
      this.filename = "库存查询" + y + m + d + hh + mm + ss;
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
      this.formDataList.DEPARTMENTN = this.formDataList.DEPARTMENTN.replace(
        /\s*/g,
        ""
      );
      this.formDataList.wllb = this.formDataList.wllb.replace(/\s*/g, "");
      this.formDataList.WHID = this.formDataList.WHID.replace(/\s*/g, "");
      this.formDataList.MNAME = this.formDataList.MNAME.replace(/\s*/g, "");
      this.formDataList.GGXH = this.formDataList.GGXH.replace(/\s*/g, "");
      this.formDataList.PSNAME = this.formDataList.PSNAME.replace(/\s*/g, "");
      this.formDataList.ERPCODE = this.formDataList.ERPCODE.replace(/\s*/g, "");
      this.formDataList.PSNOTE = this.formDataList.PSNOTE.replace(/\s*/g, "");
      this.formDataList.COCODICE = this.formDataList.COCODICE.replace(
        /\s*/g,
        ""
      );
      this.formDataList.OLCODICE = this.formDataList.OLCODICE.replace(
        /\s*/g,
        ""
      );
      this.formDataList.TH = this.formDataList.TH.replace(/\s*/g, "");
      var searchjson = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //获取派工任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/inventoryQuery/getAlltoExcel"),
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

    addNew(row) {
      this.button = {};
      this.button = {
        buttonFlag1: "1",
        erpcode: row.erpcode,
        psname: row.psname,
      };
      this.$emit("update:msg", this.button);
    },

    getDepartData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/inventoryQuery/departData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.DEPARTMENTData = data.map.depart;
          } else {
            this.DEPARTMENTData = [];
          }
        } else {
          this.DEPARTMENTData = [];
        }
      });
    },

    getpsNoteData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/getNoteData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: this.formDataList.wllb,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNoteData = data.map.psNotelist;
            console.log("TTTTTTTTTTTTT:" + JSON.stringify(this.psNoteData));
          } else {
            this.psNoteData = [];
          }
        } else {
          this.psNoteData = [];
        }
      });
    },

    selectDepart(val) {
      this.DEPARTMENTN = val;
    },
    selectwllb(val) {
      this.wllb = val;
      this.formDataList.PSNOTE = "";
      this.getpsNoteData();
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