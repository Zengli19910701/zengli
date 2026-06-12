<template>
  <article>
    <!-- 弹窗-->
    <edit-wc-dev ref="editwcdev" @refresh="getDevbackdt"></edit-wc-dev>
    <edit-test-group
      ref="edittestgroup"
      @refresh="getTestEventBackdt"
    ></edit-test-group>
    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="工号名称" prop="proname">
                <el-input
                  class="textinput"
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
                  class="textinput"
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

              <el-form-item label="任务状态" prop="sta">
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
                </el-select>
              </el-form-item>
              <el-form-item label="工作中心" prop="wcno">
                <el-select
                  v-model="sesrchParas.wcno"
                  filterable
                  default-first-option
                  placeholder="选择工作中心"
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
              <el-form-item label="工序号" prop="laseq">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.laseq"
                  placeholder="工序号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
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
            </div>
          </div>
        </el-form>
      </div>

      <div slot="body">
        <vxe-toolbar custom print export> </vxe-toolbar>
        <vxe-table
          slot="body"
          align="center"
          size="small"
          show-overflow
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :print-config="{}"
          :export-config="{}"
          :loading="dataListLoading"
          :data="dataList"
          ref="pgTable"
          @cell-dblclick="dbhandle"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :checkbox-config="{ trigger: 'row' }"
        >
          <vxe-table-column
            type="checkbox"
            field="checkbox"
            min-width="3%"
            fixed="left"
            v-if="false"
          ></vxe-table-column>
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
            title="订单号"
            field="olCodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
            sortable
          />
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
            sortable
          />
          <vxe-table-column
            title="零件名称"
            field="ardesart"
            align="center"
            :show-overflow-tooltip="true"
            min-width="10%"
            sortable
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
            sortable
          />
          <vxe-table-column
            title="设备编号"
            field="maCodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="设备名称"
            field="devbm"
            align="center"
            :show-overflow-tooltip="true"
            min-width="11%"
          />
          <vxe-table-column
            title="数量"
            field="laQntprv"
            align="center"
            :show-overflow-tooltip="true"
            min-width="3%"
          />
          <vxe-table-column
            title="定额单件工时"
            field="cpRaTime"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            title="工作中心"
            field="clCodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="工作中心名称"
            field="wcname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
            sortable
          />

          <vxe-table-column
            title="检验组"
            field="ckname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            title="备注"
            field="bz"
            align="center"
            :show-overflow-tooltip="true"
            min-width="4%"
          />
          <vxe-table-column
            title="计划开始时间"
            field="laDtinprv"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
            :formatter="FormData"
            v-if="false"
          />
          <vxe-table-column
            title="计划结束时间"
            field="laDtfiprv"
            align="center"
            min-width="8%"
            :formatter="FormData"
            v-if="false"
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
                icon="el-icon-edit"
                label="预派工"
                @click="editDevEvent(scope.row)"
                >预派工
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

      <div slot="body">
        <vxe-toolbar custom print export>
          <template v-slot:tools>
            <el-button
              round
              plain
              type="primary"
              @click="pg()"
              style="margin-right: 35px"
              >批量派工</el-button
            >
          </template>
        </vxe-toolbar>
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
        :data="subdataList"
        ref="pgdTable"
        @cell-dblclick="dbsubhandle"
        @checkbox-change="selChanged"
        @checkbox-all="selChanged"
      >
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          min-width="3%"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="任务状态"
          field="laStatus"
          align="center"
          min-width="6%"
        >
          <template>
            <el-tag>未计划</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="订单号"
          field="olCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        />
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
          title="数量"
          field="laQntprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="定额单件工时"
          field="cpRaTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="7%"
        />
        <vxe-table-column
          title="工作中心"
          field="wcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        />

        <vxe-table-column
          title="检验组"
          field="ckname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        />
        <vxe-table-column
          title="计划开始时间"
          field="laDtinprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          :formatter="FormData"
          sortable
        />
        <vxe-table-column
          title="计划结束时间"
          field="laDtfiprv"
          align="center"
          min-width="9%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="派工备注"
          field="bz"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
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
              icon="el-icon-edit"
              label="修 改"
              @click="editTestEvent(scope.row)"
              v-if="false"
              >修 改
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-top"
              label="上 移"
              @click="RowUp(scope.row)"
              >上 移
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-bottom"
              label="下 移"
              @click="RowDown(scope.row)"
              >下 移
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-delete"
              label="移 除"
              @click="removed(scope.row)"
              >移 除
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
    </single-page>
  </article>
</template>

<script>
import editWcDev from "../components/editWcDev";
import editTestGroup from "../components/editTestGroup";

export default {
  name: "ManuProcess",
  data() {
    return {
      dataList: [],
      subdataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 5,
      total: 0,
      onedit: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      pgdSelectionsId: "",
      dataListSelectionsName: "",
      wclist: [],
      ckno: "",
      ckname: "",
      oldstime: "",
      oldetime: "",
      pgnum: "",
      dept: "",
      deptcode: "",
      reqlist: [],
      reqdataForm: {
        id: "",
        gxseq: "",
        gxname: "",
        smnum: "",
        planstime: "",
        planetime: "",
        qty: "",
      },
      sesrchParas: {
        proname: "",
        olcodice: "",
        arcodiec: "",
        ardesc: "",
        wcno: "",
        sta: "",
        laseq: "",
        opname: "",
        qty: "",
      },
    };
  },
  created() {
    this.getwcInfo();
  },
  components: {
    editWcDev,
    editTestGroup,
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
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].laId);
        this.dataListSelectionsName.push(val.records[i].laCodseq);
      }
    },

    //派工单子表多选
    selChanged(val) {
      this.pgdSelectionsId = [];
      for (let i = 0; i < val.records.length; i++) {
        this.pgdSelectionsId.push(val.records[i].laId);
      }
    },
    //重置刷新
    refresh(backdt) {
      this.sesrchParas.proname = "";
      this.sesrchParas.olcodice = "";
      this.sesrchParas.arcodiec = "";
      this.sesrchParas.ardesc = "";
      this.sesrchParas.wcno = "";
      this.sesrchParas.sta = "";
      this.getDataList();
      this.getTempData();
      // console.log("backdt:" + JSON.stringify(backdt));
    },

    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
      this.getTempData();
    },

    //获取当前部门的工作中心信息
    getwcInfo() {
      //获取当前部门的所有工作中心信息
      this.wclist = [];
      //获取工作中心下的设备信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuProcess/getwcInfoByUser"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.wclist = data.wcList;
        }
      });
    },

    //获取派工数据
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.sesrchParas.proname = this.sesrchParas.proname.replace(/\s*/g, "");
      this.sesrchParas.olcodice = this.sesrchParas.olcodice.replace(/\s*/g, "");
      this.sesrchParas.laseq = this.sesrchParas.laseq.replace(/\s*/g, "");
      this.sesrchParas.opname = this.sesrchParas.opname.replace(/\s*/g, "");
      this.dataListSelectionsId = [];
      var searchjson = JSON.stringify(this.sesrchParas);
      //console.log("searchparas:" + JSON.stringify(this.sesrchParas));
      //获取派工任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: searchjson,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log(
            "data.page.records :" + JSON.stringify(data.page.records)
          );
          if (data.page !== undefined && data.page.records.length > 0) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            this.deptcode = data.page.records[0].departmentno;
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

    //获取临时派工表数据
    getTempData() {
      //根据登录人所在部门，查询临时派工任务表中未派工任务
      this.appHttp({
        url: this.appHttp.adornAppUrl("/WsProcessTemp"),
        method: "get",
      }).then(({ data }) => {
        console.log("WsProcessTemp data :" + JSON.stringify(data));
        if (data && data.code === 40000) {
          this.subdataList = data.dt;
        }
      });
    },

    //双击 上表行 预派工
    dbhandle({ row }) {
      this.editDevEvent(row);
    },

    //预派工 修改工作中心和设备
    editDevEvent(row) {
      //获取计划开始时间和计划结束时间
      this.getYPGstime(row);
      //根据任务信息获取默认检验组
      this.getCkInfoByDeptWc(row);
      //弹出编辑界面
      this.$nextTick(() => {
        this.$refs.editwcdev.initSet(
          row,
          this.wclist,
          this.ckno,
          this.ckname,
          this.subdataList
        );
      });
    },

    //获取预派工计划开始时间
    getYPGstime(row) {
      var d_newstime = new Date();
      d_newstime.setHours(d_newstime.getHours() + 1);
      //设置开始时间
      row.laDtinprv = this.formatData(d_newstime);

      var d_newetime = d_newstime;

      //定额工时和数量
      var degh = row.cpRaTime;
      var sl = row.laQntprv;
      if (typeof degh == "undefined") {
        degh = 0;
      } else {
        degh = degh * sl * 60;
      }
      //一天工作时间=24*60，先确定天数
      var d = parseInt(degh / 1440);
      d_newetime.setDate(d_newetime.getDate() + d);
      //剩余的分钟数
      var mins = degh % 1440;
      d_newetime.setMinutes(d_newetime.getMinutes() + mins);
      //设置结束时间
      row.laDtfiprv = this.formatData(d_newetime);
    },

    //获取预派工返回值
    getDevbackdt(backdt) {
      //console.log("getDevbackdt backdt:" + JSON.stringify(backdt));
      if (typeof backdt != "undefined") {
        var laid = backdt.laid;
        // var clCodice = backdt.clCodice;
        // var wcname = backdt.wcname;
        // var maCodice = backdt.maCodice;
        // var devbm = backdt.devbm;
        // var testgroupname = backdt.testgroupname;

        for (var i = 0; i < this.dataList.length; i++) {
          if (this.dataList[i].laId == laid) {
            // this.dataList[i].clCodice = clCodice;
            // this.dataList[i].wcname = wcname;
            // this.dataList[i].devnum = maCodice;
            // this.dataList[i].maCodice = maCodice;
            // this.dataList[i].devbm = devbm;
            // this.dataList[i].ckname = testgroupname;
            // this.dataList[i].laDtinprv = backdt.laDtinprv;
            // this.dataList[i].laDtfiprv = backdt.laDtfiprv;

            //自动添加到下一行
            this.addEvent(this.dataList[i]);
          }
        }
      }
    },

    //双击 下表行
    dbsubhandle({ row }) {
      this.editTestEvent(row);
    },

    //根据任务部门和工作中心，获取默认检验组
    getCkInfoByDeptWc(row) {
      //根据登录人所在部门，查询临时派工任务表中未派工任务
      this.appHttp({
        url: this.appHttp.adornAppUrl("WsProcessTemp/getCkInfoByLaid"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("ckinfo data :" + JSON.stringify(data.ckinfo));
          this.ckno = data.ckinfo.tsno;
          this.ckname = data.ckinfo.tsname;
        }
      });
    },

    //修改检验组和计划时间
    editTestEvent(row) {
      this.$nextTick(() => {
        this.$refs.edittestgroup.initSet(row);
      });
    },

    //获取检验组和计划时间返回值
    getTestEventBackdt(backdt) {
      //console.log("getTestEventBackdt backdt:" + JSON.stringify(backdt));
      if (typeof backdt != "undefined") {
        setTimeout(() => {
          var laid = backdt.laid;
          var ckname = backdt.testgroupname;
          var ckno = backdt.testgroupno;
          var laDtinprv = backdt.laDtinprv;
          var laDtfiprv = backdt.laDtfiprv;
          for (var j = 0; j < this.subdataList.length; j++) {
            if (this.subdataList[j].laid == laid) {
              this.subdataList[j].ckname = ckname;
              this.subdataList[j].tsnum = ckno;
              this.subdataList[j].stime = laDtinprv;
              this.subdataList[j].etime = laDtfiprv;
            }
          }
        }, 500);
      }

      this.getTempData();
    },

    //批量派工操作
    pg() {
      // console.log("this.pgdSelectionsId:" + this.pgdSelectionsId);
      //校验派工数据合法性
      if (this.pgdSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行派工!";
        this.$message.warning(msg);
        return;
      } else {
        var msg = "";
        //根据选择的id找到对应的行数据，先进行校验：
        this.reqlist = [];
        var valId = [];
        for (var i = 0; i < this.pgdSelectionsId.length; i++) {
          //console.log(i + ":" + JSON.stringify(this.pgdSelectionsId[i]));
          for (var j = 0; j < this.subdataList.length; j++) {
            if (this.subdataList[j].laId == this.pgdSelectionsId[i]) {
              var curTime = new Date();
              var stime = new Date(this.subdataList[j].laDtinprv);
              //根据选中行id，找到对应的行数据，校验行数据是否符合派工条件，自动筛选掉不符合条件项
              if (typeof this.subdataList[j].laDtinprv == "undefined") {
                msg += this.subdataList[j].olCodice + "计划开始时间为空，";
                continue;
              } else if (typeof this.subdataList[j].laDtfiprv == "undefined") {
                msg += this.subdataList[j].olCodice + "计划结束时间为空，";
                continue;
              } else if (typeof this.subdataList[j].wcname == "undefined") {
                msg += this.subdataList[j].olCodice + "工作中心为空，";
                continue;
              } else if (typeof this.subdataList[j].devbm == "undefined") {
                msg += this.subdataList[j].olCodice + "设备信息为空，";
                continue;
              } else if (typeof this.subdataList[j].ckname == "undefined") {
                msg += this.subdataList[j].olCodice + "检验组为空，";
                continue;
              } else if (stime.getTime() < curTime.getTime()) {
                msg +=
                  this.subdataList[j].olCodice + "计划开始时间小于当前时间，";
                continue;
              } else {
                this.reqlist.push(this.subdataList[j]);
                valId.push(this.pgdSelectionsId[i]);
              }
            }
          }
        }

        // console.log("valId:" + JSON.stringify(valId));
        if (this.reqlist.length > 0) {
          this.appHttp({
            url: this.appHttp.adornAppUrl("manuProcess/setPGById"),
            method: "put",
            data: this.appHttp.adornParams({
              idList: valId,
            }),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.$message({
                message: "已派工！",
                type: "success",
              });
              this.getDataList();

              //更新子表
              this.getTempData();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        } else {
          msg += "不能派工。";
          this.$message.warning(msg);
        }
        //console.log("reqlist:" + JSON.stringify(this.reqlist));
      }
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

    //添加到预览界面，添加到子表中
    addEvent(row) {
      // var etime;
      // //判断是否录入工作中心，设备
      // if (typeof row.clCodice == "undefined" || row.clCodice == "0") {
      //   var msg = "请选择工作中心后再添加!";
      //   this.$message.warning(msg);
      //   return;
      // }
      // if (typeof row.maCodice == "undefined" || row.maCodice == "0") {
      //   var msg = "请选择设备后再添加!";
      //   this.$message.warning(msg);
      //   return;
      // }

      // //不能重复添加
      // //console.log("this.subdataList：" + JSON.stringify(this.subdataList));
      // let item = this.subdataList.find((item) => item.laId === row.laId);
      // //console.log("item：" + item);
      // if (typeof item === "undefined" || this.subdataList.length < 1) {
      //   this.subdataList.push(row);
      // } else {
      //   var msg = "该派工任务已添加，不能重复添加。";
      //   this.$message.warning(msg);
      //   return;
      // }
      this.getTempData();

      //从当前数据中移除
      let index = this.dataList.indexOf(row);
      if (index != -1) {
        this.dataList.splice(index, 1);
      }

      if (this.dataList.length == 0) {
        this.current = this.current + 1;
        this.getDataList();
      }
    },

    //获取计划开始时间：当前时间+1小时，同一设备最后一个开始时间+1小时
    getnewStime(row, stime) {
      if (stime == undefined || stime == null) {
        stime = new Date();
      }
      var dt = new Date();
      var d_newstime = new Date(stime);
      if (d_newstime.getTime() < dt.getTime()) {
        d_newstime = dt;
      }
      var macodice = row.maCodice;
      for (var i = 0; i < this.subdataList.length; i++) {
        if (macodice === this.subdataList[i].devnum) {
          var d_stime = new Date(this.subdataList[i].laDtinprv);
          console.log("d_stime:" + this.formatData(d_stime));
          d_newstime = d_stime;
        }
      }
      d_newstime.setHours(d_newstime.getHours() + 1);
      console.log("d_newstime:" + this.formatData(d_newstime));
      //设置开始时间
      row.laDtinprv = this.formatData(d_newstime);

      var d_newetime = new Date();

      //定额工时和数量
      var degh = row.cpRaTime;
      var sl = row.laQntprv;
      if (typeof degh == "undefined") {
        degh = 0;
      } else {
        degh = degh * sl * 60;
      }
      //一天工作时间=24*60，先确定天数
      var d = parseInt(degh / 1440);
      d_newetime.setDate(d_newstime.getDate() + d);
      //剩余的分钟数
      var mins = degh % 1440;
      d_newetime.setMinutes(d_newstime.getMinutes() + mins);
      console.log("d_newetime:" + this.formatData(d_newetime));
      //设置结束时间
      row.laDtfiprv = this.formatData(d_newetime);
      //判断是否填写 检验组
      var checkgp = "";
      if (typeof row.tsnum == "undefined") {
        checkgp = "";
      } else {
        checkgp = row.tsnum;
      }

      //保存到数据库
      this.appHttp({
        url: this.appHttp.adornAppUrl("WsProcessTemp/upTimeInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.laId,
          planstime: this.formatData(d_newstime),
          planetime: this.formatData(d_newetime),
          ckno: checkgp,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getTempData();
        }
      });
    },

    //上移
    RowUp(row) {
      //console.log("上移:" + row._X_ID);
      // console.log("row:" + JSON.stringify(row));
      //console.log("subdataList:" + JSON.stringify(this.subdataList));
      var rowid = row._X_ID;
      var msg = "";
      for (var i = 0; i < this.subdataList.length; i++) {
        if (rowid === this.subdataList[i]._X_ID) {
          if (i == 0) {
            msg = "已经是第一行，不能再上移!";
            this.$message.warning(msg);
          } else {
            this.exChange(i);
            break;
          }
        }
      }

      //刷新数据
      this.$refs.pgdTable.loadData(this.subdataList);
    },

    //下移
    RowDown(row) {
      var rowid = row._X_ID;
      var msg = "";
      var rownum = 0;
      for (var i = 0; i < this.subdataList.length; i++) {
        if (rowid === this.subdataList[i]._X_ID) {
          if (i == this.subdataList.length - 1) {
            msg = "已经是最后一行，不能再下移!";
            this.$message.warning(msg);
          } else {
            this.exChange(i + 1);
            break;
          }
        }
      }

      //刷新数据
      this.$refs.pgdTable.loadData(this.subdataList);
    },

    //行互换函数
    exChange(rownum) {
      //记录排在上面的原始计划开始时间
      var oldstime = this.subdataList[rownum - 1].laDtinprv;
      //互换位置
      var exrow1 = this.subdataList[rownum - 1];
      var exrow2 = this.subdataList[rownum];
      this.subdataList[rownum - 1] = exrow2;
      this.subdataList[rownum] = exrow1;
      //如果是同一设备，则重新计算计划开始时间
      if (exrow1.devnum == exrow2.devnum) {
        //重新计算移上去行计划开始时间和计划结束时间
        this.getNewEtime(this.subdataList[rownum - 1]);

        //重新计算移下来行计划开始时间和计划结束时间
        //根据设备信息，查询已派工或开工任务的该设备占用时间
        this.getNewEtime(this.subdataList[rownum]);
      }
    },

    //根据开始时间计算结束时间
    getNewEtime(row) {
      var d_newstime = new Date(row.laDtinprv);
      var d_newetime = d_newstime;

      //定额工时和数量
      var degh = row.cpRaTime;
      var sl = row.laQntprv;
      if (typeof degh == "undefined") {
        degh = 0;
      } else {
        degh = degh * sl * 60;
      }
      //一天工作时间=24*60，先确定天数
      var d = parseInt(degh / 1440);
      d_newetime.setDate(d_newetime.getDate() + d);
      //剩余的分钟数
      var mins = degh % 1440;
      d_newetime.setMinutes(d_newetime.getMinutes() + mins);

      //设置结束时间
      row.laDtfiprv = this.formatData(d_newetime);
      //判断是否填写 检验组
      var checkgp = "";
      if (typeof row.tsnum == "undefined") {
        checkgp = "";
      } else {
        checkgp = row.tsnum;
      }

      //保存到数据库
      this.appHttp({
        url: this.appHttp.adornAppUrl("WsProcessTemp/upTimeInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.laId,
          planstime: this.formatData(d_newstime),
          planetime: this.formatData(d_newetime),
          ckno: checkgp,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getTempData();
        }
      });
    },

    //移除
    removed(row) {
      //记录设备编码和计划开始时间
      var macodice = row.devnum;
      var oldstime = row.stime;

      let index = this.subdataList.indexOf(row);
      if (index != -1) {
        this.subdataList.splice(index, 1);
      }
      //  去掉当前行的计划时间
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuProcess/removeTimeByid"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
        }
      });

      //当前行后面的任务如有同设备，则重算计划时间
      if (index < this.subdataList.length) {
        for (var i = index; i < this.subdataList.length; i++) {
          if (macodice == this.subdataList[i].devnum) {
            this.getnewStime(this.subdataList[i], oldstime);
            oldstime = this.formatData(this.subdataList[i].laDtinprv);
          }
        }
      }
      this.getDataList();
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
