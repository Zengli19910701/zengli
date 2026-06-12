<template>
  <article>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export>
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12" class="text-align-left">
                <el-input
                    placeholder="输入订单编号/产品编码-名称进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="margin-right: 10px;width: 80%;">
                  <el-button slot="append"
                             icon="el-icon-search" @click="getDataList"></el-button>
                </el-input>

                <el-button-group>
                  <el-tooltip class="item" content="重置刷新" placement="top-start"
                              effect="light">
                    <el-button class="reset-btn"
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
            <vxe-button title="新增" type="submit" :circle="true"
                        @click="$router.openTaskWindow({ flowCode: 'packageApplication' })"
                        style="text-align: right;margin-right: 12px"
                        icon="vxe-icon--plus"></vxe-button>
            <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false)"-->
            <!--                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>-->
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table
          slot="body"
          size="small"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :data="dataList"
      >
        <vxe-table-column
            type="checkbox"
            header-align="center"
            align="center"
            width="50">
        </vxe-table-column>
        <vxe-table-column
            field="id"
            v-if="false">
        </vxe-table-column>
        <vxe-table-column
            field="projectCode"
            align="center"
            title="项目编码"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="orderNo"
            align="center"
            title="订单编号"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="inventoryNo"
            align="center"
            title="产品编码"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="inventoryName"
            align="center"
            title="产品名称"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="qty"
            align="center"
            title="订单数量"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <!--                            <vxe-table-column-->
        <!--                                    field="planStartTime"-->
        <!--                                    align="center"-->
        <!--                                    title="计划开始时间"-->
        <!--                                    :show-overflow-tooltip="true">-->
        <!--                            </vxe-table-column>-->
        <!--                            <vxe-table-column-->
        <!--                                    field="planEndTime"-->
        <!--                                    align="center"-->
        <!--                                    title="计划结束时间"-->
        <!--                                    :show-overflow-tooltip="true">-->
        <!--                            </vxe-table-column>-->
        <!--                            <vxe-table-column-->
        <!--                                    field="actualStartTime"-->
        <!--                                    align="center"-->
        <!--                                    title="实际开始时间"-->
        <!--                                    :show-overflow-tooltip="true">-->
        <!--                            </vxe-table-column>-->
        <!--                            <vxe-table-column-->
        <!--                                    field="actualEndTime"-->
        <!--                                    align="center"-->
        <!--                                    title="实际结束时间"-->
        <!--                                    :show-overflow-tooltip="true">-->
        <!--                            </vxe-table-column>-->
        <vxe-table-column
            field="state"
            align="center"
            title="订单状态"
            :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-tag type="primary" v-if="scope.row.state == 0">初始化</el-tag>
            <el-tag type="warning" v-else-if="scope.row.state == 3">工艺审核</el-tag>
            <el-tag type="info" v-else-if="scope.row.state == 5">订单分配</el-tag>
            <el-tag type="success" v-else-if="scope.row.state == 7">待产</el-tag>
            <el-tag type="danger" v-else-if="scope.row.state == 10">在产</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
            field="createTime"
            align="center"
            title="申请时间"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="createUserName"
            align="center"
            title="申请人"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="applyTime"
            align="center"
            title="结束时间"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="opinion"
            align="center"
            title="打包描述"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="180"
            title="操作">
          <template slot-scope="scope">
            <el-button
                size="mini"
                type="text"
                title="打包"
                @click="$router.openTaskWindow({formId: scope.row.erpOrderId, flowCode: scope.row.flowCode});">记录查看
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
          :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
          @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
  </article>
</template>
​
<script>

export default {
  data() {
    return {
      filterText: '',
      defaultProps: {
        label: 'name',
        id: 'id',
        children: 'children'
      },
      isSubmitDisable: false,
      isInserting: '',
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: '',
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      tableData: [],
      firstDataId: '',
      firstDataName: '',
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      search: '',
      isLeaf: '',
    }
  },
  components: {},

  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val)
    },
  },

  created() {
    this.getTreeData();
    this.getDataList()
  },
  methods: {
    checkTree(data, checked, childChecked) {
      this.firstDataId = data.id
      this.getDataList();
    },

    filterNode(value, data) {
      if (!value) return true
      return data.name.indexOf(value) !== -1
    },

    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },
    // 当前页
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },
    refresh() {
      this.search = ''
      this.getDataList()
    },
    getTreeData() {
      this.tableData = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/erpOrder/queryTree'),
        method: 'get',
        params: this.appHttp.adornParams({})
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.tableData = data.list
        } else {
          this.tableData = []
        }
      })
    },

    getSelectedDataId(val) {
      this.firstDataId = val
      this.getDataList()
    },
    getSelectedDataIsLeaf(val) {
      this.isLeaf = val;
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id)
        this.dataListSelectionsName.push(val.records[i].processName)
      }
    },

    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/package/queryPackageList'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'firstDataId': this.firstDataId,
          'search': this.search,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records
            this.total = data.page.total
          } else {
            this.dataList = []
            this.total = 0
          }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })
    },

    packageHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
    },

  }
}
</script>