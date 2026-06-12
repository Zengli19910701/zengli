<template>
  <article>
    <!-- 弹窗-->
    <single-page>
      <div slot="header" style="padding-top: 16px;" class="plist">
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
              <el-form-item label="外协单号" prop="dh">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.dh"
                  
                  placeholder="输入外协单号"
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
      >
        <vxe-table-column
          title="单据状态"
          field="status"
          align="center"
          min-width="6%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status === '0'" effect="dark">保存</el-tag>
            <el-tag v-if="scope.row.status === '1'" effect="dark">提交</el-tag>
            <el-tag v-if="scope.row.status === '2'" effect="dark" type="success"
              >审核</el-tag
            ><el-tag v-if="scope.row.status === '3'" effect="dark" type="danger"
              >关闭</el-tag
            >
            <el-tag v-if="scope.row.status === '4'" effect="dark">出厂</el-tag>
            <el-tag v-if="scope.row.status === '5'" effect="dark">回厂</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="外协单号"
          field="wxnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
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
          title="工号名称"
          field="projectname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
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
        />
        <vxe-table-column
          title="工序名称"
          field="bpname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="订单批次号"
          field="smnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="12%"
        />
       
     
        <vxe-table-column
          title="外协类型"
          field="wxlx"
          align="center"
          min-width="6%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.wxlx === '1'" effect="dark" type="success"
              >工艺指定</el-tag
            >
            <el-tag v-if="scope.row.wxlx === '3'" effect="dark"
              >临时外协</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="原部门"
          field="deptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="原工作中心"
          field="wcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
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
          :show-overflow-tooltip="true"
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
          min-width="7%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="定额单件工时"
          field="workhour"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="数量"
          field="outqty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="审核人"
          field="auditername"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          v-if="false"
        />
        <vxe-table-column
          title="审核时间"
          field="auditdate"
          align="center"
          :show-overflow-tooltip="true"
          min-width="7%"
          :formatter="FormData"
          v-if="false"
        />
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="160"
          title="操  作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-circle-check"
              label="撤 销"
              @click="callBackOne(scope.row)"
              :disabled="
                scope.row.istatus != '1' || usernum != scope.row.creater
              "
              >撤 销
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-circle-check"
              label="传递ERP"
              @click="sendERP(scope.row)"
              :disabled="
                scope.row.istatus != '1' || usernum != scope.row.creater
              "
              >传递ERP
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
    </single-page>
  </article>
</template>

<script>
export default {
  name: "WXList",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 15,
      total: 0,
      wcparalist: [],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      sesrchParas: {
        proname: "",
        olcodice: "",
        arcodiec: "",
        ardesc: "",
        wcno: "",
        sta: "",
        dh: "",
      },
      usernum: "",
    };
  },

  created() {
    //console.log("created");
    //this.getDataList();
    this.getWcList();
    var userInfo = JSON.parse(sessionStorage.getItem("userInfo"));

    this.usernum = userInfo.user.userName;
    //console.log("usernum" + JSON.stringify(this.usernum));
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

    refresh() {
      this.sesrchParas.proname = "";
      this.sesrchParas.olcodice = "";
      this.sesrchParas.arcodiec = "";
      this.sesrchParas.ardesc = "";
      this.sesrchParas.wcno = "";
      this.sesrchParas.sta = "";
      this.sesrchParas.dh = "";
      this.getDataList();
    },

    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },
    //获取当前登录部门的工作中心信息
    getWcList() {
      //获取工作中心下的设备信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("basWorkcenter/getWcByCurrentUser"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.wcparalist = data.instance;
        }
      });
    },

    getDataList() {
      this.dataList = [];
      this.sesrchParas.proname = this.sesrchParas.proname.replace(/\s*/g, "");
      this.sesrchParas.olcodice = this.sesrchParas.olcodice.replace(/\s*/g, "");
      this.sesrchParas.arcodiec = this.sesrchParas.arcodiec.replace(/\s*/g, "");
      this.sesrchParas.ardesc = this.sesrchParas.ardesc.replace(/\s*/g, "");
      this.sesrchParas.dh = this.sesrchParas.dh.replace(/\s*/g, "");
      var searchjson = JSON.stringify(this.sesrchParas);
      //获取任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuNX/WXlist"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: searchjson,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log(JSON.stringify(data.page.records));
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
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
    //table显示时，格式化时间类型
    FormData({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var dt = new Date(cellValue);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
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
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d;
      }
    },

    //批量撤销
    callBackList() {
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行撤销!";
        this.$message.error(msg);
        return;
      }
      this.$confirm("操作后不可恢复，是否确认撤销？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuNX/setWXcallBackList"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: this.dataListSelectionsId,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: "已撤销！",
              type: "success",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },

    //单个撤销
    callBackOne(row) {
      var ids = '["' + row.id + '"]';
      this.$confirm("操作后不可恢复，是否确认撤销？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuNX/setWXcallBackList"),
          method: "get",
          params: this.appHttp.adornParams({
            id: row.id,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: "已撤销！",
              type: "success",
            });
            let index = this.dataList.indexOf(row);
            if (index != -1) {
              this.dataList.splice(index, 1);
            }
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },

    //申请调用接口，将审核后的信息发送到ERP
    sendERP(row) {
      //获取工作中心下的设备信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuNX/wxSendToERP"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.id,
        }),
      }).then(({ data }) => {
        this.$message.info(data.msg);
        this.getDataList();
      });
    },
  },
};
</script>
