<template>
  <el-dialog :title="title"
             :close-on-click-modal="false"
             :visible.sync="visible"
             width="1200px"
             append-to-body>
    <!--        <el-container v-loading="isLoadingData">-->
    <!--            <el-main>-->
    <el-table border
              :data="dataList"
              height="500px"
              row-key="id"
              :highlight-current-row="true"
              :default-expand-all="true"
              @row-dblclick="rowDblClickHandler"
              @row-click="rowClickHandler">
      <el-table-column prop="id"
                       v-if="false">
      </el-table-column>
      <el-table-column header-align="left"
                       align="left"
                       label="模板标识"
                       show-overflow-tooltip
                       width="400">
        <template slot-scope="scope">
          <p class="key-name">
            {{ scope.row.templateId }}
          </p>
        </template>
      </el-table-column>
      <el-table-column prop="templateTitle"
                       label="模板标题"
                       header-align="center"
                       align="center"
                       show-overflow-tooltip>
      </el-table-column>
    </el-table>
    <!--            </el-main>-->
    <!--            <el-footer>-->
    <div slot="footer">
      <el-button type="primary"
                 @click="selectHandler"
                 :disabled="selection===null">确定</el-button>
      <el-button type="success"
                 @click="removeHandler">清空</el-button>
      <el-button @click="visible = false">取消</el-button>
    </div>
    <!--            </el-footer>-->
    <!--        </el-container>-->
  </el-dialog>
</template>

<script>
export default {
  name: "SelectMsgTemplate",
  props: {
    title: {
      type: String,
      default: "请选择消息模板",
    }
  },
  data () {
    return {
      visible: false,
      dataList: [],
      isLoadingData: false,
      selection: null,
      // highlightFlg: false,
      appId: '',
    }
  },
  methods: {
    showDialog (appId) {
      // this.highlightFlg = false
      this.appId = appId
      // this.selection = null
      this.visible = true
      this.getDataList()
    },
    getDataList () {
      this.isLoadingData = true
      this.$http({
        url: this.$http.adornUrl('/sysMsgTemplates'),
        method: 'get',
        params: this.$http.adornParams({
          'app_id': this.appId
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.dataList = data.list
          this.dataList.push((item, index) => {
            if (item.templateId === this.templateId) {
              this.selection = item
            }

          })
        } else {
          this.dataList = []
        }
        this.isLoadingData = false
      })
    },
    selectHandler () {
      this.$emit('submit', this.selection);
      this.visible = false;
    },
    removeHandler () {
      this.$emit('submit', null);
      this.visible = false;
    },
    rowDblClickHandler (row) {
      // this.highlightFlg = true
      this.selection = row
      this.selectHandler()
    },
    rowClickHandler (row) {
      // this.highlightFlg = true
      this.selection = row
    }
  }
}
</script>

<style scoped>
</style>
