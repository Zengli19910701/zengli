<template>
  <el-dialog
    :title="'选择项目信息'"
    :close-on-click-modal="true"
    :visible.sync="visible"
    width="900px"
    append-to-body
  >
    <div>
      <el-row>
        <el-col :span="12">
          <el-input
            placeholder="请输入项目编号/工号名称进行搜索"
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
    </div>

    <vxe-table
      style="width: 880px"
      align="center"
      size="small"
      show-overflow
      highlight-current-row
      highlight-current-column
      resizable
      row-key
      :loading="dataListLoading"
      :data="dataList"
      @cell-dblclick="dbgetItem"
    >
      <vxe-table-column
        title="项目状态"
        field="projectState"
        :show-overflow-tooltip="true"
        min-width="5%"
      >
        <template slot-scope="scope">
          <p v-if="scope.row.projectState === '0'">准备</p>
          <p v-if="scope.row.projectState === '1'">执行</p>
          <p v-if="scope.row.projectState === '2'">关闭</p>
          <p v-if="scope.row.projectState === '3'">暂停</p>
          <p v-if="scope.row.projectState === '4'">取消</p>
          <p v-if="scope.row.projectState === '5'">入库</p>
          <p v-if="scope.row.projectState === '6'">发货</p>
          <p v-if="scope.row.projectState === '7'">交付</p>
        </template>
      </vxe-table-column>
      <vxe-table-column
        title="项目编码"
        field="projectNo"
        :show-overflow-tooltip="true"
        min-width="5%"
      >
      </vxe-table-column>
      <vxe-table-column
        title="工号名称"
        field="projectName"
        :show-overflow-tooltip="true"
        min-width="8%"
      >
      </vxe-table-column>
      <vxe-table-column
        title="主承制部门"
        field="mainDept"
        :show-overflow-tooltip="true"
        min-width="6%"
      >
      </vxe-table-column>
      <vxe-table-column
        title="交货日期"
        field="htjhq"
        :show-overflow-tooltip="true"
        min-width="8%"
      >
      </vxe-table-column>
      <vxe-table-column
        title="创建人"
        field="createUserName"
        :show-overflow-tooltip="true"
        min-width="5%"
      >
      </vxe-table-column>
      <vxe-table-column
        title="创建时间"
        field="createTime"
        :show-overflow-tooltip="true"
        min-width="7%"
        :formatter="FormData"
      >
      </vxe-table-column>
      <vxe-table-column
        fixed="right"
        header-align="center"
        align="center"
        width="10%"
        title="操 作"
      >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            title="选择"
            icon="el-icon-circle-check"
            @click="getItem(scope.row)"
            >选择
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
  </el-dialog>
</template>

<script>
export default {
  name: "ProjectQuery",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      visible: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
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

    refresh() {
      this.visible = true;
      this.search = "";
      this.getDataList();
    },

    // 双击选择
    dbgetItem({ row }) {
      this.getItem(row);
    },

    getItem(row) {
      this.visible = false;
      this.$emit("getData", row);
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("basProject/getUnMESProjects"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: encodeURIComponent(this.search),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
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
  },
};
</script>