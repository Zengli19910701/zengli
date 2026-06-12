<template>
  <article>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                  placeholder="请输入工号编码/订单号进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="margin-right: 10px; width: 80%"
                >
                  <el-button
                    slot="append"
                    icon="el-icon-search"
                    @click="getDataList"
                  ></el-button>
                </el-input>
                <el-button-group>
                  <el-tooltip
                    class="item"
                    content="重置刷新"
                    placement="top-start"
                    effect="light"
                  >
                    <el-button
                      class="reset-btn"
                      type="media"
                      size="small"
                      icon="el-icon-refresh"
                      @click="refresh()"
                    >
                    </el-button>
                  </el-tooltip>
                </el-button-group>
              </el-col>
            </el-row>
          </template>
          <!-- <template v-slot:tools>
            <el-button round plain type="primary" @click="pg()"
              >派 工</el-button
            >
            <el-button round plain type="primary" @click="reqNX()"
              >申请内协</el-button
            ><el-button round plain type="primary" @click="reqWX()"
              >申请外协</el-button
            ><el-button round plain type="primary" @click="rollBack()"
              >回 滚</el-button
            ><el-button
              round
              plain
              type="primary"
              @click="toDoneList()"
              style="margin-right: 12px"
              >强制完工</el-button
            >
          </template> -->
        </vxe-toolbar>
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
        ref="pgTable"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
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
          min-width="4%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.laStatus === '05'" effect="dark"
              >未计划</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '10'" effect="dark"
              >已计划</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '15'" effect="dark"
              >已派工</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '20'" effect="dark"
              >已领取</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '23'" effect="dark"
              >暂停</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '25'" effect="dark"
              >加工开始</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '30'" effect="dark"
              >提交首检</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '35'" effect="dark"
              >首检不通过</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '40'" effect="dark"
              >首检通过</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '45'" effect="dark"
              >提交专检</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '48'" effect="dark"
              >正在专检</el-tag
            >
            <el-tag v-if="scope.row.laStatus === '50'" effect="dark"
              >任务完成</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="工序名称"
          field="opname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="订单号"
          field="olCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        />
        <vxe-table-column
          title="项目名称"
          field="projectname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        />
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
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
          :edit-render="{
            name: '$input',
            props: { type: 'datetime' },
          }"
        />
        <vxe-table-column
          title="计划结束时间"
          field="laDtfiprv"
          align="center"
          min-width="9%"
          :formatter="FormData"
          sortable
          :edit-render="{
            name: '$input',
            props: { type: 'datetime' },
          }"
        />
        <vxe-table-column
          title="工作中心"
          field="clCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
          :edit-render="{
            name: 'select',
            options: wclist,
            optionProps: { value: 'wcno', label: 'wcname' },
          }"
        />
        <vxe-table-column
          title="设备编号"
          field="maCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :edit-render="{
            name: 'select',
            options: devlist,
            optionProps: { value: 'devnum', label: 'devname' },
          }"
        />
        <vxe-table-column
          title="检验组"
          field="checkGroup"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :edit-render="{
            name: 'select',
            options: cklist,
            optionProps: { value: 'testgroupno', label: 'testgroupname' },
          }"
        />
        <vxe-table-column
          title="定额单件工时"
          field="cpRaTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="数量"
          field="laQntprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="备注"
          field="bz"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
          :edit-render="{
            name: 'input',
          }"
        />
        <!-- <vxe-table-column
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
              icon="el-icon-full-screen"
              label="生成二维码"
              @click="getQRcode(scope.row)"
              >生成二维码
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-finished"
              label="生成二维码"
              @click="toDone(scope.row)"
              >强制完工
            </el-button>
          </template>
        </vxe-table-column> -->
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
// import QRcode from "../../../superTools/qrcode/qrcode";

export default {
  name: "ManuProcess",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 18,
      total: 0,
      onedit: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      devlist: [],
      wclist: [],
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
    };
  },
  components: {
    // QRcode,
  },

  created() {
    //console.log("created");
    this.getDataList();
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
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].gxseq);
      }
    },
    refresh() {
      this.search = "";
      this.getDataList();
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.dataListSelectionsId = [];
      //获取任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ApsManuProcess"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("length :" + JSON.stringify(data.page.records.length));
          if (data.page !== undefined && data.page.records.length > 0) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            this.deptcode = data.page.records[0].dept;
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
    // //生成二维码
    // getQRcode(row) {
    //   //console.log(JSON.stringify("row:" + row.id));
    //   var tagstr = "生产订单：" + row.smnum;
    //   var qcstr = "smnum:" + row.smnum + ",proname:" + row.projectname;
    //   this.$nextTick(() => {
    //     this.$refs.qrcode.getQRcodes(row.smnum, tagstr, qcstr);
    //   });
    // },

    //派工操作
    pg() {
      //console.log("this.deptcode:" + this.deptcode);
      //校验派工数据合法性
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行派工!";
        this.$message.error(msg);
        return;
      } else {
        //根据选择的id找到对应的行数据，先进行校验：
        this.reqlist = [];
        var valId = [];
        for (var i = 0; i < this.dataListSelectionsId.length; i++) {
          //console.log(i + ":" + JSON.stringify(this.dataListSelectionsId[i]));
          for (var j = 0; j < this.dataList.length; j++) {
            if (this.dataList[j].id == this.dataListSelectionsId[i]) {
              //根据选中行id，找到对应的行数据，校验行数据是否符合派工条件，自动筛选掉不符合条件项
              if (typeof this.dataList[j].planstime == "undefined") {
                continue;
              } else if (typeof this.dataList[j].planetime == "undefined") {
                continue;
              } else if (typeof this.dataList[j].wcnum == "undefined") {
                continue;
              } else if (typeof this.dataList[j].devid == "undefined") {
                continue;
              } else if (typeof this.dataList[j].checkgroup == "undefined") {
                continue;
              } else {
                this.reqlist.push(this.dataList[j]);
                valId.push(this.dataListSelectionsId[i]);
              }
            }
          }
        }

        //部门编码为00400,01600，直接派工
        console.log("valId:" + JSON.stringify(valId));
        if (this.reqlist.length > 0) {
          if (
            this.deptcode.includes("00400") ||
            this.deptcode.includes("01600")
          ) {
            this.appHttp({
              url: this.appHttp.adornAppUrl("/manuProcess/setPGById"),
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
              } else {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message.error(data.msg);
              }
            });
          } else {
            this.appHttp({
              url: this.appHttp.adornAppUrl("/manuProcess/getPGRequestNo"),
              method: "get",
            }).then(({ data }) => {
              if (data && data.code === 40000) {
                this.pgnum = data.pgNum;
                this.dept = data.dept;
                this.deptcode = data.deptcode;
                this.$nextTick(() => {
                  this.$refs.addPGRequest.initSet(
                    this.pgnum,
                    this.dept,
                    this.deptcode,
                    this.reqlist
                  );
                });
              } else {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message.error(data.msg);
              }
            });
          }
        }
        //console.log("reqlist:" + JSON.stringify(this.reqlist));
      }
    },
    //修改结束，保存数据
    savePG({ row }) {
      this.onedit = true;
      var pgsta = row.pgstatus;
      var dev_name = "";
      var degh = row.desinglehour;
      if (typeof degh == "undefined") {
        degh = 0;
      } else {
        degh = degh * 60;
      }
      for (var i in this.devlist) {
        if (this.devlist[i].devnum.includes(row.devid)) {
          dev_name = this.devlist[i].devname;
        }
      }
      var curTime = new Date();
      var dt = this.formatData(curTime);
      var stime = this.formatData(row.planstime);
      var etime = this.formatData(row.planetime);
      var diff = (new Date(row.planstime) - new Date()) / (1000 * 3600 * 24);

      //判断修改的是哪一个字段 计划开始时间
      if (row.planstime != this.oldstime) {
        if (stime < dt) {
          var msg = "计划开始时间不能小于当前时间!";
          this.$message.error(msg);
          row.planstime = this.formatData(curTime);
          row.planetime = this.formatData(
            curTime.setMinutes(curTime.getMinutes() + degh)
          );
        } else if (pgsta > 15 && pgsta < 45 && diff > 7) {
          var msg = "任务已领取,计划开始时间应在7天之内!";
          this.$message.error(msg);
          row.planstime = this.oldstime;
        } else {
          var st = new Date(row.planstime);
          row.planetime = this.formatData(
            st.setMinutes(st.getMinutes() + degh)
          );
        }
      } else if (row.planetime != this.oldetime) {
        if (stime > etime) {
          var msg = "计划结束时间不能早于计划开始时间!";
          this.$message.error(msg);
          //row.planstime = this.oldstime;
          var st = row.planstime;
          row.planetime = this.formatData(
            st.setMinutes(st.getMinutes() + degh)
          );
        }
      }

      //判断是否录入工作中心，设备，检验组
      if (typeof row.wcnum == "undefined" || row.wcnum == "0") {
        var msg = "请选择工作中心!";
        this.$message.error(msg);
        return;
      }
      if (typeof row.devid == "undefined" || row.devid == "0") {
        var msg = "请选择设备!";
        this.$message.error(msg);
        return;
      }
      if (typeof row.checkgroup == "undefined" || row.checkgroup == "0") {
        var msg = "请选择检验组!";
        this.$message.error(msg);
        return;
      }
      if (typeof row.remarks == "undefined") {
        row.remarks = ".";
      }

      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess/upInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.id,
          devid: row.devid,
          devname: dev_name,
          planstime: row.planstime,
          planetime: row.planetime,
          wcno: row.wcnum,
          ckno: row.checkgroup,
          remark: row.remarks,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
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

    //监听单元格编辑时间
    editActivedEvent({ row, column }) {
      if (typeof column.title === "undefined") return;
      //console.log("打开行：" + row.id + "，列：" + column.title + "，" );
      this.oldstime = row.planstime;
      this.oldetime = row.planetime;
      var pgsta = row.pgstatus;
      if (column.title.includes("设备编号")) {
        if (pgsta > 10) {
          var msg = "任务已锁定，不允许修改设备!";
          this.$message.error(msg);
          return;
        }
        this.devlist = [];
        //获取工作中心下的设备信息
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuProcess/devInfoByWC"),
          method: "get",
          params: this.appHttp.adornParams({
            wcnum: row.wcnum,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            //console.log("data.devlist:" + JSON.stringify(data.devlist.length));
            var dev = {
              devnum: "0",
              devname: "---请选择---",
            };
            this.devlist.push(dev);
            this.devlist = this.devlist.concat(data.devlist);
            //console.log("this.devlist:" + JSON.stringify(this.devlist));
          }
        });
      } else if (
        column.title.includes("计划开始时间") ||
        column.title.includes("计划结束时间")
      ) {
        if (pgsta > 40) {
          var msg = "任务已经提交专检，不允许修改计划时间!";
          this.$message.error(msg);
          return;
        }
      } else if (column.title.includes("工作中心")) {
        if (pgsta > 10) {
          var msg = "任务已锁定，不允许修改工作中心!";
          this.$message.error(msg);
          return;
        }
        this.wclist = [];
        //获取工作中心下的设备信息
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuProcess/wcInfoByDept"),
          method: "get",
          params: this.appHttp.adornParams({
            deptnum: row.dept,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            //console.log(JSON.stringify(data.devlist));
            var wc = {
              wcno: "0",
              wcname: "---请选择---",
            };
            this.wclist.push(wc);
            this.wclist = this.wclist.concat(data.wcList);
          }
        });
      } else if (column.title.includes("检验组")) {
        if (pgsta > 10) {
          var msg = "任务已锁定，不允许修改检验组!";
          this.$message.error(msg);
          return;
        }
        //获取工作中心下的设备信息
        this.cklist == [];
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuProcess/ckInfo"),
          method: "get",
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            var ck = {
              testgroupno: "0",
              testgroupname: "---请选择---",
            };
            this.cklist.push(ck);
            this.cklist = this.cklist.concat(data.ckList);
          }
        });
      }
    },

    //回滚
    rollBack() {
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行回滚!";
        this.$message.error(msg);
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
            this.$message({
              message: "已回滚！",
              type: "success",
            });
            this.getDataList();
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },

    //批量强制完工
    toDoneList() {
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行强制完工!";
        this.$message.error(msg);
        return;
      }
      this.$confirm("操作后不可恢复，是否确认强制完工？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuProcess/setDoneList"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: this.dataListSelectionsId,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: "已强制完工！",
              type: "success",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },

    //单个强制完工
    toDone(row) {
      var ids = '["' + row.id + '"]';
      this.$confirm("操作后不可恢复，是否确认强制完工？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuProcess/setDoneList"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: ids,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: "已强制完工！",
              type: "success",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },

    //内协申请
    reqNX() {
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行内协申请!";
        this.$message.error(msg);
        return;
      }

      //只有派工状态为未计划和已计划的才可以协作
      this.reqlist = [];
      var arr = "" + this.dataListSelectionsId;
      arr = arr.split(",");
      //console.log("选择内协的单据id：" + arr);
      for (var i in arr) {
        // console.log("选择内协的单据id：" + arr[i]);
        for (var j = 0; j < this.dataList.length; j++) {
          if (
            this.dataList[j].id === arr[i] &&
            (this.dataList[j].pgstatus == "5" ||
              this.dataList[j].pgstatus == "10")
          ) {
            this.reqlist.push(this.dataList[j]);
          }
        }
      }

      //console.log("选择内协的单据：" + JSON.stringify(this.reqlist));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess/getNxRequestNo"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.nxreqnum = data.reqNum;
          this.dept = data.dept;
          this.deptcode = data.deptcode;
          this.$nextTick(() => {
            this.$refs.addNxRequest.initSet(
              this.nxreqnum,
              this.dept,
              this.deptcode,
              this.reqlist
            );
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    //外协申请
    reqWX() {
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行外协申请!";
        this.$message.error(msg);
        return;
      }
      //只有派工状态为未计划和已计划的才可以协作
      this.reqlist = [];
      var arr = "" + this.dataListSelectionsId;
      arr = arr.split(",");
      //console.log("选择内协的单据id：" + arr);
      for (var i in arr) {
        // console.log("选择内协的单据id：" + arr[i]);
        for (var j = 0; j < this.dataList.length; j++) {
          if (
            this.dataList[j].id === arr[i] &&
            (this.dataList[j].pgstatus == "5" ||
              this.dataList[j].pgstatus == "10") &&
            (this.dataList[j].notes == null ||
              this.dataList[j].notes == "" ||
              !this.dataList[j].notes.includes("协"))
          ) {
            this.reqlist.push(this.dataList[j]);
          }
        }
      }

      //console.log("选择外协的单据：" + JSON.stringify(this.reqlist));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess/getWxRequestNo"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log(JSON.stringify(data));
          this.wxreqnum = data.reqNum;
          this.dept = data.dept;
          this.deptcode = data.deptcode;
          //console.log("this.nxreqnum :" + this.nxreqnum);
          //console.log("this.dataList:" + JSON.stringify(this.dataList));
          this.$nextTick(() => {
            this.$refs.addWxRequest.initSet(
              this.wxreqnum,
              this.dept,
              this.deptcode,
              this.reqlist
            );
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
  },
};
</script>
