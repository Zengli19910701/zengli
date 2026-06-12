<template>
  <article>
    <!-- 弹窗-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <addManuOrder ref="addManuOrder" @refresh="refresh"></addManuOrder>
    <QRcode ref="qrcode" @refreshDataList="getQRcode"></QRcode>
    <single-barcode ref="singleBarcode" @refresh="refresh"></single-barcode>

    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="工号名称">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.proname"
                  placeholder="工号名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="批次编号">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.olcodice"
                  placeholder="批次号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件图号">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.arcodiec"
                  placeholder="零件图号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.ardesc"
                  placeholder="零件名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <!-- <el-form-item label="零件编码">
                    <el-input
                      class="textinput"
                      clearable
                      v-model="sesrchParas.ardnum"
                      placeholder="请输入零件编码"
                      @keyup.enter.native="queryData"
                    >
                    </el-input>
                  </el-form-item> -->

              <!-- <el-form-item label="订单状态" v-if="false">
                    <el-select
                      v-model="sesrchParas.sta"
                      clearable
                      filterable
                      default-first-option
                      placeholder="选择任务状态"
                      size="small"
                    >
                      <el-option label="未计划" value="05"></el-option>
                      <el-option label="已计划" value="10"></el-option>
                      <el-option label="已派工" value="15"></el-option>
                      <el-option label="已领取" value="20"></el-option>
                      <el-option label="已暂停" value="23"></el-option>
                      <el-option label="正在加工" value="25"></el-option>
                      <el-option label="提交首检" value="30"></el-option>
                      <el-option label="首检不通过" value="35"></el-option>
                      <el-option label="首检通过" value="40"></el-option>
                      <el-option label="提交专检" value="45"></el-option>
                      <el-option label="正在专检" value="48"></el-option>
                      <el-option label="任务完成" value="50"></el-option>
                    </el-select>
                  </el-form-item> -->

              <el-form-item label="BOM序号" prop="bomseq">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.bomseq"
                  placeholder="BOM序号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="主制部门" prop="dept">
                <el-select
                  v-model="sesrchParas.dept"
                  filterable
                  clearable
                  placeholder="选择主制部门"
                >
                  <el-option
                    v-for="item in deptlist"
                    :key="item.code"
                    :label="item.name"
                    :value="item.name"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-button
                round
                type="primary"
                @click="queryData"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: 40px;
                "
                icon="el-icon-search"
                >查 询</el-button
              >

              <el-button
                round
                plain
                type="primary"
                @click="addOrder()"
                icon="el-icon-plus"
                v-if="false"
              >
                新 增
              </el-button>
              &nbsp;&nbsp;&nbsp;&nbsp;
              <el-form-item label="补投数量:" v-if="btflag == 1">
                <el-input-number
                  v-if="btflag == 1"
                  v-model="badqty"
                  :min="1"
                  size="mini"
                  style="width: 80px"
                ></el-input-number
              ></el-form-item>
              <el-button
                plain
                type="primary"
                v-if="btflag == 1"
                @click="supplementOrder()"
                style="margin-left: 80px"
              >
                补投生产订单
              </el-button>
            </div>
          </div>
        </el-form>
      </div>
      <div slot="body">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
        </vxe-toolbar>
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
          @cell-dblclick="dbhandle"
          @radio-change="selectionChangeHandle"
          :radio-config="{ trigger: 'row' }"
        >
          <vxe-table-column
            title="订单状态"
            field="plstatus"
            align="center"
            min-width="4%"
          >
            <template slot-scope="scope">
              <el-tag
                v-if="scope.row.plstatus === '-3'"
                effect="dark"
                type="info"
                >历史版本</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '-2'"
                effect="dark"
                type="danger"
                >变更中</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '0'"
                effect="dark"
                type="danger"
                >新增</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '1'"
                effect="dark"
                type="danger"
                >保存</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '2'"
                effect="dark"
                type="danger"
                >提交</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '3'"
                effect="dark"
                type="danger"
                >作废</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '4'"
                effect="dark"
                type="success"
                >审核</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '5'"
                effect="dark"
                type="success"
                >下达</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '6'"
                effect="dark"
                type="primary"
                >冻结</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '7'"
                effect="dark"
                type="primary"
                >关闭</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '8'"
                effect="dark"
                type="success"
                >完工</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '9'"
                effect="dark"
                type="success"
                >完成</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '10'"
                effect="dark"
                type="primary"
                >发布</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '11'"
                effect="dark"
                type="primary"
                >结案</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '12'"
                effect="dark"
                type="primary"
                >取消</el-tag
              >
              <el-tag
                v-if="scope.row.plstatus === '13'"
                effect="dark"
                type="primary"
                >已处理</el-tag
              >
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="工号名称"
            field="projectname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            title="零件图号"
            field="arCodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="10%"
          /><vxe-table-column
            title="零件名称"
            field="ardesart"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="是否停工"
            field="tgflag"
            align="center"
            :show-overflow-tooltip="true"
            min-width="3%"
          >
            <template slot-scope="scope">
              <el-tag
                v-if="scope.row.tgflag === '0' || scope.row.tgflag == undefined"
                effect="dark"
                >否</el-tag
              >
              <el-tag v-if="scope.row.tgflag === '1'" effect="dark">是</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="主承制部门"
            field="deptname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            title="批次号"
            field="olCodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="10%"
          />
          <vxe-table-column
            title="BOM序号"
            field="bomorder"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />

          <vxe-table-column
            title="计划订单"
            field="olDesodl"
            align="center"
            :show-overflow-tooltip="true"
            min-width="7%"
          />
          <vxe-table-column
            title="数  量"
            field="olQta"
            align="center"
            :show-overflow-tooltip="true"
            min-width="3%"
          />
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="200"
            title="操  作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-thumb"
                label="拆 单"
                @click="takeApartRow(scope.row)"
                :disabled="
                  (scope.row.olStatus == '25' && scope.row.olStatus == '30') || istakeApartRow
                "
                >拆单
              </el-button>
              <el-button
                size="mini"
                type="text"
                icon="el-icon-full-screen"
                label="条码"
                @click="getBarcode(scope.row)"
                >条码
              </el-button>
              <el-button
                size="mini"
                type="text"
                icon="el-icon-full-screen"
                label="二维码"
                @click="getQRcode(scope.row)"
                v-if="false"
                >二维码
              </el-button>
              <el-button
                size="mini"
                type="text"
                icon="el-icon-view"
                label="查 看"
                @click="handleTableRow(scope.row)"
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
import addOrUpdate from "../components/ManuOrderInfo";
import addManuOrder from "../components/addManuOrder";
import QRcode from "../../../superTools/qrcode/qrcode";
import singleBarcode from "../../../superTools/barCode/singleBarcode";

export default {
  name: "ManuOrder",
  data() {
    return {
      dataList: [],
      deptlist: [],
      singleData: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 15,
      total: 0,
      btflag: "0",
      badqty: "",
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      choseData: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataForm: {},
      deptcode: "",
      departname: "",
      sesrchParas: {
        proname: "",
        olcodice: "",
        arcodiec: "",
        ardesc: "",
        ardnum: "",
        sta: "",
        bomseq: "",
      },
      //是否禁止拆单
      istakeApartRow:false
    };
  },
  components: {
    addOrUpdate,
    QRcode,
    singleBarcode,
    addManuOrder,
  },

  created() {
    this.getDeptList();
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

    //获取部门信息列表
    getDeptList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("basDept/getDeptList"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.deptlist = data.deptlist;
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    //表格checkbox
    selectionChangeHandle(val) {
      this.choseData = val.data[val.$rowIndex];
    },
    //临时工艺变更
    tecTechChangeApply() {
      if (this.choseData == "") {
        this.$msgbox.alert("请选择变更订单数据!");
        return;
      }
      this.$router.openTaskWindow({
        flowCode: "TepTechChangeApplication",
        params: { params: this.choseData },
      });
    },

    //报废补投
    supplementOrder() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //console.log("22222row：" + JSON.stringify(this.choseData));
      if (this.choseData == "") {
        this.$msgbox.alert("请选择需要补投的订单数据!");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuOrder/supplementOrder"),
        method: "get",
        params: this.appHttp.adornParams({
          params: JSON.stringify(this.choseData),
          userId: this.userInfo.user.userName,
          badqty: this.badqty,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          this.$message({
            message: data.msg,
            type: "success",
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    //重置刷新
    refresh() {
      this.sesrchParas.proname = "";
      this.sesrchParas.olcodice = "";
      this.sesrchParas.arcodiec = "";
      this.sesrchParas.ardesc = "";
      this.sesrchParas.ardnum = "";
      this.sesrchParas.sta = "";
      this.sesrchParas.bomseq = "";
      this.choseData = "";
      this.getDataList();
    },
    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },

    //后台交互数据
    getDataList() {
      this.dataList = [];
      this.sesrchParas.proname = this.sesrchParas.proname.replace(/\s*/g, "");
      this.sesrchParas.olcodice = this.sesrchParas.olcodice.replace(/\s*/g, "");
      this.sesrchParas.arcodiec = this.sesrchParas.arcodiec.replace(/\s*/g, "");
      this.sesrchParas.ardesc = this.sesrchParas.ardesc.replace(/\s*/g, "");
      this.sesrchParas.bomseq = this.sesrchParas.bomseq.replace(/\s*/g, "");
      var searchjson = JSON.stringify(this.sesrchParas);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuOrder"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: searchjson,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log(JSON.stringify(data));
          if (data.maplist !== undefined) {
            this.dataList = data.maplist.page.records;
            this.total = data.maplist.page.total;
            this.btflag = data.maplist.btflag;
            this.deptcode = data.deptcode;
            this.departname = data.deptname;
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.choseData = "";
      });
    },
    //按钮查看
    handleTableRow(row) {
      this.openInfo(row);
    },
    // 双击查看
    dbhandle({ row }) {
      this.openInfo(row);
    },
    openInfo(row) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(row);
      });
    },

    //拆单
    takeApartRow(row) {
      if (this.deptcode != row.deptno) {
        var msg = "只能拆分本部门的生产订单。";
        this.$message.warning(msg);
        return;
      }

      this.$prompt("请输入需拆单数量：", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputPattern: /^[1-9]\d*$/,
        inputErrorMessage: "请输入整数",
      })
        .then(({ value }) => {
          if (value > 0 && value < row.olQta) {
          this.istakeApartRow = true

            this.appHttp({
              url: this.appHttp.adornAppUrl("/manuOrder/takeApart"),
              methods: "get",
              params: this.appHttp.adornParams({
                id: row.olId,
                size: value,
              }),
            }).then(({ data }) => {
              //console.log(JSON.stringify("data.code:" + data.code));
              if (data && data.code === 40000) {
                //console.log(JSON.stringify("data:" + data.instance));
                this.istakeApartRow = false

                this.$message({
                  type: "success",
                  message: "拆单成功!",
                });
                this.getDataList();
              } else {
                this.$message({
                  type: "error",
                  message: data.msg,
                });
              }
            });
          } else {
            this.$message({
              type: "error",
              message:
                "拆单失败！输入的拆单数量(" +
                value +
                "),必须为整数且小于订单数量(" +
                row.olQta +
                ")",
            });
          }
        })
        .catch();
    },

    //生成二维码
    getQRcode(row) {
      //console.log(JSON.stringify("row:" + row.id));
      var tagstr = "生产订单：" + row.olCodice;
      var qcstr = "smnum:" + row.olCodice + ",proname:" + row.projectname;
      this.$nextTick(() => {
        this.$refs.qrcode.getQRcodes(row.olCodice, tagstr, qcstr);
      });
    },
    //生成单件条码
    getBarcode(row) {
      //根据批次号获取单件信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuOrder/getSingleInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          olCodice: row.olCodice,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.singleData = data.singleData;
          this.$nextTick(() => {
            this.$refs.singleBarcode.init(row, this.singleData);
          });
        } else {
          this.singleData = [];
          this.$message.warning("未获取到单件信息!");
        }
      });
    },

    //新增生产订单
    addOrder() {
      // console.log("departname:" + this.departname);
      this.$nextTick(() => {
        this.$refs.addManuOrder.initSet(this.departname);
      });
    },
  },
};
</script>
