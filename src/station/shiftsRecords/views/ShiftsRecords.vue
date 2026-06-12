<template>
  <div class="split-pane">
    <!-- <add-shifts ref="addShifts" @refreshDataList="getDataList"></add-shifts> -->
    <split-pane :default-percent="45" :min-percent="45" split="horizontal">
      <template slot="paneL">
        <br />
        <div class="bac">
          <br />
          <h2>&nbsp;&nbsp;&nbsp;交接班</h2>
          <br />
          <vxe-table
            style="margin-left: 1%; margin-right: 4%"
            align="center"
            size="mini"
            show-overflow
            export-config
            highlight-current-row
            highlight-current-column
            resizable
            row-key
            border
            :loading="dataListLoading"
            :data="dataList"
            :edit-config="{ trigger: 'click', mode: 'row' }"
          >
            <vxe-table-column
              type="seq"
              align="center"
              title="序号"
              width="80"
            ></vxe-table-column>
            <vxe-table-column align="center" title="班次" width="300">
              <template slot-scope="scope">
                <el-radio-group v-model="scope.row.radio" size="small">
                  <el-radio :label="0">白班</el-radio>
                  <el-radio :label="1">中班</el-radio>
                  <el-radio :label="2">夜班</el-radio>
                </el-radio-group>
              </template>
            </vxe-table-column>
            <vxe-table-column
              title="设备编号"
              field="maCodice"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              title="gfId"
              field="gfId"
              :visible="false"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              title="设备"
              field="maDesmac"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              header-align="center"
              align="center"
              title="快速上班"
            >
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="primary"
                  title="快速上班"
                  :disabled="scope.row.isPask == 1"
                  @click="timeBegin(scope.row)"
                  >交接上班
                </el-button>
              </template>
            </vxe-table-column>
            <vxe-table-column
              title="上班时间"
              field="timeBegin"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              header-align="center"
              align="center"
              title="快速下班"
            >
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  title="快速下班"
                  type="primary"
                  :disabled="scope.row.isPask == 0"
                  @click="timeEnd(scope.row)"
                  >交接下班
                </el-button>
              </template>
            </vxe-table-column>
            <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              title="操 作"
            >
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="text"
                  title="填报"
                  icon="el-icon-edit"
                  @click="addNew(scope.row)"
                  >填报
                </el-button>
              </template>
            </vxe-table-column>
          </vxe-table>
          <vxe-pager
            style="margin-left: 1%; margin-right: 4%"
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
      </template>
      <template slot="paneR">
        <br />
        <div class="bac">
          <br />
          <h2>&nbsp;&nbsp;&nbsp;交接班记录</h2>
          <br />
          <vxe-table
            style="margin-left: 1%; margin-right: 4%"
            align="center"
            size="mini"
            show-overflow
            export-config
            highlight-current-row
            highlight-current-column
            resizable
            row-key
            border
            :loading="dataListLoading"
            :data="dataList1"
            :edit-config="{ trigger: 'click', mode: 'row' }"
          >
            <vxe-table-column
              type="seq"
              align="center"
              title="序号"
              width="80"
            ></vxe-table-column>
            <vxe-table-column
              title="maCodice"
              field="maCodice"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              title="班次"
              field="grouptype"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              title="交接上班人"
              field="diNominaStart"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              title="交接下班人"
              field="diNominaEnd"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              title="设备"
              field="maDesmac"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              title="是否强制下班"
              field="isPack"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              title="交接上班时间"
              field="timeBegin"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              title="交接下班时间"
              field="timeEnd"
              :show-overflow-tooltip="true"
            >
            </vxe-table-column>
            <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              title="操作"
            >
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="text"
                  title="查看"
                  icon="el-icon-view"
                  @click="queNew(scope.row)"
                  >查看
                </el-button>
              </template>
            </vxe-table-column>
          </vxe-table>
        </div>
      </template>
    </split-pane>
  </div>
</template>


<script>
import splitPane from "vue-splitpane";
import addShifts from "../components/ShiftsRecordsAdd";
import Utils from "@/utils.js";

export default {
  name: "ShiftsRecords",
  inject: ["reload"],
  data() {
    return {
      //填报保存按钮是否生效
      tinbao: true,
      dataList1: [],
      dataList: [],
      dataListLoading: false,
      pageIndex: 0,
      current: 1,
      size: 5,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
    };
  },
  components: {
    splitPane,
    addShifts,
  },
  created() {
    this.getDataList();
    //this.getDataList1();
    var that = this;
    Utils.$on("ShiftsRecords", function () {
      that.getDataList();
    });
  },
  mounted() {},
  destroyed() {
    Utils.$off("ShiftsRecords");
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
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ShiftsRecords"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          userName: this.userInfo.user.userName,
          pageIndex: this.pageIndex,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList = data.map.allInfoList.records;
            this.total = data.map.allInfoList.total;
            // this.dataList = data.map.allInfoList;
            this.dataList1 = data.map.allInfoList2;
            console.log("this.dataList:" + JSON.stringify(this.dataList));
            console.log("this.dataList1:" + JSON.stringify(this.dataList1));
          } else {
            this.dataList = [];
            this.dataList1 = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
          this.dataList1 = [];
          this.total = 0;
        }
        this.dataListLoading = false;
      });
    },

    timeBegin(row) {
      //console.log("123456paramss" + JSON.stringify(this.paramss));
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ShiftsRecords/timeBegin"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss: JSON.stringify(this.paramss),
          userName: this.userInfo.user.userName,
          maCodice: row.maCodice,
          radio: row.radio,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          alert(data.info);
        }
      });
    },

    timeEnd(row) {
      //console.log("123456paramss" + JSON.stringify(this.paramss));
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ShiftsRecords/timeEnd"),
        method: "get",
        params: this.appHttp.adornParams({
          gfId: row.gfId,
          userName: this.userInfo.user.userName,
          // radio: row.radio,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          alert(data.info);
        }
      });
    },

    addNew(row) {
      console.log("111@@@11", row.maCodice);

      this.data.title = "设备记录交接表";
      this.data.path = row.maCodice + "3";
      this.data.name = row.maCodice + "3";
      this.data.url = "station/shiftsRecords/components/ShiftsRecordsAdd";
      this.$router.createDynamicRoute(
        this.data,
        { id: row.maCodice, radio: row.radio, tinbao: false },
        true
      );
      console.log("111radio", row.radio);
    },

    queNew(row) {
      this.data.title = "设备记录交接表";
      this.data.path = row.maCodice + "9";
      this.data.name = row.maCodice + "9";
      this.data.url = "station/shiftsRecords/components/ShiftsRecordsAdd";
      this.$router.createDynamicRoute(
        this.data,
        { id: row.maCodice, radio: row.radio, tinbao: true },
        true
      );
      console.log("111radio", row.radio);
    },
  },
};
</script>

<style>
.bac {
  background-color: white;
  height: 95%;
  width: 100%;
  margin-left: 1%;
}
</style>