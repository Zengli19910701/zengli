<template>
  <article>
    <selectERPCODE
      ref="selectERPCODE"
      @setDeviceResult="setDeviceResult(arguments)"
    />
    <selectMNAME
      ref="selectMNAME"
      @setPersonResult="setPersonResult(arguments)"
    />
    <selectCODE ref="selectCODE" @setCodeResult="setCodeResult(arguments)" />
    <single-page>
      <div slot="header" class="bac">
        <vxe-toolbar
          style="
            height: 35px;
            margin-right: 1%;
            padding-top: 2%;
            margin-bottom: 10px;
          "
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
        </vxe-toolbar>
        <el-row>
          <el-col :span="5" style="margin-left: 3%; padding-bottom: 20px">
            <p style="font-size: 18px; font-weight: 550">刀工具领用和回收</p>
            <br />
            <el-form :inline="false" :model="formDataList" label-width="87px">
              <el-form-item label="物料条码" prop="ERPCODE">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.ERPCODE"
                  style=""
                  placeholder="请选择物料条码"
                  disabled
                ></el-input>
                <el-button
                  icon="el-icon-s-order"
                  @click="selectERPCODE"
                  size="small"
                />
              </el-form-item>
              <el-form-item label="物料名称" prop="MNAME">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList.MNAME"
                >
                </el-input>
              </el-form-item>
              <!-- <el-form-item label="物料名称" prop="MNAME">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.MNAME"
                  style="width: 77%"
                  placeholder="请选择物料名称"
                  disabled
                ></el-input>
                <el-button
                  icon="el-icon-s-order"
                  @click="selectMNAME"
                  size="small"
                />
              </el-form-item> -->
              <el-form-item label="规格型号" prop="GGXH">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList.GGXH"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="库位编码" prop="PSNAME">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList.PSNAME"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="库存数量" prop="QTY">
                <el-input class="textinput" disabled v-model="formDataList.QTY">
                </el-input>
              </el-form-item>
              <el-form-item label="领用人" prop="FSUSER">
                <el-select
                  v-model="formDataList.FSUSER"
                  clearable
                  filterable
                  default-first-option
                  placeholder="请选择领用人"
                  size="small"
                  @change="selectFSUser"
                  style=""
                  :filter-method="filterCheck"
                  collapse-tags
                >
                  <el-option
                    v-for="item in FSUserData30"
                    :key="item.FSUSER"
                    :label="item.FSUSERN"
                    :value="item.FSUSER"
                  >
                  </el-option>
                  <el-option
                    v-if="FSUserData30.length === 30 && FSUserData.length > 30"
                    value="tip"
                    disabled
                  >
                    <span class="gray">只显示前30条数据,更多请输入查询</span>
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="领用数量" prop="lyqty">
                <el-input-number
                  v-model="formDataList.lyqty"
                  :min="0"
                  size="mini"
                ></el-input-number>
                <!-- <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.lyqty"
                  style=""
                  placeholder="请输入领用数量"
                >
                </el-input> -->
              </el-form-item>
              <el-form-item label="回收数量" prop="hsqty">
                <el-input-number
                  v-model="formDataList.hsqty"
                  :min="0"
                  size="mini"
                ></el-input-number>
                <!-- <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.hsqty"
                  style=""
                  placeholder="请输入回收数量"
                >
                </el-input> -->
              </el-form-item>
              &nbsp; &nbsp;&nbsp; &nbsp;&nbsp;
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
              &nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;
              <el-button
                type="primary"
                class="button2"
                size="mini"
                :disabled="ti === '1'"
                @click="onSubmitlyhs()"
                >提交
              </el-button>
            </el-form>
          </el-col>
          <el-col :span="5" style="margin-left: 145px">
            <p style="font-size: 18px; font-weight: 550">刀工具借用出库</p>
            <br />
            <el-form :inline="false" :model="formDataList1" label-width="87px">
              <el-form-item label="物料条码" prop="ERPCODE">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList1.ERPCODE"
                  placeholder="请选择物料条码"
                  disabled
                ></el-input>
                <el-button
                  icon="el-icon-s-order"
                  @click="selectMNAME"
                  size="small"
                />
              </el-form-item>
              <el-form-item label="物料名称" prop="MNAME">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList1.MNAME"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="规格型号" prop="GGXH">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList1.GGXH"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="库位编码" prop="PSNAME">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList1.PSNAME"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="库存数量" prop="QTY">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList1.QTY"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="借用人" prop="FSUSER">
                <el-select
                  v-model="formDataList1.FSUSER"
                  clearable
                  filterable
                  default-first-option
                  placeholder="请选择借用人"
                  size="small"
                  @change="selectFSUser"
                  style=""
                  :filter-method="filterCheck"
                  collapse-tags
                >
                  <el-option
                    v-for="item in FSUserData30"
                    :key="item.FSUSER"
                    :label="item.FSUSERN"
                    :value="item.FSUSER"
                  >
                  </el-option>
                  <el-option
                    v-if="FSUserData30.length === 30 && FSUserData.length > 30"
                    value="tip"
                    disabled
                  >
                    <span class="gray">只显示前30条数据,更多请输入查询</span>
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="借用数量">
                <el-input-number
                  v-model="formDataList1.jyqty"
                  :min="0"
                  size="mini"
                ></el-input-number>
                <!-- <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList1.jyqty"
                  style=""
                  placeholder="请输入借用数量"
                >
                </el-input> -->
              </el-form-item>
              <el-form-item label="备注" prop="BZ">
                <el-input
                  class="textinput"
                  v-model="formDataList1.BZ"
                  placeholder="请输入备注"
                >
                </el-input>
              </el-form-item>

              &nbsp; &nbsp;&nbsp; &nbsp;&nbsp;
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
              &nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;
              <el-button
                type="primary"
                class="button2"
                size="mini"
                @click="onSubmitjy()"
                :disabled="ti === '1'"
                >提交
              </el-button>
            </el-form>
          </el-col>
          <el-col :span="5" style="margin-left: 190px">
            <p style="font-size: 18px; font-weight: 550">刀工具归还入库</p>
            <br />
            <el-form :inline="false" :model="formDataList2" label-width="87px">
              <el-form-item label="归还人" prop="FSUSER">
                <el-select
                  v-model="formDataList2.FSUSER"
                  clearable
                  filterable
                  default-first-option
                  placeholder="请选择归还人"
                  size="small"
                  @change="selectFSUser"
                  style=""
                  :filter-method="filterCheck"
                  collapse-tags
                >
                  <el-option
                    v-for="item in FSUserData30"
                    :key="item.FSUSER"
                    :label="item.FSUSERN"
                    :value="item.FSUSER"
                  >
                  </el-option>
                  <el-option
                    v-if="FSUserData30.length === 30 && FSUserData.length > 30"
                    value="tip"
                    disabled
                  >
                    <span class="gray">只显示前30条数据,更多请输入查询</span>
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="物料条码" prop="ERPCODE">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList2.ERPCODE"
                  placeholder="请选择物料条码"
                  disabled
                ></el-input>
                <el-button
                  icon="el-icon-s-order"
                  @click="selectCODE"
                  size="small"
                />
              </el-form-item>
              <el-form-item label="物料名称" prop="MNAME">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList2.MNAME"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="规格型号" prop="GGXH">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList2.GGXH"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="借用数量" prop="QTY">
                <el-input
                  class="textinput"
                  disabled
                  v-model="formDataList2.QTY"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="归还库位" prop="PSNAME">
                <el-select
                  v-model="formDataList2.PSNAME"
                  clearable
                  filterable
                  default-first-option
                  placeholder="请选择归还库位"
                  @focus="selectpsname"
                  size="small"
                  style=""
                >
                  <el-option
                    v-for="item in PSNAMEData"
                    :key="item.PSNAME"
                    :label="item.PSDESC"
                    :value="item.PSNAME"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="归还数量" prop="ghqty">
                <el-input-number
                  v-model="formDataList2.ghqty"
                  :min="0"
                  size="mini"
                ></el-input-number>
                <!-- <el-input
                  class="number"
                  clearable
                  v-model="formDataList2.ghqty"
                  style=""
                  placeholder="请输入归还数量"
                >
                </el-input> -->
              </el-form-item>
              <el-form-item label="报损数量" prop="bsqty">
                <el-input-number
                  v-model="formDataList2.bsqty"
                  :min="0"
                  size="mini"
                ></el-input-number>
                <!-- <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList2.bsqty"
                  style=""
                  placeholder="请输入报损数量"
                >
                </el-input> -->
              </el-form-item>
              &nbsp; &nbsp;&nbsp; &nbsp;&nbsp;
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
              &nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;
              <el-button
                type="primary"
                class="button2"
                size="mini"
                @click="onSubmitgh"
                :disabled="ti === '1'"
                >提交
              </el-button>
            </el-form>
          </el-col>
        </el-row>
      </div>

      <div slot="body" class="bac">
        <p
          style="
            font-size: 18px;
            font-weight: 550;
            margin-left: 2%;
            padding-top: 20px;
          "
        >
          领借用查询
        </p>
        <br />
        <el-form
          style="margin-left: 50px"
          :inline="true"
          :model="formDataList3"
          class="plist"
        >
          &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="物料条码" prop="ERPCODE">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList3.ERPCODE"
                  placeholder="请输入物料条码"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <!-- <el-form-item label="领用人" prop="MAN">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList3.MAN"
              placeholder="请输入领用人工号"
            >
            </el-input>
          </el-form-item> -->
              <el-form-item label="领/借用人" prop="MAN">
                <el-select
                  v-model="formDataList3.MAN"
                  clearable
                  filterable
                  default-first-option
                  placeholder="请选择领/借用人"
                  size="small"
                  @change="selectFSUser"
                  :filter-method="filterCheck"
                  collapse-tags
                >
                  <el-option
                    v-for="item in FSUserData30"
                    :key="item.FSUSER"
                    :label="item.FSUSERN"
                    :value="item.FSUSER"
                  >
                  </el-option>
                  <el-option
                    v-if="FSUserData30.length === 30 && FSUserData.length > 30"
                    value="tip"
                    disabled
                  >
                    <span class="gray">只显示前30条数据,更多请输入查询</span>
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="物料名称" prop="MANUMBER">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList3.MANUMBER"
                  placeholder="请输入物料名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="型号" prop="WLTOOLXH">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList3.WLTOOLXH"
                  placeholder="请输入型号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="规格" prop="WLTOOLGG">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList3.WLTOOLGG"
                  placeholder="请输入规格"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
              <!-- <br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; -->
              <el-form-item label="查询时间">
                <el-input
                  class="textinput"
                  type="date"
                  clearable
                  v-model="formDataList3.fbDateBegin"
                  placeholder="起始时间"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
                -
                <el-input
                  class="textinput"
                  type="date"
                  clearable
                  v-model="formDataList3.fbDateEnd"
                  placeholder="结束时间"
                  @keyup.enter.native="onSubmit"
                >
                </el-input
              ></el-form-item>
              <!-- &nbsp;&nbsp;&nbsp; -->
              <el-button
                type="primary"
                icon="el-icon-search"
                round
                size="mini"
                class="button"
                @click="onSubmit"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: -10px;
                  margin-bottom: 10px;
                "
                :disabled="ti === '1'"
                >查 询
              </el-button>
            </div>
          </div>
        </el-form>
        <vxe-table
          style="width: 96%; margin-left: 2%"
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
            title="man"
            field="man"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="name"
            field="name"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="领/借用人"
            field="mc"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="部门名称"
            field="shbm"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="现行编码"
            field="xxbm"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <!-- <vxe-table-column
            title="物料编码"
            field="ljbm"
            :show-overflow-tooltip="true"
            width="200"
          >
          </vxe-table-column> -->
          <vxe-table-column
            title="工具名称"
            field="manumber"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="条码"
            field="erpcode"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="规格"
            field="wltoolgg"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="型号"
            field="wltoolxh"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="借用数量"
            field="jyqty"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="领用数量"
            field="lyqty"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="总数量"
            field="zqty"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <!-- <vxe-table-column
            title="经办人"
            field="createuser"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column> -->
          <vxe-table-column
            title="出库时间"
            field="createdate"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
          slot="footer"
          style="width: 96%; margin-left: 2%"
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
import selectERPCODE from "../components/selectERPCODE.vue";
import selectMNAME from "../components/selectMNAME.vue";
import selectCODE from "../components/selectCODE.vue";

export default {
  name: "kniftoolsManage",
  data() {
    return {
      FSUserData: [],
      FSUserData30: [],
      PSNAMEData: [],
      formDataList: {
        ERPCODE: "",
        MNAME: "",
        GGXH: "",
        PSNAME: "",
        QTY: "",
        FSUSER: "",
        lyqty: "",
        hsqty: "0",
      },
      formDataList1: {
        ERPCODE: "",
        MNAME: "",
        GGXH: "",
        PSNAME: "",
        QTY: "",
        FSUSER: "",
        jyqty: "",
        BZ: "",
      },
      formDataList2: {
        ERPCODE: "",
        MNAME: "",
        GGXH: "",
        PSNAME: "",
        QTY: "",
        FSUSER: "",
        ghqty: "",
        bsqty: "0",
      },
      formDataList3: {
        ERPCODE: "",
        MAN: "",
        MANUMBER: "",
        WLTOOLXH: "",
        WLTOOLGG: "",
        fbDateBegin: "",
        fbDateEnd: "",
      },
      // activeName: ["model"],
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      ti: "0",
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
  components: {
    selectERPCODE,
    selectMNAME,
    selectCODE,
  },
  created() {
    this.getFSUserData();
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

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.ti = "1";
      var json = JSON.stringify(this.formDataList3);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/kniftoolsManage/list"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log(
            "data.page.records :" + JSON.stringify(data.page.records)
          );
          if (data.page !== undefined && data.page.records.length > 0) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            // this.dataList1 = data.map.preList;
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

    onSubmit() {
      this.current = 1;
      this.getDataList();
    },

    selectERPCODE() {
      this.$nextTick(() => {
        this.$refs.selectERPCODE.open();
      });
    },
    selectMNAME() {
      this.$nextTick(() => {
        this.$refs.selectMNAME.open();
      });
    },
    selectCODE() {
      this.$nextTick(() => {
        this.$refs.selectCODE.open(this.formDataList2.FSUSER);
      });
    },
    selectFSUser(val) {
      this.FSUSER = val;
    },
    // 显示
    setDeviceResult(arg) {
      this.selectionOrder = arg[0];
      this.formDataList.ERPCODE = this.selectionOrder[0].erpcode;
      this.formDataList.MNAME = this.selectionOrder[0].mname;
      this.formDataList.GGXH = this.selectionOrder[0].ggxh;
      this.formDataList.PSNAME = this.selectionOrder[0].psname;
      this.formDataList.QTY = this.selectionOrder[0].qty;
    },

    setPersonResult(arg) {
      this.selectionOrder = arg[0];
      this.formDataList1.ERPCODE = this.selectionOrder[0].erpcode;
      this.formDataList1.MNAME = this.selectionOrder[0].mname;
      this.formDataList1.GGXH = this.selectionOrder[0].ggxh;
      this.formDataList1.PSNAME = this.selectionOrder[0].psname;
      this.formDataList1.QTY = this.selectionOrder[0].qty;
    },

    setCodeResult(arg) {
      this.selectionOrder = arg[0];
      this.formDataList2.ERPCODE = this.selectionOrder[0].erpcode;
      this.formDataList2.MNAME = this.selectionOrder[0].mname;
      this.formDataList2.GGXH = this.selectionOrder[0].ggxh;
      this.formDataList2.QTY = this.selectionOrder[0].qty;
    },

    selectpsname() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/kniftoolsManage/getpsnameData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          erpcode: this.formDataList2.ERPCODE,
          FSUSER: this.formDataList2.FSUSER,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.PSNAMEData = data.map.psnamelist;
            console.log("555555555555555:" + JSON.stringify(this.PSNAMEData));
          } else {
            this.PSNAMEData = [];
          }
        } else {
          this.PSNAMEData = [];
        }
      });
    },

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/kniftoolsManage/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.FSUserData = data.map.FSUsernlist;
            this.FSUserData30 = data.map.FSUsernlist.slice(0, 30);
            // console.log("44444444444:" + JSON.stringify(this.FSUserData));
          } else {
            this.FSUserData = [];
          }
        } else {
          this.FSUserData = [];
        }
      });
    },

    filterCheck(query = "") {
      query = query.replace(/\s*/g, "");
      var list = this.FSUserData.filter((item) => {
        return item.FSUSERN && item.FSUSERN.includes(query);
      });
      if (list.length > 30) {
        this.FSUserData30 = list.slice(0, 30);
      } else {
        this.FSUserData30 = list;
      }
    },

    onSubmitlyhs() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (
        this.formDataList.FSUSER.length == 0 ||
        this.formDataList.lyqty.length == 0 ||
        this.formDataList.hsqty.length == 0
      ) {
        alert("请将数据填写完整!");
        return;
      }
      if (this.formDataList.lyqty.length > this.formDataList.QTY) {
        alert("领用数量超出!");
        return;
      }
      this.ti = "1";
      this.appHttp({
        url: this.appHttp.adornAppUrl("/kniftoolsManage/submitlyhs"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          erpcode: this.formDataList.ERPCODE,
          psname: this.formDataList.PSNAME,
          FSUSER: this.formDataList.FSUSER,
          lyqty: this.formDataList.lyqty,
          hsqty: this.formDataList.hsqty,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //this.getDataList();
          alert(data.msg);
          console.log("mmmmmmmmmmmmmmmmmmmmmm");
          this.formDataList.ERPCODE = "";
          this.formDataList.MNAME = "";
          this.formDataList.GGXH = "";
          this.formDataList.PSNAME = "";
          this.formDataList.QTY = "";
          this.formDataList.FSUSER = "";
          this.formDataList.lyqty = "";
          this.formDataList.hsqty = "0";
        }
        this.ti = "0";
      });
    },
    onSubmitjy() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (
        this.formDataList1.FSUSER.length == 0 ||
        this.formDataList1.jyqty.length == 0
      ) {
        alert("请将数据填写完整!");
        return;
      }
      if (this.formDataList1.jyqty.length > this.formDataList1.QTY) {
        alert("借用数量超出!");
        return;
      }
      this.ti = "1";
      this.appHttp({
        url: this.appHttp.adornAppUrl("/kniftoolsManage/submitjy"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          erpcode: this.formDataList1.ERPCODE,
          psname: this.formDataList1.PSNAME,
          FSUSER: this.formDataList1.FSUSER,
          jyqty: this.formDataList1.jyqty,
          bz: this.formDataList1.BZ,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //this.getDataList();
          alert(data.msg);
          this.formDataList1.ERPCODE = "";
          this.formDataList1.MNAME = "";
          this.formDataList1.GGXH = "";
          this.formDataList1.PSNAME = "";
          this.formDataList1.QTY = "";
          this.formDataList1.FSUSER = "";
          this.formDataList1.jyqty = "";
        }
        this.ti = "0";
      });
    },

    onSubmitgh() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (
        this.formDataList2.FSUSER.length == 0 ||
        this.formDataList2.ERPCODE.length == 0 ||
        this.formDataList2.PSNAME.length == 0 ||
        this.formDataList2.ghqty.length == 0
      ) {
        alert("请将数据填写完整!");
        return;
      }
      if (
        this.formDataList2.ghqty + this.formDataList2.bsqty >
        this.formDataList2.QTY
      ) {
        // console.log("ghqty=" + this.formDataList2.ghqty);
        // console.log("bsqty=" + this.formDataList2.bsqty);
        // console.log(
        //   "ghqty+bsqty=" + this.formDataList2.ghqty + this.formDataList2.bsqty
        // );
        // console.log("QTY=" + this.formDataList2.QTY);
        alert("数量超出!");
        return;
      }
      this.ti = "1";
      this.appHttp({
        url: this.appHttp.adornAppUrl("/kniftoolsManage/submitgh"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          erpcode: this.formDataList2.ERPCODE,
          psname: this.formDataList2.PSNAME,
          FSUSER: this.formDataList2.FSUSER,
          ghqty: this.formDataList2.ghqty,
          bsqty: this.formDataList2.bsqty,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //this.getDataList();
          alert(data.msg);
          this.formDataList2.ERPCODE = "";
          this.formDataList2.MNAME = "";
          this.formDataList2.GGXH = "";
          this.formDataList2.PSNAME = "";
          this.formDataList2.QTY = "";
          //this.formDataList2.FSUSER = "";
          this.formDataList2.ghqty = "";
          this.formDataList2.bsqty = "0";
        }
        this.ti = "0";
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

.input {
  color: blue;
}
/* el-input禁用后字体颜色不变 */
.el-input /deep/ .el-input__inner {
  color: rgb(83, 80, 80) !important;
  cursor: pointer;
}

.el-collapse-item__header {
  font-size: 12px;
  color: gray;
}

.el-button--mini,
.el-button--mini.is-round {
  padding: 7px 1px;
}
.button {
  color: #2d6be9;
  background-color: #eaf0fc;
  border-color: #eaf0fc;
  width: 80px;
}
.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 90px;
}
.bac {
  background-color: white;
  margin-top: 1%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}

.textinput {
  width: 170px;
}
</style>