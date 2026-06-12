<template>
  <article class="sub-page parent-dom">

    <div>
      <add-or-upd-book ref="addOrUpdBook"
                       @refreshDataList="getBookList()"></add-or-upd-book>
      <el-input placeholder="书籍名称、作者"
                v-model="paramJson.searchValue"
                style="width: 300px"
                size="small"
                clearable>
        <el-button @click="getBookList()"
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
                     @click="getBookList()">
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
                     @click="deleteHandle">
          </el-button>
        </el-tooltip>
      </el-button-group>
      <vxe-toolbar custom
                   ref="xtoolbar">
      </vxe-toolbar>
    </div>
    <div>
      <vxe-table border
                 highlight-hover-row
                 highlight-hover-column
                 resizable
                 ref="xtable"
                 :loading="dataListLoading"
                 :data="dataList"
                 @checkbox-all="selectAllEvent"
                 @checkbox-change="selectChangeEvent"
                 @sort-change="getSortChange"
                 @filter-change="filterChange"
                 :filter-config="{remote: true}"
                 :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}">
        <vxe-table-column field="checkbox"
                          type="checkbox"
                          width="50"
                          align="center">
        </vxe-table-column>
        <vxe-table-column title="序号"
                          field="sortIndex"
                          align="left"
                          width="90px"
                          header-align="left"
                          sortable
                          :remote-sort="true"
                          :filters="[{data: {dynamicItem: [{mode: 'eq', value: 0}],type:'num'}}]"
                          :filter-render="{name: 'FilterNum'}">
        </vxe-table-column>
        <vxe-table-column field="name"
                          title="书名"
                          width="150px"
                          align="left"
                          show-overflow
                          header-align="left"
                          sortable
                          :remote-sort="true"
                          :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                          :filter-render="{name: 'FilterText'}">
        </vxe-table-column>
        <vxe-table-column field="author"
                          title="作者"
                          width="100px"
                          align="left"
                          header-align="left"
                          sortable
                          :remote-sort="true"
                          :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                          :filter-render="{name: 'FilterText'}">
        </vxe-table-column>
        <vxe-table-column field="wordSizeDeterm"
                          title="字数范围"
                          align="left"
                          width="150px"
                          show-overflow
                          header-align="left"
                          sortable
                          :remote-sort="true"
                          :filters="[{data: {dynamicItem: [{mode: 'eq', value: 0}],type:'selectOption'}}]"
                          :filter-render="{name: 'FilterSelectOption',optionDataFormat:optionDataFormat}">
          <template slot-scope="scope">
            <div v-for="item in optionDataFormat">
              <span v-if="scope.row.wordSizeDeterm===item.value">{{item.label}}</span>
            </div>
          </template>
        </vxe-table-column>
        <vxe-table-column field="isFinish"
                          title="完结状态"
                          align="left"
                          width="120px"
                          header-align="left"
                          sortable
                          :remote-sort="true"
                          :filters="[{data: {dynamicItem: [{mode: 'eq', value: 0}],type:'boolean'}}]"
                          :filter-render="{name: 'FilterBoolean'}">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.isFinish === 0"
                    size="small"
                    type="warning">否</el-tag>
            <el-tag v-else-if="scope.row.isFinish === 1"
                    size="small"
                    type="success">是
            </el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column field="introduction"
                          title="简介"
                          min-width="300px"
                          show-overflow
                          align="left"
                          header-align="left">
        </vxe-table-column>
        <vxe-table-column title="创建时间"
                          field="createTime"
                          align="left"
                          width="180px"
                          header-align="left"
                          sortable
                          :remote-sort="true"
                          :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'date'}}]"
                          :filter-render="{name: 'FilterTime'}">
        </vxe-table-column>
        <vxe-table-column field="operate"
                          title="操作"
                          align="left"
                          min-width="80px"
                          header-align="left">
          <template slot-scope="scope">
            <el-button size="mini"
                       type="text"
                       title="修改"
                       @click="editHandler(scope.row.id)">修改
            </el-button>
            <el-button size="mini"
                       type="text"
                       title="删除"
                       @click="deleteHandle(scope.row.id, scope.row.name)">删除
            </el-button>
          </template>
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
import addOrUpdBook from '../components/AddOrUpdBook'
import eventBus from "../../../utils/eventBus";
// 创建一个简单的输入框筛选

export default {
  name: "Book",
  data () {
    return {
      optionDataFormat: [
        {
          value: 0,
          label: '50万以下'
        },
        {
          value: 1,
          label: '50万到100万之间'
        },
        {
          value: 2,
          label: '100万到200万之间'
        },
        {
          value: 3,
          label: '200万到500万之间'
        },
        {
          value: 4,
          label: '500万以上'
        },
      ],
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
        searchField: 'name,author',
        // 模糊查询值
        searchValue: '',
        // 排序字段名
        orderField: '',
        // 排序方式(asc/desc)
        orderWay: '',
        // 筛选字段
        filterInfo: [
          // {type:'num',field:'sortIndex',dynamicItem:[{mode:'eq',value:23},...]}
          // {type:'date',field:'createTime',dynamicItem:[{mode:'eq',value:'2020-04-10'},...]}
          // {type:'string',field:'name',dynamicItem:[{mode:'eq',value:'红楼梦'},...]}
          // {type:'boolean',field:'isFinish',dynamicItem:[{mode:'eq',value:0},...]}
          // {type:'selectOption',field:'wordSizeDeterm',dynamicItem:[{mode:'eq',value:0},...]}
          // ...
        ],
      }
    }
  },
  components: {
    addOrUpdBook
  },
  created () {
    eventBus.$on('beforeBookClose', (next) => {
      next()
    });
    this.$nextTick(() => {
      this.$refs.xtable.connect(this.$refs.xtoolbar)
    })
    this.getBookList()
  },
  methods: {
    checkColumnMethod ({ column }) {
      if (column.property === 'checkbox') {
        return false
      }
      if (column.property === 'operate') {
        return false
      }
      return true
    },
    handlePageChange ({ currentPage, pageSize }) {
      this.pageIndex = currentPage
      this.pageSize = pageSize
      this.getBookList()
    },
    getBookList () {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('books/list/paramJson'),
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
              this.getBookList()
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
      this.getBookList()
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
      this.getBookList()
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
      this.$nextTick(() => {
        this.$refs.addOrUpdBook.showDialog('')
      })
    },
    deleteHandle (id, name) {
      let names = (name === null) ? [name] : this.dataListSelections.map(item => {
        return item.name
      })
      let ids = (id === null) ? [id] : this.dataListSelections.map(item => {
        return item.id
      })
      this.$confirm(`确定对[${names.join(',')}]进行[${name ? '删除' : '批量删除'}]操作?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl(`books`),
          method: 'delete',
          data: this.appHttp.adornData(ids)
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getBookList()
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: data.msg,
              type: 'success',
              duration: 1500
            })
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
      })
    },
    editHandler (id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdBook.showDialog(id)
      })
    }
  }
}
</script>

<style lang="scss">
.my-select {
  margin: 10px;
  width: 100px;
  height: 32px;
}
</style>
