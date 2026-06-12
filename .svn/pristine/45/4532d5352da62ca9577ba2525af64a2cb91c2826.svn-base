<template>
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
          field="cot1plevel"
          align="center"
          title="COT1P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot1ptempm"
          align="center"
          title="COT1P温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot1ptempl"
          align="center"
          title="COT1P温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot1ppress"
          align="center"
          title="COT1P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot1slevel"
          align="center"
          title="COT1S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot1stempm"
          align="center"
          title="COT1S温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot1stempl"
          align="center"
          title="COT1S温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot1spress"
          align="center"
          title="COT1S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot2plevel"
          align="center"
          title="COT2P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot2ptempm"
          align="center"
          title="COT2P温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot2ptempl"
          align="center"
          title="COT2P温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot2ppress"
          align="center"
          title="COT2P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot2slevel"
          align="center"
          title="COT2S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot2stempm"
          align="center"
          title="COT2S温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot2stempl"
          align="center"
          title="COT2S温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot2spress"
          align="center"
          title="COT2S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot3plevel"
          align="center"
          title="COT3P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot3ptempm"
          align="center"
          title="COT3P温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot3ptempl"
          align="center"
          title="COT3P温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot3ppress"
          align="center"
          title="COT3P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot3slevel"
          align="center"
          title="COT3S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot3stempm"
          align="center"
          title="COT3S温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot3stempl"
          align="center"
          title="COT3S温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot3spress"
          align="center"
          title="COT3S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot4plevel"
          align="center"
          title="COT4P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot4ptempm"
          align="center"
          title="COT4P温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot4ptempl"
          align="center"
          title="COT4P温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot4ppress"
          align="center"
          title="COT4P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot4slevel"
          align="center"
          title="COT4S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot4stempm"
          align="center"
          title="COT4S温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot4stempl"
          align="center"
          title="COT4S温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot4spress"
          align="center"
          title="COT4S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot5plevel"
          align="center"
          title="COT5P液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot5ptempm"
          align="center"
          title="COT5P温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot5ptempl"
          align="center"
          title="COT5P温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot5ppress"
          align="center"
          title="COT5P压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot5slevel"
          align="center"
          title="COT5S液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot5stempm"
          align="center"
          title="COT5S温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot5stempl"
          align="center"
          title="COT5S温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cot5spress"
          align="center"
          title="COT5S压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cotslopplevel"
          align="center"
          title="SLOPP液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cotslopptempm"
          align="center"
          title="SLOPP温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cotslopptempl"
          align="center"
          title="SLOPP温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cotslopppress"
          align="center"
          title="SLOPP压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cotslopslevel"
          align="center"
          title="SLOPS液位"
          width="90px"
        ></vxe-table-column>
        <vxe-table-column
          field="cotslopstempm"
          align="center"
          title="SLOPS温度(中)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cotslopstempl"
          align="center"
          title="SLOPS温度(底)"
          width="110px"
        ></vxe-table-column>
        <vxe-table-column
          field="cotslopspress"
          align="center"
          title="SLOPS压力"
          width="90px"
        ></vxe-table-column>

        <vxe-table-column
          field="cot1phalarm"
          align="center"
          title="COT1P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot1phalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot1phalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot1shalarm"
          align="center"
          title="COT1S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot1shalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot1shalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot2phalarm"
          align="center"
          title="COT2P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot2phalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot2phalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot2shalarm"
          align="center"
          title="COT2S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot2shalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot2shalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="cot3phalarm"
          align="center"
          title="COT3P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot3phalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot3phalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot3shalarm"
          align="center"
          title="COT3S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot3shalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot3shalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot4phalarm"
          align="center"
          title="COT4P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot4phalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot4phalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot4shalarm"
          align="center"
          title="COT4S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot4shalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot4shalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="cot5phalarm"
          align="center"
          title="COT5P高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot5phalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot5phalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot5shalarm"
          align="center"
          title="COT5S高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot5shalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot5shalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot6phalarm"
          align="center"
          title="SLOPP高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot6phalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot6phalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot6shalarm"
          align="center"
          title="SLOPS高位"
          width="90px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot6shalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot6shalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="cot1phhalarm"
          align="center"
          title="COT1P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot1phhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot1phhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot1shhalarm"
          align="center"
          title="COT1S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot1shhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot1shhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot2phhalarm"
          align="center"
          title="COT2P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot2phhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot2phhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot2shhalarm"
          align="center"
          title="COT2S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot2shhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot2shhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="cot3phhalarm"
          align="center"
          title="COT3P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot3phhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot3phhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot3shhalarm"
          align="center"
          title="COT3S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot3shhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot3shhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot4phhalarm"
          align="center"
          title="COT4P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot4phhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot4phhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot4shhalarm"
          align="center"
          title="COT4S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot4shhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot4shhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>

        <vxe-table-column
          field="cot5phhalarm"
          align="center"
          title="COT5P高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot5phhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot5phhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot5shhalarm"
          align="center"
          title="COT5S高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot5shhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot5shhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot6phhalarm"
          align="center"
          title="SLOPP高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot6phhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot6phhalarm == 0"
              type="primary"
              effect="dark"
              >正常</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          field="cot6shhalarm"
          align="center"
          title="SLOPS高高位"
          width="110px"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.cot6shhalarm == 1"
              type="danger"
              effect="dark"
              >报警</el-tag
            >
            <el-tag
              v-if="scope.row.cot6shhalarm == 0"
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
        url: this.appHttp.adornAppUrl("/NH424"),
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
      if (cellValue != null && cellValue != "" && cellValue.length > 9) {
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
