<template>
  <article>
    <!-- 弹窗-->
    <route-infos ref="routeInfos" @refresh="refresh"></route-infos>
    <single-page>
      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <!-- <template v-slot:buttons> -->
            <!-- <el-row>
              <el-col :span="12">
                <el-input
                  placeholder="智能查询，请输入编码/名称进行搜索"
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
            </el-row> -->
          <!-- </template> -->
        </vxe-toolbar>

        <el-form :inline="true"  style="margin-top:-53px;">
             <el-form-item>
               <el-input
                  placeholder="智能查询，请输入编码/名称进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="width: 380px;"
                  @keyup.enter.native="getDataList"
                >
                </el-input>
              </el-form-item>

               <vxe-button
                    icon="el-icon-search"
                    @click="getDataList"
                    class="searchicon"
                  ></vxe-button>
                   <el-button-group>
                  <el-tooltip
                  class="refreshicon"
                   
                    content="重置刷新"
                    placement="top-start"
                    effect="light"
                  >
                    <el-button
                      type="media"
                      size="small"
                      icon="el-icon-refresh"
                      @click="refresh()"
                    >
                    </el-button>
                  </el-tooltip>
                </el-button-group>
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
        @cell-dblclick="dbhandle"
      >
        <vxe-table-column
          title="工号名称"
          field="projectname"
          align="center"
          min-width="4%"
        />
        <vxe-table-column
          title="零件编码"
          field="arudm"
          align="center"
          min-width="4%"
        />
        <vxe-table-column
          title="零件名称"
          field="ardesart"
          align="center"
          min-width="4%"
        />
        <vxe-table-column
          title="工艺路线编码"
          field="routenum"
          align="center"
          min-width="4%"
        />
        <vxe-table-column
          title="工艺路线名称"
          field="routename"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="工艺路线类型"
          field="categoryid"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.categoryid === '10'">设计</el-tag>
            <el-tag v-if="scope.row.categoryid === '20'">制造</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="生产订单号"
          field="smno"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          min-width="8%"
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
import routeInfos from "../views/RouteInfos";

export default {
  name: "Route",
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
    };
  },
  components: { routeInfos },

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

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/route"),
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
      //console.log("row:" + JSON.stringify(row));
      // console.log("event:" + JSON.stringify(event.label));
      // console.log("column:" + JSON.stringify(column));

      this.$nextTick(() => {
        this.$refs.routeInfos.init(row);
      });
    },
  },
};
</script>
