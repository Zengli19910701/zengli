<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <article>
    <split-complex-page>
      <div slot="leftContent">
        <el-input size="small"
                  clearable
                  placeholder="输入关键字订单分类"
                  v-model.trim="filterText">
        </el-input>
        <el-tree
            empty-text="当前无订单分类"
            :data="tableData"
            :render-after-expand="false"
            :props="defaultProps"
            node-key="id"
            :default-expand-all="false"
            :expand-on-click-node="false"
            :check-on-click-node="true"
            :check-strictly="true"
            :highlight-current="true"
            :filter-node-method="filterNode"
            ref="selectTree"
            accordion
            @check-change="checkTree">
        </el-tree>
      </div>

      <div slot="header">
        <vxe-toolbar>
          <!--                        <vxe-toolbar custom print export>-->
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                    placeholder="输入订单编号/编码/产品编码/名称进行搜索"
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
          <!--              <template v-slot:tools>-->
          <!--                <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle('')"-->
          <!--                            :disabled="!firstDataId.length>0" style="text-align: right"-->
          <!--                            icon="vxe-icon&#45;&#45;plus"></vxe-button>-->
          <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete"-->
          <!--                            @click="deleteHandle(false)"-->
          <!--                            :disabled="dataListSelectionsId.length <= 0"-->
          <!--                            style="margin-right: 12px"></vxe-button>-->
          <!--              </template>-->
        </vxe-toolbar>
      </div>

      <div slot="body">

        <vxe-table
            border
            size="mini"
            show-overflow
            export-config
            highlight-current-row
            highlight-current-column
            :height="upTableHeight"
            @current-change="handleCurrentChange"
            @checkbox-change="selectionChangeHandle"
            @checkbox-all="selectionChangeHandle"
            :data="dataList">
          <!--                        <vxe-table-column type="checkbox" width="60"></vxe-table-column>-->
          <vxe-table-column type="seq" width="60" align="center"></vxe-table-column>
          <vxe-table-column field="orderNo" title="订单编号"></vxe-table-column>
          <vxe-table-column field="inventoryNo" title="存货编号"></vxe-table-column>
          <vxe-table-column field="inventoryName" title="存货名称"></vxe-table-column>
          <vxe-table-column field="qty" title="订单数量"></vxe-table-column>
          <vxe-table-column field="planStartTime" title="计划开始时间"></vxe-table-column>
          <vxe-table-column field="planEndTime" title="计划结束时间"></vxe-table-column>
          <!--                            <vxe-table-column field="orderState" title="订单状态"></vxe-table-column>-->
        </vxe-table>
        <vxe-pager
            perfect
            size="small"
            :current-page="current"
            :page-size="size"
            :total="total"
            :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
            @page-change="currentChangeHandle"
        ></vxe-pager>

        <vxe-table
            border
            highlight-current-row
            highlight-current-column
            size="mini"
            show-overflow
            resizable
            :height="downTableHeight"
            :data="childData">
          <vxe-table-column type="checkbox" width="60"></vxe-table-column>
          <vxe-table-column field="orderNo" title="工作令号"></vxe-table-column>
          <vxe-table-column field="inventoryNo" title="存货编号"></vxe-table-column>
          <vxe-table-column field="inventoryName" title="存货名称"></vxe-table-column>
          <vxe-table-column field="qty" title="订单数量"></vxe-table-column>
          <vxe-table-column field="planStartTime" title="计划开始时间"></vxe-table-column>
          <vxe-table-column field="planEndTime" title="计划结束时间"></vxe-table-column>
          <vxe-table-column field="orderState" title="订单状态"></vxe-table-column>
          <vxe-table-column field="taskState" title="任务状态"></vxe-table-column>
          <vxe-table-column title="操作" width="220" align="center">
            <template slot-scope="scope">
              <el-button v-if="scope.row.orderState=='计划'" type="text" size="mini" status="warning"
                         :disabled="scope.row.taskState != '正常'"
                         @click="schedulingHandle(scope.row)">计划排程
              </el-button>
              <el-button v-if="scope.row.orderState=='计划'" type="text" size="mini" status="warning"
                         :disabled="scope.row.taskState != '正常'"
                         @click="ganttView(scope.row)">gantt计划排程
              </el-button>
              <el-button v-if="scope.row.orderState=='派工'" type="text" size="mini" status="warning"
                         :disabled="scope.row.taskState != '正常'"
                         @click="schedulingHandle(scope.row)">计划查看
              </el-button>
              <el-button v-if="scope.row.orderState=='派工'" type="text" size="mini" status="warning"
                         :disabled="scope.row.taskState != '正常'"
                         @click="ganttView(scope.row)">gantt计划查看
              </el-button>
              <el-button v-if="scope.row.orderState=='生产'" type="text" size="mini" status="warning"
                         :disabled="scope.row.taskState != '正常'"
                         @click="schedulingHandle(scope.row)">计划查看
              </el-button>
              <el-button v-if="scope.row.orderState=='生产'" type="text" size="mini" status="warning"
                         :disabled="scope.row.taskState != '正常'"
                         @click="ganttView(scope.row)">gantt计划查看
              </el-button>
              <el-button v-if="scope.row.orderState=='准备'" type="text" size="mini" status="success"
                         :disabled="scope.row.taskState != '正常'"
                         @click="schedulingHandle(scope.row)">计划查看
              </el-button>
              <el-button v-if="scope.row.orderState=='准备'" type="text" size="mini" status="success"
                         :disabled="scope.row.taskState != '正常'"
                         @click="ganttView(scope.row)">gantt计计划查看
              </el-button>
              <el-button v-if="scope.row.orderState=='完成'" type="text" size="mini" status="info"
                         :disabled="scope.row.taskState != '正常'"
                         @click="schedulingHandle(scope.row)">计划查看
              </el-button>
              <el-button v-if="scope.row.orderState=='完成'" type="text" size="mini" status="info"
                         :disabled="scope.row.taskState != '正常'"
                         @click="ganttView(scope.row)">gantt计划查看
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
            perfect
            size="small"
            :current-page="current"
            :page-size="size"
            :total="total"
            :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
            @page-change="currentChangeHandle"
        ></vxe-pager>
      </div>
    </split-complex-page>
  </article>
</template>
​
<script>
import mesConfig from '@/mes.config.js'
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import splitPane from 'vue-splitpane';
import {Alert} from "element-ui";

export default {
  name: 'Menu',
  data() {
    return {
      upTableHeight: (document.documentElement.clientHeight - 100) / 2,
      downTableHeight: document.documentElement.clientHeight - (document.documentElement.clientHeight - 100) / 2 - 226,
      isSideTreeSelect: mesConfig.isSideTreeSelect,
      filterText: '',
      defaultProps: {
        label: 'name',
        id: 'id',
        children: 'children'
      },
      disabled: false,
      firstDataName: '',
      processDate: [],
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

      data: {
        path: '',
        name: '',
        title: '',
        url: 'mes/production/planEdit/components/PlanEditRouter'
      },
    }
  },
  components: {
    singleSelectionTree,
    splitPane
  },

  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val)
    },
  },


  created() {
    this.getDataList();
    this.getTreeData();
  },


  methods: {

    filterNode(value, data) {
      if (!value) return true
      return data.name.indexOf(value) !== -1
    },

    checkTree(data, checked, childChecked) {
      this.firstDataId = data.id
      this.childData = []
      this.getDataList();
    },

    handleCurrentChange(val) {
      this.erpOrderId = val.row.id;
      this.getChildList()
    },

    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },

    //分页改变
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    refresh() {
      this.search = '';
      this.getDataList()
    },

    selectionChangeHandle() {

    },

    getTreeData() {
      this.tableData = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basInventory/queryTree'),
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

    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/erpOrder'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search': this.search,
          'firstDataId': this.firstDataId,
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

    getSelectedDataId(val) {
      this.firstDataId = val
      this.getDataList()
    },

    getSelectedDataName() {

    },
    getSelectedDataIsLeaf(val) {
      this.isLeaf = val;
    },

    selectChange(val) {
      this.roomId = val;
      this.getDataList();
    },

    getChildList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/planEdit/erpOrderDetail'),
        method: 'get',
        params: this.appHttp.adornParams({
          'erpOrderId': this.erpOrderId,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.childData = data.page.records
          } else {
            this.childData = []
          }
        } else {
          this.childData = []
        }
      })

      // setTimeout(() => {
      //     row.childData = this.childData
      //     resolve()
      // }, 500)
    },
    ganttView(row) {

      if (row.orderState == '计划') {
        this.data.title = row.orderNo + ' 计划编制';
        console.log(row)
        this.$router.push({name: 'dhtGant', params: {orderNo: row.orderNo, flag: true, editFlag: 1}})


      } else {
        this.data.title = row.orderNo + ' 计划查看';
        this.$router.push({name: 'dhtGant', params: {orderNo: row.orderNo, flag: false, editFlag: 0}})
      }


    },
    schedulingHandle(row) {
      if (row.orderState == '计划') {
        this.data.title = row.orderNo + ' 计划编制';
      } else {
        this.data.title = row.orderNo + ' 计划查看';
      }
      this.data.path = row.id + "1";
      this.data.name = row.id + "1"

      this.$router.createDynamicRoute(this.data, {'workOrderId': row.id, 'orderState': row.orderState}, true)
      // this.$router.push({name: 'PlanEdit', params: {workOrderId: row.id}});
      // this.getBomTree();
    },
  }
}
</script>
<style>
.page {
  position: absolute;
  bottom: 0;
  left: 16px;
  width: calc(100% - 32px);
}

</style>
