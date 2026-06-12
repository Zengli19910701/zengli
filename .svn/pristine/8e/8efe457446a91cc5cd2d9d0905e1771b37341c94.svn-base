<template>
  <el-dialog title="请选择URL"
             :close-on-click-modal="false"
             :visible.sync="visible"
             width="900px"
             append-to-body>
    <el-container v-loading="isLoadingData">
      <el-header style="height: 50px;">
        <el-col class="card-title">
          <el-button icon="el-icon-refresh"
                     @click="refreshApiData" />
          <el-input style="width: 300px;"
                    placeholder="请输入名称/请求路径查询"
                    v-model="keyWord">
            <el-button slot="append"
                       icon="el-icon-search"
                       @click="search"></el-button>
          </el-input>
        </el-col>
      </el-header>
      <el-main>
        <el-table ref="apiData"
                  border
                  :data="apiData"
                  height="410"
                  :highlight-current-row="highlightFlg"
                  @row-dblclick="rowDblClickHandler"
                  @row-click="rowClickHandler">
          <el-table-column prop="name"
                           label="名称"
                           width="310"
                           show-overflow-tooltip></el-table-column>
          <el-table-column label="请求路径及方式"
                           show-overflow-tooltip>
            <template slot-scope="scope">
              {{ scope.row.apiUrl }}_{{ scope.row.apiMethod }}
            </template>
          </el-table-column>
        </el-table>
        <el-pagination :background="true"
                       @size-change="sizeChangeHandle"
                       @current-change="currentChangeHandle"
                       :current-page="pageIndex"
                       :page-sizes="[10, 20, 50, 100]"
                       :page-size="pageSize"
                       :total="totalPage"
                       layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
      </el-main>
      <el-footer>
        <div style="float: right;">
          <el-button type="primary"
                     @click="selectHandler"
                     :disabled="selection===null">确定</el-button>
          <el-button @click="visible=false">取消</el-button>
        </div>
      </el-footer>
    </el-container>
  </el-dialog>
</template>

<script>
export default {
  name: "SelectUrl",
  data () {
    return {
      visible: false,
      keyWord: '',
      apiData: [],
      dialogParam: {
        appId: ''
      },
      isLoadingData: false,
      owner: null,
      highlightFlg: false,
      //当前页面索引
      pageIndex: 1,
      //当前页显示多少条
      pageSize: 10,
      //总页数
      totalPage: 0,
      selection: null
    }
  },
  methods: {

    extend (destination, source) {
      for (var property in source) {
        destination[property] = source[property]
      }
      return destination
    },
    showDialog (owner, p) {
      this.highlightFlg = false
      this.selection = null
      this.keyWord = ''
      this.owner = owner
      this.dialogParam = this.extend(this.dialogParam, p || {})
      this.visible = true
      this.getApiData()
    },
    search () {
      this.pageIndex = 1;
      this.getApiData()
    },
    refreshApiData () {
      this.keyWord = ''
      this.$refs.apiData.clearSelection()
      this.$refs.apiData.setCurrentRow()
      this.pageIndex = 1
      this.pageSize = 10
      this.getApiData()
    },
    search () {
      this.pageIndex = 1
      this.getApiData()
    },
    getApiData () {
      this.isLoadingData = true
      this.$http({
        url: this.$http.adornUrl('/sysApiResources'),
        method: 'get',
        params: this.$http.adornParams({
          'current': this.pageIndex,
          'size': this.pageSize,
          'keyWord': this.keyWord,
          'app_id': this.dialogParam.appId
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.apiData = data.page.records
          this.totalPage = data.page.total
        } else {
          this.apiData = []
        }
        this.isLoadingData = false
      })
    },
    // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageIndex = 1;
      this.getApiData()
    },
    // 分页空间 当前页改变 触发事件方法
    currentChangeHandle (val) {
      this.pageIndex = val
      this.getApiData()
    },
    selectHandler () {
      this.visible = false
      if (this.dialogParam.onSelected) {
        this.dialogParam.onSelected(this.owner, this.selection)
      }

    },
    rowDblClickHandler (row) {
      this.highlightFlg = true
      this.selection = row
      this.selectHandler()
    },
    rowClickHandler (row) {
      this.highlightFlg = true
      this.selection = row
    }
  }

}
</script>

<style>
#popApi .el-dialog__body {
  max-height: none;
}
</style>
