<template>
  <article>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                  placeholder="请输入工号名称/生产订单号"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="margin-right: 10px; width: 80%">
                  <el-button
                    slot="append"
                    icon="el-icon-search"
                    @click="queryData"
                  ></el-button>
                </el-input>
                <el-button-group>
                  <el-tooltip
                    class="item"
                    content="重置刷新"
                    placement="top-start"
                    effect="light">
                    <el-button
                      class="reset-btn"
                      type="media"
                      size="small"
                      icon="el-icon-refresh"
                      @click="refresh()">
                    </el-button>
                  </el-tooltip>
                </el-button-group>
              </el-col>
            </el-row>
          </template>
          <template v-slot:tools>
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
        row-key
        :loading="dataListLoading"
        :data="dataList"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle">
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="projectname"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="工号编码"
          field="projectno"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="生产订单号"
          field="scnum"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="错误级别"
          field="errorlevel"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="错误原因"
          field="errreason"
          width="300"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="XML文本"
          field="xmlcontent"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          title="错误状态"
          field="errstatus"
          :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <label v-if="scope.row.errstatus == 1">已处理</label>
            <label v-if="scope.row.errstatus == 0">未处理</label>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="创建时间"
          field="createdTime"
          :show-overflow-tooltip="true"
          :formatter="FormData">
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="150"
          title="操 作">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="修改"
              icon="el-icon-edit"
              :disabled="scope.row.errstatus != '0'"
              @click="changeStatus(scope.row.id)">确认处理完成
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
  name: "HisOrderChange",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      current: 1,
      size: 15,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
    };
  },
  components: {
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
      this.current = 1;
      this.search = "";
      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].projectName);
      }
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

    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },

    getDataList() {
        this.dataList = [];
        this.dataListLoading = true;
        this.appHttp({
            url: this.appHttp.adornAppUrl('/hisOrderChange'),
            method: 'get',
            params: this.appHttp.adornParams({
                'current': this.current,
                'size': this.size,
                'search': this.search,
            })
        }).then(({data}) => {
            if (data && data.code === 40000) {
                if (data.page !== undefined) {
                    this.dataList = data.page.records;
                    this.total = data.page.total
                } else {
                    this.dataList = [];
                    this.total = 0
                }
            } else {
                this.dataList = [];
            }
            this.dataListLoading = false;
        })
    },

    changeStatus(val) {
        this.dataList = [];
        this.dataListLoading = true;
        this.appHttp({
            url: this.appHttp.adornAppUrl('/hisOrderChange/changeStatus'),
            method: 'get',
            params: this.appHttp.adornParams({
                'id': val,
            })
        }).then(({data}) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: data.msg,
                type: 'success',
                duration: 1500
              });
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg)
            }
            this.dataListLoading = false;
            this.getDataList();
          })
    },

  },
};
</script>