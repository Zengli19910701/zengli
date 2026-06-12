<template>
  <article style="padding: 16px">
    <el-row :gutter="10">
                  <el-col :span="24" class="align-right">
                      <el-button type="primary"
                                 icon="el-icon-info"
                                 title="排程完成"
                                 size="small"
                                 @click="finishHandle"
                                 :disabled="disabled"
                      >排程完成
                      </el-button>
                      <!--                    <el-button type="primary"-->
                      <!--                               icon="el-icon-view"-->
                      <!--                               title="expandAll"-->
                      <!--                               size="small"-->
                      <!--                               @click="$refs.xTree.setAllTreeExpand(true)">expandAll-->
                      <!--                    </el-button>-->
                  </el-col>
    </el-row>

    <el-row :span="24" style="text-align: left;margin-bottom: 10px;padding: 10px 0 10px 0">
      <el-tabs v-model="activeName">
        <el-tab-pane label="主细部计划排程" name="first" style="min-height: 700px">
          <div class="split-pane">
            <split-pane :default-percent='30' :max-percent="50" :min-percent="20" split="vertical">
              <template slot="paneL">
                <el-col :span="24">
                  <vxe-table
                      border="full"
                      resizable
                      keep-source
                      auto-resize
                      size="mini"
                      highlightCurrentRow
                      @current-change="currentBomNodeChange"
                      show-overflow
                      ref="xTree"
                      :edit-rules="validRules1"
                      @edit-closed="editClosedEventA"
                      :tree-config="{children: 'children', expandAll: true, line: true,}"
                      :edit-config="{trigger: 'click', mode: 'row'}"
                      :checkbox-config="{labelField: 'id'}"
                      :data="bomTree">
                    <!--                <vxe-table-column type="checkbox" title="ID" tree-node></vxe-table-column>-->
                    <vxe-table-column field="name" title="编码-名称" tree-node></vxe-table-column>
                    <vxe-table-column field="planStartTime" title="计划开始时间"
                                      :edit-render="{name: '$input', props: {disabled: disabled,type: 'date'}} "
                                      width="120"></vxe-table-column>
                    <vxe-table-column field="planEndTime" title="计划结束时间"
                                      :edit-render="{name: '$input', props: {disabled: disabled,type: 'date'}}"
                                      width="120"></vxe-table-column>
                  </vxe-table>
                </el-col>
              </template>
              <template slot="paneR">
                <vxe-table
                    @cell-click="cellClickHandle"
                    size="mini"
                    resizable
                    :max-height="maxHeight"
                    auto-resize
                    :edit-rules="validRules2"
                    keep-source
                    ref="xTable"
                    align="center"
                    show-overflow
                    border="inner"
                    @edit-closed="editClosedEventB"
                    :edit-config="{trigger: 'click', mode: 'row'}"
                    :data="processDate">
                  <vxe-table-column type="seq" width="60"></vxe-table-column>
                  <vxe-table-column field="taskNo" title="任务单号"></vxe-table-column>
<!--                  <vxe-table-column field="sectionName" title="工段"></vxe-table-column>-->
                  <vxe-table-column field="processNo" title="工序编码"></vxe-table-column>
                  <vxe-table-column field="processName" title="工序名称"></vxe-table-column>
                  <vxe-table-column field="ratedHour" title="工时"></vxe-table-column>
                  <vxe-table-column
                      field="productionMode"
                      align="center"
                      title="生产方式">
                    <template slot-scope="scope">
                      <el-tag v-if="scope.row.productionMode === 1" type="danger" effect="dark">自制</el-tag>
                      <el-tag v-if="scope.row.productionMode === 0" type="primary" effect="dark">外协
                      </el-tag>
                    </template>
                  </vxe-table-column>
                  <vxe-table-column field="planStartTime" title="计划开始时间"
                                    :edit-render="{name: '$input', props: {disabled: disabled,type: 'date'}}"></vxe-table-column>
                  <vxe-table-column field="planEndTime" title="计划结束时间"
                                    :edit-render="{name: '$input', props: {disabled: disabled,type: 'date'}}"></vxe-table-column>
                  <vxe-table-column field="processContent" title="工序内容"></vxe-table-column>
                </vxe-table>
              </template>
            </split-pane>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-row>
  </article>
</template>

<script>
export default {
  name: "PlanEditRouter",
  data() {
    return {
      disabled: false,
      sectionId: '',
      teamList: [],
      workOrderId: '',
      tecBomId: '',
      bomTree: [],
      isAloneDelete: '',
      activeName: 'first',
      processDate: [],
      validRules1: {
        planStartTime: [
          { required: true, message: '日期必须填写' }
        ],
        planEndTime: [
          { required: true, message: '日期必须填写' }
        ]
      },
      validRules2: {
        planStartTime: [
          { required: true, message: '日期必须填写' }
        ],
        planEndTime: [
          { required: true, message: '日期必须填写' }
        ]
      }
    }
  },

  components: {},

  created() {
    this.workOrderId = this.$router.currentRoute.query.workOrderId
    this.init()
    this.getBomTree();
  },

  methods: {

    init() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/workOrder/' + this.workOrderId),
        methods: 'get'
      }).then(({data}) => {
        if (data && data.code === 40000) {
          if (data.instance.orderState != '计划') {
            this.disabled = true;
          } else {
            this.disabled = false;
          }
        }else {
          this.disabled = false
        }
      })
    },

    //获取bom树形数据
    getBomTree() {
      this.bomTree = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/planEdit/queryBOMSelfMadeTreeByWorkOrderId'),
        method: 'get',
        params: this.appHttp.adornParams({
          'workOrderId': this.workOrderId
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.bomTree = data.list
        } else {
          this.bomTree = []
        }
      })
    },

    getBomNodeProcessList() {
      this.processDate = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/planEdit/queryBomNodeProcessList'),
        method: 'get',
        params: this.appHttp.adornParams({
          'tecBomId': this.tecBomId,
          'workOrderId': this.workOrderId
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.processDate = data.list
          // this.total = data.page.total
        } else {
          this.processDate = []
        }
      })
    },

    currentBomNodeChange(row) {
      this.tecBomId = row.row.tecBomId
      this.getBomNodeProcessList()
    },

    editClosedEventA({row, column}) {
      if ((row.planStartTime!=null||row.planEndTime!=null) && row.planStartTime > row.planEndTime) {
        this.$message.warning("计划开始时间不能大于计划结束时间");
        this.getBomTree()
      } else {
        let xTree = this.$refs.xTree;
        let field = column.property
        let cellValue = row[field]
        // 判断单元格值是否被修改
        if (xTree.isUpdateByRow(row, field)) {
          setTimeout(() => {
            this.appHttp({
              url: this.appHttp.adornAppUrl('/planEdit/action/updateBomNodeInfo'),
              method: 'put',
              data: this.appHttp.adornData({
                'id': row.id,
                'planStartTime': row.planStartTime,
                'planEndTime': row.planEndTime
              })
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
              } else {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message.error(data.msg)
                // this.getBomNodeProcessList()
              }
            })
            // 局部更新单元格为已保存状态
            this.$refs.xTree.reloadRow(row, null, field)
          }, 300)
        }
      }
    },



    editClosedEventB({row, column}) {
      if ((row.planStartTime != null || row.planEndTime != null) && row.planStartTime > row.planEndTime) {
        this.$message.warning("计划开始时间不能大于计划结束时间");
        this.getBomNodeProcessList()
      } else {
        let xTable = this.$refs.xTable;
        let field = column.property
        let cellValue = row[field]
        // 判断单元格值是否被修改
        if (xTable.isUpdateByRow(row, field)) {
          setTimeout(() => {
            this.appHttp({
              url: this.appHttp.adornAppUrl('/planEdit/action/updateScRouteInfo'),
              method: 'put',
              data: this.appHttp.adornData({
                'id': row.id,
                'planStartTime': row.planStartTime,
                'planEndTime': row.planEndTime
              })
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
              } else {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message.error(data.msg)
                // this.getBomNodeProcessList()
              }
            })
            // 局部更新单元格为已保存状态
            this.$refs.xTable.reloadRow(row, null, field)
          }, 300)
        }
      }
    },

    cellClickHandle(row) {
      this.teamList = [];
      // alert(row.row.sectionId)
      this.sectionId = row.row.sectionId;
      this.getTeamList();
    },

    finishHandle() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/planEdit/planEditEnd'),
        method: 'put',
        data: this.appHttp.adornParams({
          'workOrderId': this.workOrderId,
        })
      }).then(result => {
        let data = result.data
        if (data && data.code === 40000) {
          this.disabled = true
          this.$message.success(data.msg)
        } else {
          this.disabled = false;
          this.$message.error(data.msg)

        }
      })
    },
  }
}
</script>

<style scoped>

</style>