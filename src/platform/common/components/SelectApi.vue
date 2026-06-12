<template>
  <el-dialog title="请选择API"
             :close-on-click-modal="false"
             :visible.sync="visible"
             width="900px"
             append-to-body
             id="popApi"
             @opened="popOpened">
    <!--        <el-container v-loading="isLoadingData">-->
    <!--            <el-header style="height: 50px;">-->
    <el-col class="card-title">
      <el-button icon="el-icon-refresh"
                 @click="refreshApiData" />
      <el-input style="width: 300px;"
                placeholder="请输入名称/请求路径"
                v-model.trim="keyWord"
                @change="getApiData">
        <el-button slot="append"
                   icon="el-icon-search"
                   @click="getApiData"></el-button>
      </el-input>
    </el-col>
    <!--            </el-header>-->
    <!--            <el-main>-->
    <el-table border
              :data="apiData"
              height="410"
              :highlight-current-row="highlightFlg"
              ref="cleanTable"
              @selection-change="selectionChangeHandler"
              @row-click="rowClickHandler">
      <el-table-column type="selection"
                       width="55"
                       header-align="center"
                       align="center" />
      <el-table-column label="ID"
                       width="200"
                       show-overflow-tooltip>
        <template slot-scope="scope">
          <!--                            <i class="el-icon-time"></i>-->
          <span style="margin-left: 10px">{{getIdName(scope.row.id)}}</span>
        </template>
      </el-table-column>
      <el-table-column prop="name"
                       label="名称"
                       width="200"
                       show-overflow-tooltip></el-table-column>
      <el-table-column prop="apiMethod"
                       label="请求方式"
                       width="150"></el-table-column>
      <el-table-column prop="apiUrl"
                       label="请求路径"
                       show-overflow-tooltip></el-table-column>
    </el-table>
    <!--            </el-main>-->
    <!--            <el-footer>-->
    <div slot="footer">
      <el-button type="primary"
                 @click="selectHandler"
                 :disabled="multipleSelection.length===0">确定
      </el-button>
      <el-button @click="visible=false">取消</el-button>
    </div>
    <!--            </el-footer>-->
    <!--        </el-container>-->
  </el-dialog>
</template>

<script>
export default {
  name: "SelectApi",
  props: {
    //输入数据
    importData: {
      type: Array,
      default: () => {
        return []
      },
    }
  },
  data () {
    return {
      visible: false,
      keyWord: '',
      apiData: [],
      dialogParam: {
        appId: ''
      },
      isLoadingData: false,
      multipleSelection: [],
      owner: null,
      highlightFlg: false
    }
  },
  methods: {
    getIdName (id) {
      return id.split('_')[0]
    },
    popOpened () {
      this.$refs.cleanTable.clearSelection()
    },
    extend (destination, source) {
      for (var property in source) {
        destination[property] = source[property]
      }
      return destination
    },
    showDialog (owner, p) {
      this.highlightFlg = false
      this.keyWord = ''
      this.multipleSelection = []
      this.owner = owner
      this.dialogParam = this.extend(this.dialogParam, p || {})
      this.visible = true
      this.getApiData()
    },
    refreshApiData () {
      this.keyWord = ''
      this.$refs.cleanTable.clearSelection()
      this.$refs.cleanTable.setCurrentRow()
      this.getApiData()
    },
    getApiData () {
      this.apiData = []
      this.isLoadingData = true
      this.$http({
        url: this.$http.adornUrl('/sysApiResources'),
        method: 'get',
        params: this.$http.adornParams({
          'keyWord': this.keyWord,
          'app_id': this.dialogParam.appId
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (this.importData.length > 0) {
            data.list.forEach(api => {
              if (this.importData.findIndex(item => item.id === api.id) < 0) {
                this.apiData.push(api)
              }
            })
          } else {
            this.apiData = data.list
          }
        } else {
          this.apiData = []
        }
        this.isLoadingData = false
      })
    },
    selectHandler () {
      this.visible = false
      if (this.multipleSelection.length) {
        if (this.dialogParam.onSelected) {
          this.dialogParam.onSelected(this.owner, this.multipleSelection)
        }
      }
    },
    selectionChangeHandler (val) {
      this.highlightFlg = false
      this.multipleSelection = val
    },
    rowClickHandler (row) {
      this.highlightFlg = true
      this.multipleSelection = [row]
    }
  }

}
</script>

<style>
#popApi .el-dialog__body {
  max-height: none;
}
</style>
