<template>
  <article>
    <!-- 弹窗-->
    <add-wx-time ref="addwxtime" @refresh="getBackSet"></add-wx-time>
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
                  
                  placeholder="输入工号名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="订单编号" prop="olcodice">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.olcodice"
                  
                  placeholder="输入订单编号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件图号" prop="arcodiec">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.arcodiec"
                  
                  placeholder="输入零件图号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称" prop="ardesc">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.ardesc"
                  
                  placeholder="输入零件名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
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
                    v-for="item in wcparalist"
                    :key="item.wcno"
                    :label="item.wcname"
                    :value="item.wcno"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="任务状态" prop="sta">
                <el-select
                  v-model="sesrchParas.sta"
                  clearable
                  filterable
                  default-first-option
                  placeholder="选择物料类别"
                  size="small"
                  
                >
                  <el-option label="未计划" value="05"></el-option>
                  <el-option label="已计划" value="10"></el-option>
                  <el-option label="已派工" value="15"></el-option>
                </el-select>
              </el-form-item>
              <el-button
                round
            
                type="primary"
                @click="queryData"
                style="background-color:#409Eff;color:#fff;margin-left:40px"
                icon="el-icon-search"
                >查 询</el-button
              >
            </div>
          </div>
        </el-form>
      </div>
      <div slot="body">
        <vxe-table
          slot="body"
          align="center"
          size="small"
          show-overflow
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
          ref="pgTable"
          @cell-dblclick="dbhandle"
          :checkbox-config="{ trigger: 'row' }"
        >
          <vxe-table-column
            title="任务状态"
            field="laStatus"
            align="center"
            min-width="8%"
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
            v-if="false"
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
                label="添加"
                @click="editWxTimeEvent(scope.row)"
                >添加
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
              @click="plWX()"
              style="margin-right: 35px"
              >批量外协</el-button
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
        @checkbox-change="selChanged"
        @checkbox-all="selChanged"
      >
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="任务状态"
          field="laStatus"
          align="center"
          min-width="8%"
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
          field="smnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="7%"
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
          title="数量"
          field="outqty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="定额单件工时"
          field="workhour"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="计划出厂时间"
          field="preoutdate"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="计划回厂时间"
          field="prebackdate"
          align="center"
          min-width="8%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="申请人"
          field="creatername"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="申请时间"
          field="createtime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :formatter="FormData"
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
import addWxTime from "../components/addWxTime";

export default {
  name: "ManuProcessWx",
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
      devlist: [],
      wclist: [],
      wcparalist: [],
      cklist: [],
      oldstime: "",
      oldetime: "",
      pgnum: "",
      nxreqnum: "",
      wxreqnum: "",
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
      },
    };
  },
  components: {
    addWxTime,
  },

  // created() {
  //   //console.log("created");
  //   this.getDataList();
  //   this.getTempData();
  // },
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

    //派工单子表多选
    selChanged(val) {
      this.pgdSelectionsId = [];
      for (let i = 0; i < val.records.length; i++) {
        this.pgdSelectionsId.push(val.records[i].id);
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

    //获取派工数据
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.dataListSelectionsId = [];
      this.sesrchParas.proname = this.sesrchParas.proname.replace(/\s*/g, "");
      this.sesrchParas.olcodice = this.sesrchParas.olcodice.replace(/\s*/g, "");
      this.sesrchParas.arcodiec = this.sesrchParas.arcodiec.replace(/\s*/g, "");
      this.sesrchParas.ardesc = this.sesrchParas.ardesc.replace(/\s*/g, "");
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
          // console.log(
          //   "data.page.records :" + JSON.stringify(data.page.records)
          // );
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

    //获取临时内协表数据
    getTempData() {
      //根据登录人所在部门，查询临时外协表中未内协任务
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuNX/tempWXlist"),
        method: "get",
        params: this.appHttp.adornParams({
          typ: "3",
        }),
      }).then(({ data }) => {
        console.log("WsProcessTemp data :" + JSON.stringify(data));
        if (data && data.code === 40000) {
          this.subdataList = data.instance;
        }
      });
    },

    //双击 上表行
    dbhandle({ row }) {
      this.editWxTimeEvent(row);
    },

    //设置协作部门和工作中心
    editWxTimeEvent(row) {
      this.$nextTick(() => {
        this.$refs.addwxtime.initSet(row, 3);
      });
    },
    //回调
    getBackSet(rrow) {
      //从当前数据中移除
      let index = this.dataList.indexOf(rrow);
      if (index != -1) {
        this.dataList.splice(index, 1);
      }
      this.getTempData();
    },
    //批量外协
    plWX() {
      //console.log("this.deptcode:" + this.deptcode);
      //校验派工数据合法性
      if (this.pgdSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行外协!";
        this.$message.warning(msg);
        return;
      } else {
        this.appHttp({
          url: this.appHttp.adornAppUrl("manuNX/setWXByIds"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: this.pgdSelectionsId,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.$message({
              message: "已发起外协申请！",
              type: "success",
            });
            //this.getDataList();
            //子表剔除已派工任务
            for (var k = 0; k < this.pgdSelectionsId.length; k++) {
              this.subdataList = this.subdataList.filter(
                (item) => item.id !== this.pgdSelectionsId[k]
              );
            }
            //更新子表
            this.getTempData();
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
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
        return y + "-" + m + "-" + d;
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

    //移除
    removed(row) {
      //从内协临时表去掉当前行
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuNX/setWXcallBackList"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message.success("移除成功。");
          let index = this.subdataList.indexOf(row);
          if (index != -1) {
            this.subdataList.splice(index, 1);
          }
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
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
