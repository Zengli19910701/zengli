<template>
  <article>
    <!-- 弹窗-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <add-manu-orderlj
      ref="addManuOrderlj"
      @refresh="queryData"
    ></add-manu-orderlj>
    <add-manu-ordergy
      ref="addManuOrdergy"
      @refresh="queryGYData"
    ></add-manu-ordergy>

    <single-page>
      <div slot="header" style="padding-top: 16px">
        <el-form :inline="true" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="工号名称">
                <el-input
                  clearable
                  v-model="sesrchParas.proname"
                  placeholder="请输入工号名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="批次号" v-if="false">
                <el-input
                  clearable
                  v-model="sesrchParas.olcodice"
                  placeholder="请输入批次号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件图号">
                <el-input
                  clearable
                  v-model="sesrchParas.arcodiec"
                  placeholder="请输入零件图号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称">
                <el-input
                  clearable
                  v-model="sesrchParas.ardesc"
                  placeholder="请输入零件名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>

              <el-button
                round
                type="primary"
                @click="queryData"
                icon="el-icon-search"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: 40px;
                "
                >查 询</el-button
              >
              <el-button
                round
                plain
                type="primary"
                @click="addOrderlj()"
                icon="el-icon-plus"
              >
                新 增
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
          :data="dataForm.dataListLJ"
          @cell-dblclick="dbhandle"
          @cell-click="getLJEvent"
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
            min-width="5%"
          />
          <vxe-table-column
            title="工号编码"
            field="projectno"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="订单号"
            field="olCodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="10%"
          />
          <vxe-table-column
            title="零件图号"
            field="arCodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          /><vxe-table-column
            title="零件名称"
            field="ardesart"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="BOM序号"
            field="bomorder"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="数  量"
            field="olQta"
            align="center"
            :show-overflow-tooltip="true"
            min-width="3%"
          />
          <vxe-table-column
            title="主承制部门"
            field="deptname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            title="创建人"
            field="creatername"
            align="center"
            :show-overflow-tooltip="true"
            min-width="4%"
          />
          <vxe-table-column
            title="创建时间"
            field="createDate"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="80"
            title="操  作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-delete"
                label="移 除"
                @click="removedLJ(scope.row)"
                >移 除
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
      <div slot="body" style="padding-top: 16px">
        <el-form :inline="true" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="工序号">
                <el-input
                  clearable
                  v-model="subParas.gxh"
                  placeholder="请输入工序号"
                  @keyup.enter.native="queryGYData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="工序名称">
                <el-input
                  clearable
                  v-model="subParas.gxmc"
                  placeholder="请输入工序名称"
                  @keyup.enter.native="queryGYData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="工作中心">
                <el-input
                  clearable
                  v-model="subParas.wcmc"
                  placeholder="请输入工作中心"
                  @keyup.enter.native="queryGYData"
                >
                </el-input>
              </el-form-item>

              <el-button
                round
                type="primary"
                @click="queryGYData"
                icon="el-icon-search"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: 40px;
                "
                >查 询</el-button
              >
              <el-button
                round
                plain
                type="primary"
                @click="addOrdergy()"
                icon="el-icon-plus"
              >
                新 增
              </el-button>
            </div>
          </div>
        </el-form>
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
        </vxe-toolbar>

        <vxe-table
          slot="body"
          align="center"
          size="small"
          show-overflow
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :data="dataForm.dataListGY"
          ref="newTable"
          :loading="dataGYListLoading"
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
            title="工序号"
            field="sequence"
            align="center"
            :show-overflow-tooltip="true"
            min-width="2%"
          />
          <vxe-table-column
            title="工序编码"
            field="processnum"
            align="center"
            :show-overflow-tooltip="true"
            min-width="10%"
            v-if="false"
          />
          <vxe-table-column
            title="工序名称"
            field="processname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="10%"
          />
          <vxe-table-column
            title="主制部门编码"
            field="deptnum"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
            v-if="false"
          />
          <vxe-table-column
            title="主制部门名称"
            field="deptname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            title="工作中心名称"
            field="wcname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="工作中心编码"
            field="wcnum"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="定额工时"
            field="degs"
            align="center"
            :show-overflow-tooltip="true"
            min-width="4%"
          />
          <vxe-table-column
            title="工序备注"
            field="bz"
            align="center"
            :show-overflow-tooltip="true"
            min-width="4%"
          />
          <vxe-table-column
            title="是否关键工序"
            field="cpIsKey"
            align="center"
            min-width="6%"
          >
            <template slot-scope="scope">
              <el-tag
                v-if="
                  scope.row.cpIsKey === '0' || scope.row.cpIsKey == undefined
                "
                effect="dark"
                >非关键</el-tag
              >
              <el-tag v-if="scope.row.cpIsKey === '1'" effect="dark"
                >关键</el-tag
              >
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="创建人"
            field="creatername"
            align="center"
            :show-overflow-tooltip="true"
            min-width="4%"
          />
          <vxe-table-column
            title="创建时间"
            field="createtime"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="80"
            title="操  作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-delete"
                label="移 除"
                @click="removedGY(scope.row)"
                >移 除
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
          slot="footer"
          perfect
          size="small"
          :current-page="currentGY"
          :page-size="sizeGY"
          :total="totalGY"
          :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total',
          ]"
          @page-change="currentGYChangeHandle"
        ></vxe-pager>
      </div>
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../components/ManuOrderInfo";
import addManuOrderlj from "../components/addManuOrderlj";
import addManuOrdergy from "../components/addManuOrdergy";

export default {
  name: "ManuOrder",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      dataGYListLoading: false,
      current: 1,
      size: 5,
      total: 0,
      currentGY: 1,
      sizeGY: 5,
      totalGY: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      choseData: "",
      dataForm: {
        dataListLJ: [],
        dataListGY: [],
      },
      userno: "",
      deptcode: "",
      departname: "",
      sesrchParas: {
        proname: "",
        arcodiec: "",
        ardesc: "",
      },
      subParas: {
        gxh: "",
        gxmc: "",
        wcmc: "",
        olcodice: "",
      },
      selectedLJ: "",
    };
  },
  components: {
    addOrUpdate,
    addManuOrderlj,
    addManuOrdergy,
  },

  // created() {
  //   this.getDataList();
  // },
  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
    },

    // 每页数
    sizeGYChangeHandle(val) {
      this.sizeGY = val;
      this.currentGY = 1;
      this.getGYDataList();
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

    currentGYChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.currentGY = currentPage;
        this.getGYDataList();
      } else {
        this.sizeGYChangeHandle(pageSize);
      }
    },

    //表格checkbox
    selectionChangeHandle(val) {
      this.choseData = val.data[val.$rowIndex];
      console.log("choseData:" + JSON.stringify(this.choseData));
    },

    //重置刷新
    refresh() {
      this.sesrchParas.proname = "";
      this.sesrchParas.arcodiec = "";
      this.sesrchParas.ardesc = "";
      this.choseData = "";
      this.getDataList();
    },
    //订单查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },

    //订单交互数据
    getDataList() {
      this.dataListLoading = true;
      this.dataList = [];
      this.sesrchParas.proname = this.sesrchParas.proname.replace(/\s*/g, "");
      this.sesrchParas.arcodiec = this.sesrchParas.arcodiec.replace(/\s*/g, "");
      this.sesrchParas.ardesc = this.sesrchParas.ardesc.replace(/\s*/g, "");
      var searchjson = JSON.stringify(this.sesrchParas);
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuOrder/getHandOrders"),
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
            this.dataForm.dataListLJ = data.maplist.records;
            this.total = data.maplist.total;
            this.deptcode = data.deptcode;
            this.departname = data.deptname;
            this.userno = data.userno;
          } else {
            this.dataForm.dataListLJ = [];
            this.total = 0;
          }
        } else {
          this.dataForm.dataListLJ = [];
        }
        this.choseData = "";
        this.dataListLoading = false;
      });
    },

    //工艺查询
    queryGYData() {
      this.currentGY = 1;
      this.getGYDataList();
    },

    //工艺查询
    getGYDataList() {
      this.dataGYListLoading = true;
      this.dataList = [];
      this.subParas.gxh = this.subParas.gxh.replace(/\s*/g, "");
      this.subParas.gxmc = this.subParas.gxmc.replace(/\s*/g, "");
      this.subParas.wcmc = this.subParas.wcmc.replace(/\s*/g, "");
      var searchjson = JSON.stringify(this.subParas);
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuOrder/getHandOrdersGY"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.currentGY,
          size: this.sizeGY,
          search: searchjson,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log(JSON.stringify(data));
          if (data.maplist !== undefined) {
            this.dataForm.dataListGY = data.maplist.records;
            this.totalGY = data.maplist.total;
          } else {
            this.dataForm.dataListGY = [];
            this.totalGY = 0;
          }
        } else {
          this.dataForm.dataListGY = [];
        }
        this.dataGYListLoading = false;
      });
    },

    //零件信息 双击查看
    dbhandle({ row }) {
      this.openInfo(row);
    },

    openInfo(row) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(row);
      });
    },

    //移除一个零件信息 仅能删除本人创建的、零件下无任何工序任务的订单
    removedLJ(row) {
      if (row.creater == "" || this.userno != row.creater) {
        this.$message.warning("非本人创建的订单，不允许删除。");
        return;
      } else if (this.dataForm.dataListGY.length > 0) {
        this.$message.warning("订单已创建生产任务，不允许删除。");
        return;
      } else {
        this.$confirm("p", "提示", {
          message: "您确定要当前生产订单进行删除操作?",
          dangerouslyUseHTMLString: true,
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(() => {
            this.appHttp({
              url: this.appHttp.adornAppUrl("manuOrder/deleteLj"),
              method: "delete",
              data: row.olId,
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
                this.queryData();
              } else {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message.error(data.msg);
              }
            });
          })
          .catch(() => {});
      }
    },

    //移除一个工艺信息 仅能删除本人创建的、未计划、已计划、已派工状态的工序任务
    removedGY(row) {
      if (row.createuser == "" || this.userno != row.createuser) {
        this.$message.warning("非本人创建的订单，不允许删除。");
        return;
      } else if (
        row.laStatus != "05" &&
        row.laStatus != "10" &&
        row.laStatus != "15"
      ) {
        this.$message.warning("生产任务已领取，不允许删除。");
        return;
      } else {
        this.$confirm("p", "提示", {
          message: "您确定要当前生产任务进行删除操作?",
          dangerouslyUseHTMLString: true,
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(() => {
            this.appHttp({
              url: this.appHttp.adornAppUrl("manuOrder/deleteGy"),
              method: "delete",
              data: row.laId,
            }).then((result) => {
              let data = result.data;
              if (data && data.code === 40000) {
                //显示删除成功消息
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message({
                  message: "操作成功",
                  type: "success",
                  //duration: 1500,
                  onClose: () => {},
                });
                this.queryGYData();
              } else {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message.error(data.msg);
              }
            });
          })
          .catch(() => {});
      }
    },

    //单击一行零件信息
    getLJEvent({ row }) {
      // console.log("row:" + JSON.stringify(row));
      this.selectedLJ = row.olCodice;
      this.subParas.olcodice = row.olCodice;
      this.queryGYData();
      // console.log("selectedLJ:" + this.selectedLJ);
      //根据零件信息获取生产任务中已有的任务信息
      // this.appHttp({
      //   url: this.appHttp.adornAppUrl("manuProcess/getProcessByPici"),
      //   method: "get",
      //   params: this.appHttp.adornParams({
      //     olcodice: this.selectedLJ,
      //   }),
      // }).then(({ data }) => {
      //   if (data && data.code === 40000) {
      //     this.dataForm.dataListGY = data.dtlist;
      //   } else {
      //     this.$message.error(data.info);
      //   }
      // });
    },

    //新增生产订单零件
    addOrderlj() {
      // console.log("departname:" + this.departname);
      this.$nextTick(() => {
        this.$refs.addManuOrderlj.initSet(this.departname, this.deptcode);
      });
    },

    //新增生产订单工艺
    addOrdergy() {
      // console.log("choseData:" + JSON.stringify(this.choseData));
      // console.log("choseData.length:" + this.choseData.length);
      if (this.choseData == "" || this.choseData.length < 5) {
        this.$message.warning("请选择零件后再新增工艺信息。");
        return;
      }
      this.$nextTick(() => {
        this.$refs.addManuOrdergy.initSet(this.choseData);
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

