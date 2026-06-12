<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <article style="padding: 16px">
    <el-row :span="24" style="text-align: left;margin-bottom: 10px;padding: 10px 0 10px 0">
      <el-tabs v-model="activeName">
        <el-tab-pane label="生产进度查看" name="first">
          <vxe-table
              size="mini"
              resizable
              auto-resize
              show-overflow
              border="inner"
              align="center"
              :edit-config="{trigger: 'click', mode: 'row'}"
              :data="processDate">
            <vxe-table-column type="seq" title="#"></vxe-table-column>
            <vxe-table-column field="taskNo" title="任务单号"></vxe-table-column>
            <!--                                      <vxe-table-column field="workshopName" title="车间"></vxe-table-column>-->
            <!--                                        <vxe-table-column field="sectionName" title="工段"></vxe-table-column>-->
            <vxe-table-column field="processNo" title="工序编码"></vxe-table-column>
            <vxe-table-column field="processName" title="工序名称"></vxe-table-column>
<!--            <vxe-table-column field="ratedHour" title="工时"></vxe-table-column>-->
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
            <vxe-table-column field="state" title="生产状态" align="center">
<!--              <template slot-scope="scope">-->
<!--                <el-tag v-if="scope.row.state=='计划'" effect="dark" type="danger">{{ scope.row.state }}</el-tag>-->
<!--                <el-tag v-if="scope.row.state=='生产'" effect="dark" type="warning">{{ scope.row.state }}</el-tag>-->
<!--                <el-tag v-if="scope.row.state=='准备'" effect="dark" type="success">{{ scope.row.state }}</el-tag>-->
<!--                <el-tag v-if="scope.row.state=='自检完成'" effect="plain" type="info">{{ scope.row.state }}</el-tag>-->
<!--                <el-tag v-if="scope.row.state=='完成'" effect="dark" type="info">{{ scope.row.state }}</el-tag>-->
<!--                <el-tag v-if="scope.row.state=='待检'" effect="dark" type="warning">{{ scope.row.state }}</el-tag>-->
<!--              </template>-->
            </vxe-table-column>
            <vxe-table-column field="taskState" title="任务状态" align="center">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.taskState=='正常'" effect="dark" type="success">{{ scope.row.taskState }}
                </el-tag>
                <el-tag v-if="scope.row.taskState=='暂停'" effect="dark" type="danger">{{ scope.row.taskState }}
                </el-tag>
                <el-tag v-if="scope.row.taskState=='已取消'" effect="dark" type="info">{{
                    scope.row.taskState
                  }}
                </el-tag>
              </template>
            </vxe-table-column>
            <vxe-table-column field="inspectionResult" title="检验状态" align="center">
              <template slot-scope="scope">
                <el-tag v-if="!scope.row.inspectionResult" effect="dark" type="info">待检</el-tag>
                <el-tag v-if="scope.row.inspectionResult=='通过'" effect="dark" type="success">
                  {{ scope.row.inspectionResult }}
                </el-tag>
                <el-tag v-if="scope.row.inspectionResult=='报废'" effect="dark" type="danger">
                  {{ scope.row.inspectionResult }}
                </el-tag>
                <el-tag v-if="scope.row.inspectionResult=='返工'" effect="dark" type="warning">
                  {{ scope.row.inspectionResult }}
                </el-tag>
              </template>
            </vxe-table-column>

            <vxe-table-column field="planStartTime" title="计划开始时间"></vxe-table-column>
            <vxe-table-column field="planEndTime" title="计划结束时间"></vxe-table-column>
            <vxe-table-column field="actualStartTime" title="实际开始时间"></vxe-table-column>
            <vxe-table-column field="actualEndTime" title="实际结束时间"></vxe-table-column>

            <vxe-table-column field="processContent"
                              title="工序内容"></vxe-table-column>
          </vxe-table>
        </el-tab-pane>
      </el-tabs>
    </el-row>
  </article>
</template>
​
<script>
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import splitPane from 'vue-splitpane';

export default {
  name: 'progressCheck',
  data() {
    return {
      erpOrderId: '',
      activeName: 'first',
      firstDataName: '',
      processDate: [],
      bomTree: [],
      level: 1,
      workOrderId: '',
      firstDataId: '',
      tableData: [],
      childData: [],
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: '',
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: '',
      dataListSelectionsId: '',
      dataListSelectionsName: '',
      isAloneDelete: ''
    }
  },
  components: {
    singleSelectionTree,
    splitPane
  },
  beforeCreate() {
  },
  created() {
    this.erpOrderId = this.$router.currentRoute.query.id,
    this.getProductProcessList();
  },


  methods: {
    getProductProcessList() {
      this.processDate = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/planEdit/queryProductProcessList'),
        method: 'get',
        params: this.appHttp.adornParams({
          'id': this.erpOrderId,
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
  }
}
</script>