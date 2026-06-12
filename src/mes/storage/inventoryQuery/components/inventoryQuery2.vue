<template>
  <article v-if="buttonFlag === '1'">
    <single-page>
      <div slot="header"></div>
      <div slot="header" class="plist">
        <el-form :inline="true" :model="formDataList" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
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
              <el-form-item label="物料名称" prop="MNAME">
                <el-input
                  clearable
                  v-model="formDataList.MNAME"
                  placeholder="请输入物料名称"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="条码/二维码" prop="ERPCODE">
                <el-input
                  clearable
                  v-model="formDataList.ERPCODE"
                  placeholder="请输入条码/二维码"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="经办人" prop="CREATEUSER">
                <el-input
                  clearable
                  v-model="formDataList.CREATEUSER"
                  placeholder="请输入经办人工号"
                >
                </el-input>
              </el-form-item>

              <!-- <el-form-item label="库房" prop="WHID">
            <el-select
              v-model="formDataList.WHID"
              clearable
              filterable
              default-first-option
              placeholder="请选择物料类别"
              size="small"
              @change="selectWHID"
              
            >
              <el-option label="材料库" value="4"></el-option>
              <el-option label="成品/配套库" value="6"></el-option>
              <el-option label="成品库" value="7"></el-option>
              <el-option label="刀具工装库" value="8"></el-option>
              <el-option label="设备备件库" value="9"></el-option>
              <el-option label="半成品库" value="11"></el-option>
              <el-option label="废品库" value="14"></el-option>
              <el-option label="售后备件库" value="17"></el-option>
            </el-select>
          </el-form-item> -->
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
              <el-form-item label="库位编码" prop="PSNAME">
                <el-input
                  clearable
                  v-model="formDataList.PSNAME"
                  placeholder="请输入库位编码"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="规格型号" prop="GGXH">
                <el-input
                  clearable
                  v-model="formDataList.GGXH"
                  placeholder="请输入规格型号"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="接收人" prop="FSUSER">
                <el-select
                  clearable
                  v-model="formDataList.FSUSER"
                  filterable
                  default-first-option
                  placeholder="请选择接收人"
                  size="small"
                  @change="selectFSUser"
                >
                  <el-option
                    v-for="item in FSUserData"
                    :key="item.FSUSER"
                    :label="item.FSUSERN"
                    :value="item.FSUSER"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="工号名称" prop="COCODICE">
                <el-input
                  clearable
                  v-model="formDataList.COCODICE"
                  placeholder="请输入工号名称"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="业务类型" prop="OUTSTATUS">
                <el-select
                  v-model="formDataList.OUTSTATUS"
                  clearable
                  filterable
                  default-first-option
                  placeholder="请选择业务类型"
                  size="small"
                >
                  <el-option label="常规" value="0"></el-option>
                  <el-option label="借用" value="2"></el-option>
                  <el-option label="领用" value="3"></el-option>
                  <el-option label="归还" value="4"></el-option>
                  <el-option label="报损" value="5"></el-option>
                  <el-option label="修磨" value="6"></el-option>
                  <el-option label="领料" value="7"></el-option>
                  <el-option label="流转" value="8"></el-option>
                  <el-option label="完工" value="9"></el-option>
                  <el-option label="发料" value="10"></el-option>
                  <el-option label="盘点" value="11"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="起始时间" prop="STARTTIME">
                <el-input
                  style="width: 162px"
                  type="date"
                  clearable
                  v-model="formDataList.STARTTIME"
                  placeholder="起始时间"
                >
                </el-input
              ></el-form-item>
              <el-form-item label="结束时间" prop="ENDTIME">
                <el-input
                  style="width: 162px"
                  type="date"
                  clearable
                  v-model="formDataList.ENDTIME"
                  placeholder="结束时间"
                >
                </el-input
              ></el-form-item>
              &nbsp;&nbsp; &nbsp;&nbsp;
              <el-button
                type="primary"
                icon="el-icon-search"
                round
                @click="onSubmit"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: 10px;
                  margin-bottom: 10px;
                "
                >查 询
              </el-button>
              <!-- <div style="display:inline-block;float:right">     
      <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          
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
          :loading="dataListLoading"
          :data="dataList"
        >
          <vxe-table-column
            type="seq"
            title="序号"
            width="60"
          ></vxe-table-column>
          <vxe-table-column
            title="wsid"
            field="wsid"
            min-width="4%"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="whid"
            field="whid"
            min-width="4%"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="cocodice"
            field="cocodice"
            min-width="4%"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="arcodice"
            field="arcodice"
            min-width="4%"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="部门"
            field="department"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="工号"
            field="projectname"
            min-width="6%"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="库房"
            field="whname"
            min-width="6%"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="条码/二维码"
            field="erpcode"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="现行编码"
            field="xxbm"
            min-width="5%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="业务日期"
            field="createdate"
            min-width="7%"
            :show-overflow-tooltip="true"
            sortable
          ></vxe-table-column>
          <vxe-table-column
            title="业务类型"
            field="outstatus"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="出入库类型"
            field="crk"
            align="center"
            sortable
            min-width="4%"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.crk === '入库'" type="warning"
                >入库</el-tag
              >
              <el-tag v-if="scope.row.crk === '出库'" type="success"
                >出库</el-tag
              >
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="数量"
            field="qty"
            min-width="4%"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="库位"
            field="psname"
            min-width="8%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="物料名称"
            field="mname"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="规格型号"
            field="ggxh"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="序列号"
            field="xlh"
            min-width="5%"
            :show-overflow-tooltip="true"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="材料牌号"
            field="clph"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="备件设备"
            field="bjsbbm"
            min-width="5%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="备件来源"
            field="bjly"
            min-width="5%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            field="partname"
            title="零件名称"
            min-width="6%"
          ></vxe-table-column>
          <vxe-table-column
            title="图号"
            field="virtualGGXH"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="批次号"
            field="olcodice"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="接收人"
            field="fsuser"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="托盘号"
            field="tp"
            min-width="4%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="备注"
            field="note"
            min-width="5%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="经办人"
            field="createuser"
            min-width="6%"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="业务单号"
            field="orderwms"
            min-width="6%"
            :show-overflow-tooltip="true"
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
                title="撤销"
                icon="el-icon-refresh-left"
                @click="addOrUpdateHandle(scope.row)"
                >撤销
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
  name: "inventoryQuery2",
  data() {
    return {
      buttonFlag: "",
      button: {
        buttonFlag1: "",
        erpcode: "",
        psname: "",
      },
      DEPARTMENTData: [],
      psNoteData: [],
      FSUserData: [],
      formDataList: {
        DEPARTMENT: "",
        wllb: "",
        MNAME: "",
        ERPCODE: "",
        CREATEUSER: "",
        PSNOTE: "",
        PSNAME: "",
        GGXH: "",
        FSUSER: "",
        COCODICE: "",
        OUTSTATUS: "",
        STARTTIME: "",
        ENDTIME: "",
      },
      activeName: ["model"],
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
    this.getDepartData();
    this.getFSUserData();
    this.getpsNoteData();
  },
  methods: {
    setButtonFlag(arg1, arg2, arg3) {
      this.buttonFlag = arg1;
      this.button.buttonFlag1 = arg1;
      this.formDataList.ERPCODE = arg2;
      this.formDataList.PSNAME = arg3;
      if (arg1 === "1" && this.formDataList.ERPCODE != "") {
        // this.formDataList.ERPCODE = a;
        // this.formDataList.PSNAME = b;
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

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/inventoryQuery/detailList"),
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
            console.log(JSON.stringify(this.dataList));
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
          } else {
            this.psNoteData = [];
          }
        } else {
          this.psNoteData = [];
        }
      });
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
    },

    addOrUpdateHandle(row) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        撤消后数据不可恢复，且会对库存造成影响，
                        您确定要进行撤销操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/inventoryQuery/rescindData"),
          method: "get",
          params: this.appHttp.adornParams({
            userId: this.userInfo.user.userName,
            wsId: row.wsid,
            qty: row.qty,
            wllb: row.whid,
            department: row.department,
            psName: row.psname,
            COCODICE: row.cocodice,
            erpCode: row.erpcode,
            ARCODICE: row.arcodice,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            alert(data.msg);
          }
        });
      });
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

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/inventoryQuery/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.FSUserData = data.map.FSUsernlist;
            console.log("44444444444:" + JSON.stringify(this.FSUserData));
          } else {
            this.FSUserData = [];
          }
        } else {
          this.FSUserData = [];
        }
      });
    },

    selectDepart(val) {
      this.DEPARTMENTN = val;
    },
    selectwllb(val) {
      this.wllb = val;
      this.getpsNoteData();
    },
    selectpsNote(val) {
      this.PSNOTE = val;
    },
    selectFSUser(val) {
      this.FSUSER = val;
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