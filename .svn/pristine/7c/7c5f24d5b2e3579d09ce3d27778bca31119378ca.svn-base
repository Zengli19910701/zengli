<template>
  <article style="margin-top: 52px">
    <!--    <div style="width: 100%;height: 1px;background-color: #DDDDDD"></div>-->
    <el-row>
      <el-col :span="24">
        <el-col :span="14">
          <vxe-table
              style="padding: 10px"
              align="center"
              size="small"
              show-overflow
              export-config
              :max-height="maxHeight"
              highlight-current-row
              highlight-hover-column
              resizable
              auto-resize
              row-key
              :loading="dataListLoading"
              @current-change="handleCurrentChange"
              :data="dataList"
          >
            <vxe-table-column
                field="id"
                v-if="false">
            </vxe-table-column>
            <!--                  <vxe-table-column-->
            <!--                      field="workshopCombine"-->
            <!--                      align="center"-->
            <!--                      title="车间"-->
            <!--                      :show-overflow-tooltip="true">-->
            <!--                  </vxe-table-column>-->
            <!--            <vxe-table-column-->
            <!--                field="sectionCombine"-->
            <!--                align="center"-->
            <!--                title="工段"-->
            <!--                :show-overflow-tooltip="true">-->
            <!--            </vxe-table-column>-->
            <vxe-table-column
                field="sequence"
                align="center"
                title="序号">
            </vxe-table-column>
            <vxe-table-column
                field="processNo"
                align="center"
                title="工序编号"
                :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                field="processName"
                align="center"
                title="工序名称"
                :show-overflow-tooltip="true">
            </vxe-table-column>
            <!--                                    <vxe-table-column-->
            <!--                                            field="processCategory"-->
            <!--                                            align="center"-->
            <!--                                            title="工序类别"-->
            <!--                                            :show-overflow-tooltip="true">-->
            <!--                                    </vxe-table-column>-->
            <vxe-table-column
                field="processContent"
                align="center"
                title="工序内容"
                :show-overflow-tooltip="true">
            </vxe-table-column>
            <!--                  <vxe-table-column-->
            <!--                      field="ratedHour"-->
            <!--                      align="center"-->
            <!--                      title="定额工时"-->
            <!--                      :show-overflow-tooltip="true">-->
            <!--                  </vxe-table-column>-->
            <vxe-table-column
                field="productionMode"
                align="center"
                title="生产方式">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.productionMode == 1" type="danger" effect="dark">自制</el-tag>
                <el-tag v-if="scope.row.productionMode == 0" type="primary" effect="dark">外协
                </el-tag>
              </template>
            </vxe-table-column>
            <vxe-table-column
                field="inspectionFlag"
                header-align="center"
                align="center"
                title="检验类别"
                min-width="110">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.inspectionFlag.indexOf('1') !== -1" type="info" effect="dark"
                        style="margin-left: 2px">自检
                </el-tag>
                <el-tag v-if="scope.row.inspectionFlag.indexOf('0') !== -1" type="primary" effect="dark"
                        style="margin-left: 2px">专检
                </el-tag>
              </template>
            </vxe-table-column>
            <vxe-table-column
                field="remarks"
                align="center"
                title="备注"
                :show-overflow-tooltip="true">
            </vxe-table-column>
          </vxe-table>
        </el-col>

        <el-col :span="10">
          <div v-if="!hideFlag">
            <el-row :gutter="24">
              <el-col :span="24" style="padding: 10px">
                <el-col :span="12">
                  <el-button @click="getInspectionList" size="small" icon="el-icon-refresh"
                             style="width: 100%">刷新
                  </el-button>
                </el-col>
                <el-col :span="12">
                  <el-button type="primary" @click="selectStandardHandler" size="small" plain
                             :disabled="!tecRouteId"
                             icon="el-icon-plus" style="width: 100%">选择检验标准
                  </el-button>
                </el-col>
                <el-col :span="10">
                  <!--                  <el-button-->
                  <!--                      :disabled="dataListSelectionsId.length <= 0"-->
                  <!--                      type="danger"-->
                  <!--                      @click="deleteHandle(false,'','')"-->
                  <!--                      size="small"-->
                  <!--                      plain-->
                  <!--                      icon="el-icon-delete" style="width: 100%">删除检验标准-->
                  <!--                  </el-button>-->
                </el-col>
              </el-col>
            </el-row>

          </div>

          <vxe-table
              :data="tableData"
              show-header-overflow
              show-overflow
              highlight-current-row
              size="small"
              auto-resize
              @checkbox-change="selectionChangeHandle1"
              @checkbox-all="selectionChangeHandle1" style="width: 100%;padding: 10px">
            <vxe-table-column
                type="selection"
                width="55">
            </vxe-table-column>
            <vxe-table-column
                field="checkItemName"
                title="检验项">
            </vxe-table-column>
            <vxe-table-column
                field="tools"
                title="检测工具">
            </vxe-table-column>
            <vxe-table-column
                field="inspectionFlag"
                title="类别">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.inspectionFlag == '0'" type="primary" effect="dark">专检</el-tag>
                <el-tag v-else-if="scope.row.inspectionFlag == '1'" type="info" effect="dark">自检</el-tag>
                <el-tag v-else-if="scope.row.inspectionFlag == '2'" type="warning" effect="dark">互检</el-tag>
                <el-tag v-else-if="scope.row.inspectionFlag == '3'" type="danger" effect="dark">军检</el-tag>
              </template>
            </vxe-table-column>
            <vxe-table-column
                field="standardContent"
                title="检验标准">
            </vxe-table-column>
            <vxe-table-column
                v-if="!hideFlag"
                fixed="right"
                header-align="center"
                align="center"
                title="操作">
              <template slot-scope="scope">
                <el-button
                    size="mini"
                    type="text"
                    title="删除"
                    @click="deleteHandle(true,scope.row.id,scope.row.checkItemName)">删除
                </el-button>
              </template>
            </vxe-table-column>
          </vxe-table>
        </el-col>
      </el-col>
    </el-row>
    <select-inspection-standard ref="selectInspectionStandard"
                                @refreshDataList="getInspectionList"></select-inspection-standard>
  </article>
</template>

<script>
import selectInspectionStandard from './SelectInspectionStandard'

export default {
  name: "InspectionStandardBind",
  data() {
    return {
      hideFlag: false,
      inspectionFlag: '',
      tecRouteId: '',
      versionId: '',
      dataList: [],
      tableData: [],
      dataListLoading: false,
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      //当前页面索引
      current: 1,
      //当前页显示多少条
      size: 100,
      //总页数
      total: 0,
      //表格高度控制
      maxHeight: '',
    }
  },
  created() {
  },
  components: {
    selectInspectionStandard
  },
  methods: {

    init(versionId, hideFlag) {
      this.versionId = versionId;
      this.hideFlag = hideFlag;
      this.tecRouteId = ''
      this.getDataList()
    },

    getDataList() {
      this.dataList = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/technology/queryTecRouteList'),
        method: 'get',
        params: this.appHttp.adornParams({
          // current: '1',
          // size: '10',
          'versionId': this.versionId
        })
      }).then((response) => {
        this.dataList = response.data.list
        // this.total = response.data.list.total
        this.dataListLoading = false
      }).catch(() => {
        this.dataList = []
        // this.total = 0
        this.dataListLoading = false
      })
      this.getInspectionList()
    },

    getInspectionList() {
      this.tableData = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/technology/queryInspectionStandardByTecRouteId'),
        method: 'get',
        params: this.appHttp.adornParams({
          'tecRouteId': this.tecRouteId
        })
      }).then((response) => {
        this.tableData = response.data.list
      }).catch(() => {
        this.tableData = []
      })
    },

    //选择检验标准
    selectStandardHandler() {
      this.$refs.selectInspectionStandard.openView(this.tecRouteId, this.inspectionFlag)
    },


    // 工艺路线表（工序）点击事件
    handleCurrentChange(val) {
      this.tecRouteId = val.row.id
      this.inspectionFlag = val.row.inspectionFlag
      this.getInspectionList();
    },

    // 表格checkBox多选
    selectionChangeHandle1(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id)
        this.dataListSelectionsName.push(val.records[i].checkItemName)
      }
    },

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
      let ids = isAloneDelete ? [id] : this.dataListSelectionsId
      let names = isAloneDelete ? [name] : this.dataListSelectionsName
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对检验项名称为&nbsp ${names.join(', ')} &nbsp的工序进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/technology/inspectionDelete'),
          method: 'delete',
          data: this.appHttp.adornParams(ids)
        }).then(result => {
          let data = result.data
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message({
              message: '操作成功',
              type: 'success',
              //duration: 1500,
              onClose: () => {
              }
            })
            this.getInspectionList()
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
      })
    },

  }
}
</script>

<style scoped>

</style>