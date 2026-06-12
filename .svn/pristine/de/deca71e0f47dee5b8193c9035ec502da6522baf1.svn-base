<template>
  <article>
    <!-- 弹窗-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <addManuOrder ref="addManuOrder" @refresh="refresh"></addManuOrder>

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
          <template v-slot:tools>
            <!-- <el-button round plain type="primary" @click="test()">
              测试
            </el-button> -->
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrder()"
              icon="vxe-icon--plus"
              style="margin-right: 12px"
            ></vxe-button>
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
        highlight-current-row
        highlight-current-column
        resizable
        border
        stripe
        row-key
        :loading="dataListLoading"
        :data="dataList"
        @cell-dblclick="dbhandle"
      >
        <vxe-table-column
          title="订单状态"
          field="status"
          align="center"
          min-width="4%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.olStatus === '05'">未计划</el-tag>
            <el-tag v-if="scope.row.olStatus === '10'">已计划</el-tag>
            <el-tag v-if="scope.row.olStatus === '15'">进行中</el-tag>
            <el-tag v-if="scope.row.olStatus === '20'">正在检验</el-tag>
            <el-tag v-if="scope.row.olStatus === '25'">完工</el-tag>
            <el-tag v-if="scope.row.olStatus === '30'">已入库</el-tag>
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
          title="主承制部门"
          field="deptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="订单号"
          field="scnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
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
          title="零件图号"
          field="arodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        /><vxe-table-column
          title="零件 名称"
          field="ardesart"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="零件编码"
          field="arudm"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="数  量"
          field="qty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="技术员"
          field="rounter"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="关重属性"
          field="arweight"
          align="center"
          min-width="4%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.arweight === '1'">是</el-tag>
            <el-tag v-if="scope.row.arweight === '0'">否</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="APS排产优先级"
          field="yxj"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
           min-width="5%"
          title="操  作"
        >
          <template slot-scope="scope">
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
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../components/ApsManuOrderInfo";
import addManuOrder from "../components/addManuOrder";
export default {
  name: "ManuOrder",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 18,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataForm: {},
    };
  },
  components: {
    addOrUpdate,
    addManuOrder,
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

    refresh() {
      this.search = "";
      this.getDataList();
    },
    test(){
        this.appHttp({
        url: this.appHttp.adornAppUrl("/apsManuOrder/test"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      })
    },
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/apsManuOrder"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          // console.log(JSON.stringify(data.page.records));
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

    //新增生产订单
    addOrder() {
      //console.log("addOrder!");
      this.$nextTick(() => {
        this.$refs.addManuOrder.initSet();
      });
    },
  },
};
</script>
