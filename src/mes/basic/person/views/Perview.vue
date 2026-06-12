<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
        </vxe-toolbar>

               
        <el-form :inline="true" style="margin-top: -53px"  @submit.native.prevent> 
          <el-form-item>
            <el-input
              placeholder="输人员编号/名称/卡号/部门编号/部门名称搜索"
              size="small"
              v-model.trim="search"
              clearable
              style="width: 380px"
              @keyup.enter.native="getDataList()"
            ></el-input>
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
                class="reset-btn"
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
          title="人员编号"
          field="code"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="人员名称"
          field="name"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="卡号"
          field="usedName"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="部门编号"
          field="deptcode"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="部门名称"
          field="deptname"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="刀工具最大借用量"
          field="nickName"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>

        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="240"
          title="操 作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="修改"
              icon="el-icon-edit"
              @click="addOrUpdateHandle(scope.row.id)"
              >修改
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
​
<script>
import addOrUpdate from "../components/Addper";

export default {
  name: "Perview",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 17,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
    };
  },

  components: {
    addOrUpdate,
  },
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
    refresh() {
      this.search = "";
      this.getDataList();
    },
    getDataList() {
      console.log(1232);
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Person"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: encodeURIComponent(this.search),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            // console.log("data:" + JSON.stringify(data));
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
    // 新增 / 修改
    addOrUpdateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
    },
    // 双击查看
    dbhandle({ row }) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(row.id);
      });
    },
  },
};
</script>
<style scoped>
.el-input--suffix .el-input__inner {
  width: 100% !important;
}
</style>
