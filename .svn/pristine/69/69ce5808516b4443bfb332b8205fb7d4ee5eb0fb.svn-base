<template>
  <single-page>
    <div slot="header" style="padding-top: 16px" class="plist">
      <el-form :inline="true" :model="formDataList" label-width="88px">
        <div style="display: flex">
          <div style="text-align: left; flex: 1">
            <el-form-item label="物料类别" prop="wllb">
              <el-select
                v-model="formDataList.wllb"
                clearable
                filterable
                default-first-option
                placeholder="选择物料类别"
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
            <el-form-item label="工号名称" prop="COCODICE">
              <el-input
                clearable
                v-model="formDataList.COCODICE"
                placeholder="请输入工号名称"
                @keyup.enter.native="onSubmit"
              >
              </el-input>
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
            <el-form-item label="图号" prop="ARCODICE">
              <el-input
                clearable
                v-model="formDataList.ARCODICE"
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
            <el-form-item label="材料牌号" prop="CLPH">
              <el-input
                clearable
                v-model="formDataList.CLPH"
                placeholder="请输入规格型号"
                @keyup.enter.native="onSubmit"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="条/二维码" prop="ERPCODE">
              <el-input
                clearable
                v-model="formDataList.ERPCODE"
                placeholder="请输入条码/二维码"
                @keyup.enter.native="onSubmit"
              >
              </el-input> </el-form-item
            ><el-form-item label="批次号" prop="OLCODICE">
              <el-input
                clearable
                v-model="formDataList.OLCODICE"
                placeholder="请输入批次号"
                @keyup.enter.native="onSubmit"
              >
              </el-input>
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

            <el-form-item label="库位编码" prop="PSNAME">
              <el-input
                clearable
                v-model="formDataList.PSNAME"
                placeholder="请输入库位编码"
                @keyup.enter.native="onSubmit"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="物料编码" prop="WLBM">
              <el-input
                clearable
                v-model="formDataList.WLBM"
                placeholder="请输入物料编码"
                @keyup.enter.native="onSubmit"
              >
              </el-input>
            </el-form-item>

            <el-button
              type="primary"
              icon="el-icon-search"
              round
              style="background-color: #409eff; color: #fff; margin-left: 40px"
              @click="onSubmit"
              :disabled="ti === '1'"
              >查 询
            </el-button>

            <el-button
              style="margin-bottom: 10px"
              type="primary"
              plain
              round
              @click="savePL()"
              :disabled="ti === '1'"
              >批量保存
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
      <el-form :inline="true" :model="formDataList1" label-width="70px">
        <vxe-table
          align="center"
          size="mini"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          resizable
          row-key
          border
          :loading="dataListLoading"
          :edit-config="{ trigger: 'click', mode: 'row' }"
          :data="dataList"
          :print-config="{}"
        >
          <vxe-table-column type="checkbox" width="40" />
          <vxe-table-column
            title="id"
            field="id"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            type="seq"
            title="序号"
            width="60"
          ></vxe-table-column>
          <vxe-table-column
            title="whid"
            field="whid"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="olcodice"
            field="olcodice"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="arcodice"
            field="arcodice"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="mnum"
            field="mnum"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            field="erpcode"
            title="条码/二维码"
            sortable
            min-width="7%"
          ></vxe-table-column>
          <vxe-table-column
            field="cocodice"
            title="工号名称"
            sortable
            min-width="6%"
          ></vxe-table-column>
          <!-- <vxe-table-column
            field="orderwms"
            title="入库单号"
          ></vxe-table-column> -->
          <vxe-table-column
            field="mname"
            title="物料名称"
            min-width="5%"
          ></vxe-table-column>
          <vxe-table-column
            field="partname"
            title="零件名称"
            min-width="5%"
          ></vxe-table-column>
          <vxe-table-column
            field="mnum"
            title="物料编码"
            sortable
            min-width="6%"
          ></vxe-table-column>
          <vxe-table-column
            field="arcodice"
            title="图号"
            min-width="10%"
          ></vxe-table-column>
          <vxe-table-column
            field="virtualGGXH"
            title="规格型号"
            min-width="6%"
          ></vxe-table-column>
          <vxe-table-column
            field="clph"
            title="材料牌号"
            min-width="5%"
          ></vxe-table-column>
          <vxe-table-column
            field="whname"
            title="库房"
            min-width="5%"
          ></vxe-table-column>
          <vxe-table-column
            field="psname"
            title="库位"
            sortable
            min-width="8%"
          ></vxe-table-column>
          <vxe-table-column
            field="createdate"
            title="最后入库日期"
            sortable
            min-width="7%"
          ></vxe-table-column>
          <vxe-table-column
            field="qty"
            title="库存数量"
            min-width="5%"
          ></vxe-table-column>
          <vxe-table-column
            title="出库数量"
            field="outqty"
            min-width="5%"
            :edit-render="{}"
            :show-overflow-tooltip="true"
          >
            <template #edit="{ row }">
              <vxe-input v-model="row.outqty" type="text"></vxe-input>
            </template>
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
                title="保存"
                icon="el-icon-receiving"
                @click="addPre(scope.row)"
                >保存
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
      </el-form>
      <vxe-pager
        style=""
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

      <div style="padding-top: 16px">
        <el-form :inline="true" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="目的地" prop="TOPOSITION">
                <el-input
                  style="width: 86%"
                  size="small"
                  clearable
                  v-model="formDataList1.TOPOSITION"
                  placeholder="请输入目的地"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="业务类型" prop="OUTSTATUS">
                <el-select
                  v-model="formDataList1.OUTSTATUS"
                  clearable
                  filterable
                  default-first-option
                  placeholder="请选择业务类型"
                  size="small"
                  @change="selectOUTSTATUS"
                  style="width: 160px"
                >
                  <el-option label="发料出库" value="10"></el-option>
                  <el-option label="流转出库" value="8"></el-option>
                  <el-option label="报损出库" value="5"></el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="转运工具" prop="TOOL">
                <el-select
                  style="width: 86%"
                  clearable
                  v-model="formDataList1.TOOL"
                  filterable
                  default-first-option
                  placeholder="请选择转运工具"
                  size="small"
                  @change="selectTOOL"
                >
                  <el-option label="手推车" value="手推车"></el-option>
                  <el-option label="平板车" value="平板车"></el-option>
                  <el-option label="电瓶车" value="电瓶车"></el-option>
                  <el-option label="叉车" value="叉车"></el-option>
                  <el-option label="行车" value="行车"></el-option>
                  <el-option label="值班车" value="值班车"></el-option>
                  <el-option label="人工" value="人工"></el-option>
                  <el-option label="其他" value="其他"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="接收人" required>
                <!-- prop="FSUSER" -->
                <el-input
                  style="width: 120px"
                  clearable
                  v-model="formDataList1.FSUSER"
                  @change="getFSUserData"
                  placeholder="请刷卡"
                >
                </el-input>
                <el-input
                  style="width: 140px"
                  readonly
                  v-model="formDataList1.FSUSERN"
                >
                </el-input>
                <el-input
                  v-if="false"
                  v-model="formDataList1.CODE"
                  style="width: 1px"
                >
                </el-input>
              </el-form-item>
              <br />
              <el-form-item label="备注" prop="BZ">
                <el-input
                  clearable
                  v-model="formDataList1.BZ"
                  placeholder="请输入出库备注"
                >
                </el-input>
              </el-form-item>

              <el-button
                type="primary"
                size="mini"
                @click="preSubmit()"
                style="margin-left: 1.5%"
                :disabled="ti === '1'"
                >提交出库单
              </el-button>
              <el-button
                type="primary"
                class="button2"
                size="mini"
                @click="initAndon()"
                :disabled="this.department || ti === '1'"
                style="margin-left: 1.5%"
                >重置安灯
              </el-button>
            </div>
          </div>
        </el-form>
      </div>

      <br />
      <vxe-table
        style="margin-right: 1%"
        align="center"
        size="mini"
        show-overflow
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        border
        :loading="dataListLoading1"
        :data="dataList1"
      >
        <vxe-table-column type="seq" title="序号" width="60"></vxe-table-column>
        <vxe-table-column
          title="wsid"
          field="wsid"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="mnum"
          field="mnum"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          field="erpcode"
          title="条码/二维码"
        ></vxe-table-column>
        <vxe-table-column
          field="cocodice"
          title="工号名称"
          sortable
        ></vxe-table-column>
        <vxe-table-column field="olcodice" title="批次号"></vxe-table-column>
        <vxe-table-column field="mname" title="物料名称"></vxe-table-column>
        <vxe-table-column field="partname" title="零件名称"></vxe-table-column>
        <vxe-table-column field="mnum" title="物料编码"></vxe-table-column>
        <vxe-table-column
          field="arcodice"
          title="图号"
          min-width="8%"
        ></vxe-table-column>
        <vxe-table-column field="ggxh" title="规格型号"></vxe-table-column>
        <vxe-table-column field="clph" title="材料牌号"></vxe-table-column>
        <vxe-table-column
          field="whname"
          title="库房"
          sortable
        ></vxe-table-column>
        <vxe-table-column
          field="psname"
          title="库位"
          sortable
        ></vxe-table-column>
        <vxe-table-column field="qty" title="出库数量"></vxe-table-column>
        <vxe-table-column
          field="createdate"
          title="业务日期"
          sortable
        ></vxe-table-column>
        <vxe-table-column field="createuser" title="经办人"></vxe-table-column>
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
              @click="deleteHandle(true, scope.row.wsid, scope.row.erpcode)"
              >撤销
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
    </div>
  </single-page>
</template>

<script>
export default {
  name: "materialOut",
  data() {
    return {
      psNoteData: [],
      FSUserData: [],
      psNoteable: false,
      tempID: "",
      formDataList: {
        wllb: "",
        COCODICE: "",
        MNAME: "",
        ARCODICE: "",
        GGXH: "",
        ERPCODE: "",
        PSNOTE: "",
        OLCODICE: "",
        PSNAME: "",
        WLBM: "",
        CLPH: "",
      },
      formDataList1: {
        TOPOSITION: "",
        FSUSER: "",
        FSUSERN: "",
        CODE: "",
        OUTSTATUS: "10",
        TOOL: "",
        BZ: "",
      },
      //勾选传到后台的数据
      paramss: [],
      paramssid: "",
      paramssqty: "",
      paramssrealqty: "",
      ti: "0",
      department: true,
      dataList: [],
      dataList1: [],
      dataListLoading: false,
      dataListLoading1: false,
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
      dataRule: {
        FSUSER: [{ required: true, message: "", trigger: "" }],
        // OUTSTATUS: [
        //   { required: true, message: "业务类型不能为空", trigger: "blur" },
        // ],
        // TOOL: [
        //   { required: true, message: "转运工具不能为空", trigger: "blur" },
        // ],
      },
    };
  },
  created() {
    //console.log("23242454555555555555555555");
    this.getDataList1();
    this.getpsNoteData();
  },
  methods: {
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      this.paramssid = [];
      this.paramssqty = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramssid.push(val.records[i].id);
        this.paramssqty.push(val.records[i].outqty);
      }
      this.paramss = val.records;
    },
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
      this.getDataList1();
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
        this.getDataList1();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    getDataList() {
      this.dataList = [];
      this.dataList1 = [];
      this.dataListLoading = true;
      this.ti = "1";
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      console.log(this.userInfo);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut"),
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
            console.log("12345611111" + JSON.stringify(this.dataList));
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
        this.ti = "0";
      });
    },

    getDataList1() {
      this.dataList1 = [];
      this.dataListLoading1 = true;
      this.ti = "1";
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/preList"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList1 = data.map.preList;
            this.department = data.map.depart;
          } else {
            this.dataList1 = [];
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading1 = false;
        this.ti = "0";
      });
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
      this.getDataList1();
      this.upandontime();
    },

    upandontime() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/upandontime"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
          } else {
          }
        } else {
        }
      });
    },

    preSubmit() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.formDataList1.CODE.length == 0) {
        alert("请将数据填写完整");
        return;
      }
      this.ti = "1";
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/Submitpreinfo"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          tempID: this.tempID,
          TOPOSITION: this.formDataList1.TOPOSITION,
          FSUSER: this.formDataList1.CODE,
          OUTSTATUS: this.formDataList1.OUTSTATUS,
          TOOL: this.formDataList1.TOOL,
          BZ: this.formDataList1.BZ,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.tempID = data.map.tempID;
          this.getDataList1();
          this.getDataList();
          alert(data.map.meg);
        } else {
          this.tempID = data.map.tempID;
          this.getDataList1();
          this.getDataList();
          alert(data.map.meg);
        }
        this.ti = "0";
        this.dataListLoading = false;
        this.dataListLoading1 = false;
      });
      this.upandontime();
      this.formDataList1.FSUSER = "";
      this.formDataList1.FSUSERN = "";
      this.formDataList1.BZ = "";
      this.formDataList1.OUTSTATUS = "10";
    },

    addPre(row) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      console.log("111111111row：" + JSON.stringify(row));
      if (row.qty < row.outqty) {
        alert("出库数量大于库存数量！");
        return;
      }
      if (row.arcodice == null || row.arcodice.length == 0) {
        row.arcodice = "";
      }
      if (row.olcodice == null || row.olcodice.length == 0) {
        row.olcodice = "无";
      }
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      this.ti = "1";
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/addToprelist"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          ARCODICE: row.mnum,
          qty: row.outqty,
          wllb: row.whid,
          psName: row.psname,
          erpCode: row.erpcode,
          COCODICE: row.cocodice,
          PROJECTNUMBER: row.arcodice,
          OLCodice: row.olcodice,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.msg == "保存成功!") {
            this.getDataList1();
            this.getDataList();
          } else {
            this.getDataList();
            this.getDataList1();
            alert(data.msg);
          }
        }
        this.ti = "0";
        // this.dataListLoading = false;
        // this.dataListLoading1 = false;
      });
    },

    savePL() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.paramss.length == 0) {
        alert("请选择要批量保存的记录");
        return;
      }
      this.ti = "1";
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/addToprelistpl"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          idlist: JSON.stringify(this.paramssid),
          outqtylist: JSON.stringify(this.paramssqty),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.msg == "保存成功!") {
            this.getDataList1();
            this.getDataList();
          } else {
            this.getDataList1();
            alert(data.msg);
          }
        }
        this.ti = "0";
        // this.dataListLoading = false;
        // this.dataListLoading1 = false;
      });
      this.paramss = [];
      this.paramssid = [];
      this.paramssqty = [];
    },

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      console.log("44444444444:" + this.formDataList1.FSUSER);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          usercard: this.formDataList1.FSUSER,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.formDataList1.FSUSERN = data.map.fsusern;
            this.formDataList1.CODE = data.map.code;
          } else {
            this.formDataList1.FSUSERN = "";
            this.formDataList1.CODE = "";
          }
        } else {
          this.formDataList1.FSUSERN = "";
          this.formDataList1.CODE = "";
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
            console.log(
              "yyyyyyyyyyyyyyyyyyyy:" + JSON.stringify(this.psNoteData)
            );
          } else {
            this.psNoteData = [];
          }
        } else {
          this.psNoteData = [];
        }
      });
    },

    initAndon() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/initAndon"),
        method: "get",
        params: this.appHttp.adornParams({
          dataList: JSON.stringify(this.dataList),
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          this.formDataList1.CODE = "";
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    selectwllb(val) {
      this.wllb = val;
      this.formDataList.PSNOTE = "";
      this.psNoteData = [];
      this.getpsNoteData();
    },
    selectpsNote(val) {
      this.PSNOTE = val;
      //this.getpsNameData();
    },
    selectOUTSTATUS(val) {
      this.OUTSTATUS = val;
    },
    selectFSUser(val) {
      this.FSUSER = val;
    },
    selectTOOL(val) {
      this.TOOL = val;
    },
    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
      let ids = id;
      let names = name;

      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对条码为&nbsp ${names} &nbsp的物料进行撤销操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/materialOut"),
            method: "delete",
            data: this.appHttp.adornParams(ids),
          }).then((result) => {
            let data = result.data;
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: "操作成功",
                type: "success",
                //duration: 1500,
                onClose: () => {},
              });
              this.getDataList1();
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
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