<template>
  <!-- NH418历史数据信息-->
  <article>
    <!-- 弹窗，新增/修改-->
    <single-page footer>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <div class="block">
              <el-date-picker
                v-model="value2"
                type="daterange"
                align="right"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :style="{ width: '400px' }"
                :picker-options="pickerOptions"
              >
              </el-date-picker>
              <el-button
                type="primary"
                icon="el-icon-search"
                style="margin-left: 40px"
                @click="search()"
                >搜索</el-button
              >
              <el-button
                type="primary"
                icon="el-icon-refresh"
                style="margin-left: 20px"
                @click="refresh()"
                >重置</el-button
              >
            </div>
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table
        slot="body"
        align="center"
        size="small"
        show-overflow
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataList"
        show-footer
      >
        <vxe-table-column field="id" v-if="false"> </vxe-table-column>
        <vxe-table-column
          field="ts"
          align="center"
          title="时间"
          :show-overflow-tooltip="true"
          :formatter="formatDate"
          fixed="left"
          width="160px"
        >
        </vxe-table-column>

        <vxe-table-column
          field="cargolevel1p"
          align="center"
          title="COT1P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu1p"
          align="center"
          title="COT1P温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure1p"
          align="center"
          title="COT1P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevel1s"
          align="center"
          title="COT1S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu1s"
          align="center"
          title="COT1S温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure1s"
          align="center"
          title="COT1S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevel2p"
          align="center"
          title="COT2P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu2p"
          align="center"
          title="COT2P温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure2p"
          align="center"
          title="COT2P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevel2s"
          align="center"
          title="COT2S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu2s"
          align="center"
          title="COT2S温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure2s"
          align="center"
          title="COT2S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevel3p"
          align="center"
          title="COT3P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu3p"
          align="center"
          title="COT3P温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure3p"
          align="center"
          title="COT3P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevel3s"
          align="center"
          title="COT3S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu3s"
          align="center"
          title="COT3S温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure3s"
          align="center"
          title="COT3S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevel4p"
          align="center"
          title="COT4P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu4p"
          align="center"
          title="COT4P温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure4p"
          align="center"
          title="COT4P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevel4s"
          align="center"
          title="COT4S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu4s"
          align="center"
          title="COT4S温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure4s"
          align="center"
          title="COT4S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevel5p"
          align="center"
          title="COT5P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu5p"
          align="center"
          title="COT5P温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure5p"
          align="center"
          title="COT5P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevel5s"
          align="center"
          title="COT5S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendu5s"
          align="center"
          title="COT5S温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressure5s"
          align="center"
          title="COT5S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cargolevelsot"
          align="center"
          title="SLOPP液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="wendusot"
          align="center"
          title="SLOPP温度"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cargopressuresot"
          align="center"
          title="SLOPP压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="gaowei1p"
          align="center"
          title="COT1P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei1p == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei1p == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaowei1s"
          align="center"
          title="COT1S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei1s == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei1s == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaowei2p"
          align="center"
          title="COT2P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei2p == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei2p == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaowei2s"
          align="center"
          title="COT2S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei2s == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei2s == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="gaowei3p"
          align="center"
          title="COT3P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei3p == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei3p == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaowei3s"
          align="center"
          title="COT3S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei3s == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei3s == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaowei4p"
          align="center"
          title="COT4P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei4p == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei4p == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaowei4s"
          align="center"
          title="COT4S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei4s == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei4s == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="gaowei5p"
          align="center"
          title="COT5P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei5p == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei5p == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaowei5s"
          align="center"
          title="COT5S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaowei5s == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaowei5s == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaoweisot"
          align="center"
          title="SLOPP高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.gaoweisot == 1" type="danger" effect="dark"
              >报警</el-tag
            >
            <el-tag v-if="scope.row.gaoweisot == 0" type="primary" effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="gaogaowei1p"
          align="center"
          title="COT1P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei1p == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei1p == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaogaowei1s"
          align="center"
          title="COT1S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei1s == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei1s == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaogaowei2p"
          align="center"
          title="COT2P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei2p == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei2p == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaogaowei2s"
          align="center"
          title="COT2S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei2s == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei2s == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="gaogaowei3p"
          align="center"
          title="COT3P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei3p == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei3p == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaogaowei3s"
          align="center"
          title="COT3S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei3s == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei3s == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaogaowei4p"
          align="center"
          title="COT4P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei4p == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei4p == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaogaowei4s"
          align="center"
          title="COT4S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei4s == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei4s == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="gaogaowei5p"
          align="center"
          title="COT5P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei5p == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei5p == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaogaowei5s"
          align="center"
          title="COT5S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaowei5s == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaowei5s == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="gaogaoweisot"
          align="center"
          title="SLOPP高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.gaogaoweisot == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.gaogaoweisot == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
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
​
<script>
export default {
  name: "basSection",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      current: 1,
      size: 18,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      //日期选择器
      pickerOptions: {
        shortcuts: [
          {
            text: "最近一周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近一个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近三个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit("pick", [start, end]);
            },
          },
        ],
      },
      value2: "",
    };
  },
  components: {},
  created() {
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

    //重置 刷新
    refresh() {
      this.value2 = "";
      this.getDataList();
    },

    //请求后台数据
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      //console.log("this.value2:"+ this.value2[0]+"-"+ this.value2[1]);
      var startTime =
        this.value2 && this.value2[0] ? new Date(this.value2[0]).getTime() : "";
      var endTime =
        this.value2 && this.value2[1] ? new Date(this.value2[1]).getTime() : "";
      this.appHttp({
        url: this.appHttp.adornAppUrl("/NH418"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          stime: startTime,
          etime: endTime,
        }),
      }).then(({ data }) => {
        console.log("data:" + JSON.stringify(data));
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data));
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

    //点击 搜索
    search() {
      this.getDataList();
    },
    //时间戳格式化
    formatDate({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var date = new Date(parseInt(cellValue));
        let Y = date.getFullYear() + "-";
        let M =
          date.getMonth() + 1 < 10
            ? "0" + (date.getMonth() + 1) + "-"
            : date.getMonth() + 1 + "-";
        let D =
          date.getDate() < 10
            ? "0" + date.getDate() + " "
            : date.getDate() + " ";
        let h =
          date.getHours() < 10
            ? "0" + date.getHours() + ":"
            : date.getHours() + ":";
        let m =
          date.getMinutes() < 10
            ? "0" + date.getMinutes() + ":"
            : date.getMinutes() + ":";
        let s =
          date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        return Y + M + D + h + m + s;
      } else return cellValue;
    },
  },
};
</script>
