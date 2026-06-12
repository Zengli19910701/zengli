<template>
  <article class="sub-page parent-dom">
    <div>
      <el-input placeholder="申请人"
                v-model="paramJson.searchValue"
                style="width: 300px"
                size="small"
                clearable>
        <el-button @click="getBorrowBookList()"
                   slot="append"
                   icon="el-icon-search"></el-button>
      </el-input>
      <el-button-group style="margin-left:10px;width: 139px">
        <el-tooltip class="item"
                    effect="dark"
                    content="新增"
                    placement="top-start">
          <el-button type="primary"
                     icon="el-icon-plus"
                     size="small"
                     @click="addHandler()">
          </el-button>
        </el-tooltip>
        <el-tooltip class="item"
                    effect="dark"
                    content="刷新列表"
                    placement="top-start">
          <el-button type="primary"
                     size="small"
                     icon="el-icon-refresh"
                     @click="getBorrowBookList()">
          </el-button>
        </el-tooltip>
        <el-tooltip class="item"
                    effect="dark"
                    content="批量删除"
                    placement="top-start">
          <el-button type="primary"
                     icon="el-icon-delete"
                     size="small"
                     :disabled="dataListSelections.length <= 0"
                     @click="">
          </el-button>
        </el-tooltip>
      </el-button-group>
      <vxe-toolbar id="toolbar_demo5"
                   :resizable="{storage: true}"
                   ref="tb1"
                   :custom="{storage: true, checkMethod: checkColumnMethod}">
      </vxe-toolbar>
    </div>
    <div>
      <vxe-table border
                 highlight-hover-row
                 highlight-hover-column
                 resizable
                 ref="table1"
                 :loading="dataListLoading"
                 :data="dataList"
                 @checkbox-all="selectAllEvent"
                 @checkbox-change="selectChangeEvent"
                 @sort-change="getSortChange"
                 @filter-change="filterChange"
                 :filter-config="{remote: true}"
                 :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}"
                 @cell-dblclick="cellClickHandler">
        <vxe-table-column field="checkbox"
                          type="checkbox"
                          width="50"
                          align="center">
        </vxe-table-column>
        <vxe-table-column field="borrowUserName"
                          title="申请人"
                          width="120px"
                          align="left"
                          header-align="left"
                          sortable
                          :remote-sort="true"
                          :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                          :filter-render="{name: 'FilterText'}">
        </vxe-table-column>
        <vxe-table-column field="borrowDepName"
                          title="申请部门"
                          width="150px"
                          show-overflow
                          align="left"
                          header-align="left"
                          sortable
                          :remote-sort="true">
        </vxe-table-column>
        <vxe-table-column field="createTime"
                          title="申请时间"
                          width="180px"
                          align="left"
                          header-align="left"
                          sortable
                          :remote-sort="true"
                          :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'date'}}]"
                          :filter-render="{name: 'FilterTime'}">
        </vxe-table-column>
        <vxe-table-column field="bookNames"
                          title="借阅的书籍"
                          min-width="300px"
                          show-overflow
                          align="left"
                          header-align="left">
        </vxe-table-column>
        <vxe-table-column field="remark"
                          title="备注"
                          min-width="300px"
                          show-overflow
                          align="left"
                          header-align="left">
        </vxe-table-column>
      </vxe-table>
    </div>
    <vxe-pager perfect
               :loading="dataListLoading"
               :current-page="pageIndex"
               :page-size="pageSize"
               :total="totalPage"
               :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
               @page-change="handlePageChange">
    </vxe-pager>

  </article>
</template>

<script>
// import SubPageCardBox from '../../../platform/common/components/SubPageCardBox'


export default {
  name: "BorrowBook",
  data () {
    return {
      messageBox: null,
      //表格数据
      dataList: [],
      dataListLoading: false,
      //当前页面索引
      pageIndex: 1,
      //当前页显示多少条
      pageSize: 10,
      //总页数
      totalPage: 0,
      dataListSelections: [],
      paramJson: {
        // 模糊查询字段名(多字段以英文逗号相隔)
        searchField: 'borrowUserName',
        // 模糊查询值
        searchValue: '',
        // 排序字段名
        orderField: 'createTime',
        // 排序方式(asc/desc)
        orderWay: 'desc',
        // 筛选字段
        filterInfo: [],
      }
    }
  },
  components: {
  },
  created () {
    this.$nextTick(() => {
      // 手动将表格和工具栏进行关联
      this.$refs.table1.connect(this.$refs.tb1)
    })
    this.getBorrowBookList()
  },
  methods: {
    checkColumnMethod ({ column }) {
      if (column.property === 'checkbox') {
        return false
      }
      return true
    },
    handlePageChange ({ currentPage, pageSize }) {
      this.pageIndex = currentPage
      this.pageSize = pageSize
      this.getBorrowBookList()
    },
    getBorrowBookList () {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('borrowBooks/list/paramJson'),
        method: 'post',
        data: this.appHttp.adornData({
          'current': this.pageIndex,
          'size': this.pageSize,
          'paramJson': this.paramJson
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page.records.length > 0) {
            this.dataList = data.page.records;
            this.totalPage = data.page.total;
          } else {
            this.dataList = []
            if (this.pageIndex > 1) {
              this.pageIndex--
              this.getBorrowBookList()
            }
          }
          this.dataListLoading = false
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }

      })
    },
    getSortChange ({ column, property, order, $event }) {
      this.paramJson.orderField = property
      this.paramJson.orderWay = order
      this.getBorrowBookList()
    },
    filterChange ({ column, property, values, datas, filters, $event }) {
      filters.forEach((item, index) => {
        if (item.datas.length > 0) {
          if (this.paramJson.filterInfo.length > 0) {
            let index1 = this.paramJson.filterInfo.findIndex(item1 => item1.type === item.datas[0].type)
            // 判断paramJson是否已存在该筛选字段
            if (index1 > -1) {
              this.paramJson.filterInfo.splice(index1, 1)
            }
          }
          this.paramJson.filterInfo.push({
            type: item.datas[0].type,
            field: item.property,
            dynamicItem: item.datas[0].dynamicItem
          })
        } else {
          // 判断是否已存在该筛选
          let index2 = this.paramJson.filterInfo.findIndex(item2 => item2.field === item.property)
          if (index2 > -1) {
            this.paramJson.filterInfo.splice(index2, 1)
          }
        }
      })
      this.getBorrowBookList()
    },
    selectChangeEvent (a) {
      this.dataListSelections = []
      this.dataListSelections = a.selection
    },
    selectAllEvent (a) {
      this.dataListSelections = []
      this.dataListSelections = a.selection
    },
    addHandler () {
      let newDate = new Date()
      let dateStr = newDate.getFullYear().toString() + newDate.getMonth().toString() +
          newDate.getDate().toString() + '-' + newDate.getMilliseconds().toString()

      this.$router.createDynamicRoute({
          //路由名称
          name: '工艺编制-' + dateStr,
          //路由地址
          path: dateStr,
          //引用组件地址
          url: 'platform/common/components/processShell@v2.2.1/index.vue',
          //标签页 title
          title: '工艺编制-' + dateStr,
      }, {flowCode: 'borrowBookApplication'})
      // this.$router.openTaskWindow({ flowCode: 'editTechnology' })
    },
    editHandler (id) {

    },
    cellClickHandler (data) {
      // this.$router.openTaskWindow({ formId: data.row.id, flowCode: data.row.flowCode });
      this.$router.createDynamicRoute({
          //路由名称
          name: data.row.id,
          //路由地址
          path: data.row.id,
          //引用组件地址
          url: 'platform/common/components/processShell@v2.2.1/index.vue',
          //标签页 title
          title: '借书申请' + '-' + data.row.applyTime.substring(0, 10),
      }, {formId: data.row.id, flowCode: data.row.flowCode})
    }
  }
}
</script>

<style scoped>
</style>
