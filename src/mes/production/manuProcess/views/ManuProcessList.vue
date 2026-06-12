<template>
  <article>
    <set-dev-info ref="setdevinfo" @refresh="getDataList"></set-dev-info>
    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <!-- <el-form-item label="承制部门" prop="dept" >
                <el-select
                  v-model="sesrchParas.dept"
                  filterable
                  clearable
                  placeholder="选主制部门"
                >
                  <el-option
                    v-for="item in deptlist"
                    :key="item.code"
                    :label="item.name"
                    :value="item.name"
                  >
                  </el-option>
                </el-select>
              </el-form-item> -->
              <el-form-item label="工号名称" prop="proname">
                <el-input
                  clearable
                  v-model="sesrchParas.proname"
                  placeholder="工号名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="批次编号" prop="olcodice">
                <el-input
                  clearable
                  v-model="sesrchParas.olcodice"
                  placeholder="批次编号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="零件图号" prop="arcodiec">
                <el-input
                  clearable
                  v-model="sesrchParas.arcodiec"
                  placeholder="零件图号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称" prop="ardesc">   
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.ardesc"
                  placeholder="零件名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件数量" prop="qty">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.qty"
                  placeholder="零件数量"
                  type="number"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="工作中心" prop="wcno" v-if="false">
                <el-select
                  v-model="sesrchParas.wcno"
                  filterable
                  default-first-option
                  placeholder="请选择工作中心"
                  clearable
                  size="small"
                >
                  <el-option
                    v-for="item in wclist"
                    :key="item.wcno"
                    :label="item.wcname"
                    :value="item.wcno"
                  >
                  </el-option>
                </el-select>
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

              <el-form-item label="加工设备" prop="ardesc">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.devnum"
                  placeholder="编码或名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="工序名称" prop="opname">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.opname"
                  placeholder="工序名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="工 序 号" prop="laseq">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.laseq"
                  placeholder="工序号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="任务状态" prop="sta">
                <el-select
                  v-model="sesrchParas.sta"
                  clearable
                  filterable
                  default-first-option
                  placeholder="选择状态"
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
              </el-form-item>
              <!-- <el-form-item label="工序数量" prop="qty">
                <el-input
                  clearable
                  v-model="sesrchParas.qty"
                  placeholder="输入工序数量"
                  type="number"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item> -->

              <el-form-item label="派工人员" prop="pgrname">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.pgrname"
                  placeholder="输入姓名"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="派工时间" prop="pgsj">
                <el-date-picker
                  v-model="pgsj"
                  type="daterange"
                  start-placeholde="开始时间"
                  end-placeholde="结束时间"
                  :default-time="['00:00:00', '23:59:59']"
                  style="width: 210px"
                >
                </el-date-picker>
              </el-form-item>

              <el-button
                round
                type="primary"
                @click="queryData"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: 80px;
                "
                icon="el-icon-search"
                :disabled="btnabled"
                >查 询</el-button
              >
              <br />
              <el-button
                round
                plain
                type="primary"
                @click="rollBack()"
                style="margin-left: 25px"
                :disabled="btnabled"
                >批量回滚</el-button
              >
              <el-button
                round
                plain
                type="primary"
                @click="gyInfo()"
                :disabled="btnabled"
                >查看工艺
              </el-button>
              <el-button round plain type="primary" @click="updateHours()"
                >工时更新
              </el-button>
              <el-button round plain type="primary" @click="exportAll()"
                >导出所有数据
              </el-button>
            </div>
          </div>
        </el-form>
        <br />
      </div>
      <vxe-table
        slot="body"
        align="center"
        size="small"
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
        ref="pgTable"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
      >
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          min-width="3%"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="projectno"
          field="projectno"
          :visible="false"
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
          field="projectname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          sortable
        />
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="15%"
        />
        <vxe-table-column
          title="零件名称"
          field="ardesart"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        />
        <vxe-table-column
          title="工序名称"
          field="bpname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="设备编号"
          field="maCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
          sortable
        />
        <vxe-table-column
          title="设备名称"
          field="devbm"
          align="center"
          :show-overflow-tooltip="true"
          min-width="11%"
          sortable
        />
        <vxe-table-column
          title="生产订单号"
          field="olCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        />

        <vxe-table-column
          title="BOM序号"
          field="bomorder"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />

        <vxe-table-column
          title="计划数量"
          field="laQntprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="定额单件工时"
          field="cpRaTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="主承制部门"
          field="deptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />

        <vxe-table-column
          title="工作中心编号"
          field="clCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        />
        <vxe-table-column
          title="工作中心名称"
          field="wcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        />

        <vxe-table-column
          title="检验组编号"
          field="checkGroup"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="检验组"
          field="ckname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="计划开始时间"
          field="laDtinprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="计划结束时间"
          field="laDtfiprv"
          align="center"
          min-width="6%"
          :formatter="FormData"
          sortable
        /><vxe-table-column
          title="派工人"
          field="pgrname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="派工时间"
          field="laUpdatetimeSd"
          align="center"
          min-width="6%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="备注"
          field="bz"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="是否关键工序"
          field="cpIsKey"
          align="center"
          min-width="6%"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cpIsKey === '0' || scope.row.cpIsKey == undefined"
              effect="dark"
              >非关键</el-tag
            >
            <el-tag v-if="scope.row.cpIsKey === '1'" effect="dark">关键</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="实际开始时间"
          field="factStart"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="实际结束时间"
          field="factEnd"
          align="center"
          min-width="6%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="领取人"
          field="lqrname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="领取时间"
          field="receivedate"
          align="center"
          min-width="6%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="提交专检时间"
          field="checkbefdate"
          align="center"
          min-width="6%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="专检开始时间"
          field="checkzjJyyStartdate"
          align="center"
          min-width="6%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="准备工时"
          field="cpRaReTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="排产准备工时"
          field="cpPcReTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="合格数"
          field="goodQty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="不合格数"
          field="unlessQty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="报废数"
          field="badQty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="让步使用数"
          field="rbQty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="返修数"
          field="repairQty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="返工数"
          field="backQty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="是否返修"
          field="isRepair"
          align="center"
          min-width="6%"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="
                scope.row.isRepair === '0' || scope.row.isRepair == undefined
              "
              effect="dark"
              >否</el-tag
            >
            <el-tag v-if="scope.row.isRepair === '1'" effect="dark">是</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="临时工序新增标识"
          field="lsLaaddflag"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="
                scope.row.lsLaaddflag === '0' || scope.row.isRepair == undefined
              "
              effect="dark"
              >原始工序</el-tag
            >
            <el-tag v-if="scope.row.lsLaaddflag === '1'" effect="dark"
              >新增工序</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="专检人"
          field="checkname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="工序/工步编号"
          field="opCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="协作属性"
          field="cpSynergic"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="强制完工人"
          field="forcer"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="工序/工步"
          field="cpFlag"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="工序属性"
          field="cpAttribute"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="部门编号"
          field="departmentno"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="是否停工"
          field="lockoutFlag"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="
                scope.row.lockoutFlag === 0 ||
                scope.row.lockoutFlag == undefined
              "
              effect="dark"
              >否</el-tag
            >
            <el-tag v-if="scope.row.lockoutFlag === 1" effect="dark">是</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="90"
          title="操  作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-finished"
              label="强制完工"
              :disabled="
                scope.row.laStatus == 50 || deptcode != scope.row.departmentno
              "
              @click="forceDone(scope.row)"
              >强制完工
            </el-button>
            <!-- <el-button
              size="mini"
              type="text"
              icon="el-icon-edit"
              label="工时更新"
              :disabled="deptcode != scope.row.departmentno"
              @click="updatetime(scope.row)"
              >工时更新
            </el-button> -->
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
    </single-page>
  </article>
</template>

<script>
import setDevInfo from "../components/setDevInfo";

export default {
  name: "ManuProcessList",
  data() {
    return {
      dataList: [],
      deptlist: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      btnabled: false,
      filename: "",
      choseData: [],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      wclist: [],
      dept: "",
      deptcode: "",
      pgsj: "",
      sesrchParas: {
        dept: "",
        proname: "",
        olcodice: "",
        arcodiec: "",
        ardesc: "",
        wcno: "",
        sta: "",
        devnum: "",
        laseq: "",
        opname: "",
        qty: "",
        pgrname: "",
        pgsjs: "",
        pgsje: "",
      },
    };
  },
  components: { setDevInfo },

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
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      this.choseData = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].laId);
        this.dataListSelectionsName.push(val.records[i].laCodseq);
      }
      this.choseData = val.records;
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

    //查看工艺
    gyInfo() {
      if (this.choseData.length == 0) {
        this.$message.warning("请选择数据！");
        return;
      } else if (this.choseData.length > 1) {
        this.$message.warning("只能选择一条数据!");
        return;
      }
      if (
        this.choseData[0].scsnodeid == undefined ||
        this.choseData[0].scsnodeid == "" ||
        this.choseData[0].scsnodeid == null
      ) {
        this.$message.warning("生产订单工艺节点ID为空,无法查看工艺信息!");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/ProcessView"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: "",
          maco: "",
          laCodseq: this.choseData[0].laCodseq,
          projectno: this.choseData[0].projectno,
          snodeid: this.choseData[0].scsnodeid,
          arcodice: this.choseData[0].arcodice,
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
      });
    },

    //重置刷新
    refresh() {
      this.sesrchParas.proname = "";
      this.sesrchParas.olcodice = "";
      this.sesrchParas.arcodiec = "";
      this.sesrchParas.ardesc = "";
      this.sesrchParas.wcno = "";
      this.sesrchParas.sta = "";
      this.sesrchParas.devnum = "";

      this.sesrchParas.laseq = "";
      this.sesrchParas.opname = "";
      this.sesrchParas.qty = "";
      this.sesrchParas.pgrname = "";
      this.pgsj = "";
      this.sesrchParas.pgsjs = "";
      this.sesrchParas.pgsje = "";

      this.getDataList();
      this.getDeptList();
    },

    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },

    getDataList() {
      this.dataListLoading = true;
      this.btnabled = true;
      this.dataListSelectionsId = [];

      this.sesrchParas.dept = this.sesrchParas.dept.replace(/\s*/g, "");
      this.sesrchParas.proname = this.sesrchParas.proname.replace(/\s*/g, "");
      this.sesrchParas.olcodice = this.sesrchParas.olcodice.replace(/\s*/g, "");
      this.sesrchParas.arcodiec = this.sesrchParas.arcodiec.replace(/\s*/g, "");
      this.sesrchParas.ardesc = this.sesrchParas.ardesc.replace(/\s*/g, "");
      this.sesrchParas.devnum = this.sesrchParas.devnum.replace(/\s*/g, "");
      this.sesrchParas.laseq = this.sesrchParas.laseq.replace(/\s*/g, "");
      this.sesrchParas.opname = this.sesrchParas.opname.replace(/\s*/g, "");

      console.log("this.sesrchParas.laseq:" + isNaN(this.sesrchParas.laseq));
      if (isNaN(this.sesrchParas.laseq)) {
        this.$message.error("工序号只能输入整数!");
        this.dataListLoading = false;
        this.btnabled = false;
        return;
      }

      if (this.pgsj != "undefined" && this.pgsj != "") {
        var dt = JSON.stringify(this.pgsj).split(",");
        this.sesrchParas.pgsjs = dt[0].slice(2, 12);

        this.sesrchParas.pgsje = dt[1].slice(1, 11);
      }

      var searchjson = JSON.stringify(this.sesrchParas);

      //获取派工任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess/getAll"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: searchjson,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data.page.records :" + JSON.stringify(data));
          if (data.page !== undefined && data.page.records.length > 0) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            this.deptcode = data.deptcode;

            //获取当前部门的所有工作中心信息
            this.wclist = [];
            this.appHttp({
              url: this.appHttp.adornAppUrl("/manuProcess/wcInfoByDept"),
              method: "get",
              params: this.appHttp.adornParams({
                deptnum: this.deptcode,
              }),
            }).then(({ data }) => {
              if (data && data.code === 40000) {
                this.wclist = data.wcList;
              }
            });
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
        this.btnabled = false;
      });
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

    //JS代码格式化时间类型
    formatData(value) {
      if (value != null && value != "") {
        var dt = new Date(value);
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
      this.filename = "任务清单" + y + m + d + hh + mm + ss;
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
      this.sesrchParas.dept = this.sesrchParas.dept.replace(/\s*/g, "");
      this.sesrchParas.proname = this.sesrchParas.proname.replace(/\s*/g, "");
      this.sesrchParas.olcodice = this.sesrchParas.olcodice.replace(/\s*/g, "");
      //this.sesrchParas.arcodiec = this.sesrchParas.arcodiec.replace(/\s*/g, "");
      //this.sesrchParas.ardesc = this.sesrchParas.ardesc.replace(/\s*/g, "");
      this.sesrchParas.devnum = this.sesrchParas.devnum.replace(/\s*/g, "");
      this.sesrchParas.laseq = this.sesrchParas.laseq.replace(/\s*/g, "");
      this.sesrchParas.opname = this.sesrchParas.opname.replace(/\s*/g, "");

      if (isNaN(this.sesrchParas.laseq)) {
        this.$message.error("工序号只能输入整数!");
        this.dataListLoading = false;
        this.btnabled = false;
        return;
      }

      if (this.pgsj != "undefined" && this.pgsj != "") {
        var dt = JSON.stringify(this.pgsj).split(",");
        this.sesrchParas.pgsjs = dt[0].slice(2, 12);

        this.sesrchParas.pgsje = dt[1].slice(1, 11);
      }
      var searchjson = JSON.stringify(this.sesrchParas);

      //获取派工任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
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

    //回滚
    rollBack() {
      this.dataListLoading = true;
      this.btnabled = true;
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行回滚!";
        this.$message.warning(msg);
        this.dataListLoading = false;
        this.btnabled = false;
        return;
      }
      this.$confirm("操作后不可恢复，是否确认回滚？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuProcess/setRollBack"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: this.dataListSelectionsId,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            var msg = data.msg;
            if (msg.length < 5) {
              msg = "已全部回滚！";
            }
            this.$message({
              message: msg,
              type: "success",
            });
            this.getDataList();
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
      this.dataListLoading = false;
      this.btnabled = false;
    },
    //工时更新
    updateHours() {
      this.dataListLoading = true;
      this.btnabled = true;
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行更新!";
        this.$message.warning(msg);
        this.dataListLoading = false;
        this.btnabled = true;
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess/updateone"),
        method: "put",
        data: this.appHttp.adornParams({
          idList: this.dataListSelectionsId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          var msg = data.msg;
          this.$message({
            message: msg,
            type: "success",
          });
          this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
      this.dataListLoading = false;
    },

    //强制完工
    forceDone(row) {
      //所有部门，必须指定工作中心下设备
      this.$nextTick(() => {
        this.$refs.setdevinfo.initSet(row, this.wclist);
      });
      //如果工序部门为电气、综合、钢构即'00500'、 '01000''00800'三个部门，必须指定工作中心下设备
      // if (
      //   row.departmentno == "00500" ||
      //   row.departmentno == "00800" ||
      //   row.departmentno == "01000"
      // ) {
      //   this.$nextTick(() => {
      //     this.$refs.setdevinfo.initSet(row, this.wclist);
      //   });
      // } else {
      //   this.$confirm("操作后不可恢复，是否确认强制完工？", "提示", {
      //     confirmButtonText: "确定",
      //     cancelButtonText: "取消",
      //     type: "warning",
      //   }).then(() => {
      //     this.appHttp({
      //       url: this.appHttp.adornAppUrl("manuProcess/setDoneList"),
      //       method: "get",
      //       params: this.appHttp.adornParams({
      //         id: row.laId,
      //         wcno: "0",
      //         devno: "0",
      //         ty: "0",
      //       }),
      //     }).then(({ data }) => {
      //       if (data && data.code === 40000) {
      //         var msg = data.msg;
      //         this.getDataList();
      //         this.$message({
      //           message: msg,
      //           type: "success",
      //         });
      //       } else {
      //         this.messageBox && this.messageBox.close();
      //         this.messageBox = this.$message.error(data.msg);
      //       }
      //     });
      //   });
      // }
    },
  },
};
</script>

<style >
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

.plist .el-form-item__label {
  margin-left: -15px;
}

.plist .el-form--inline .el-form-item__content {
  margin-right: -50px;
}

.plist .el-input__inner {
  padding-left: 5px;
  padding-right: 0px;
  width: 65%;
}

.plist .el-input__suffix {
  right: 56px;
}
</style>
