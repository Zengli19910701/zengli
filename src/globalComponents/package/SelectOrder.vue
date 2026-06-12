<template>
  <el-dialog
      :title="'订单选择'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <!-- 弹窗，新增/修改-->
    <vxe-table
        size="mini"
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        max-height="800px"
        row-key
        :loading="dataListLoading"
        @current-change="rowClickHandle"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
        :data="dataList">
      <!--              <vxe-table-column-->
      <!--                  type="checkbox"-->
      <!--                  header-align="center"-->
      <!--                  align="center"-->
      <!--                  width="50">-->
      <!--              </vxe-table-column>-->
      <vxe-table-column
          type="seq"
          align="center"
          width="60">
      </vxe-table-column>
      <vxe-table-column
          field="id"
          v-if="false">
      </vxe-table-column>
      <vxe-table-column
          field="projectCode"
          align="center"
          title="项目代码">
      </vxe-table-column>
      <vxe-table-column
          field="orderNo"
          align="center"
          title="订单编号">
      </vxe-table-column>
      <vxe-table-column
          field="inventoryNo"
          align="center"
          title="产品编码">
      </vxe-table-column>
      <vxe-table-column
          field="inventoryName"
          align="center"
          title="产品名称">
      </vxe-table-column>
      <vxe-table-column
          field="planStartTime"
          align="center"
          title="计划开始时间">
      </vxe-table-column>
      <vxe-table-column
          field="planEndTime"
          align="center"
          width="100"
          title="计划结束时间">
      </vxe-table-column>
      <vxe-table-column
          field="actualStartTime"
          align="center"
          title="实际开始时间"
          :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
          field="actualEndTime"
          align="center"
          title="实际结束时间">
      </vxe-table-column>
      <vxe-table-column
          field="state"
          align="center"
          title="订单状态">
      </vxe-table-column>
      <vxe-table-column
          field="remark"
          align="center"
          title="备注">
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

    <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
  </el-dialog>
</template>
​
<script>

export default {
  name: 'SelectOrder',
  data() {
    return {

      visible: false,

      orderInfo: [],
      isSubmitDisable: false,
      customColors: [
        {color: '#f56c6c', percentage: 20},
        {color: '#e6a23c', percentage: 40},
        {color: '#5cb87a', percentage: 60},
        {color: '#1989fa', percentage: 80},
        {color: '#6f7ad3', percentage: 100}
      ],

      filterText: '',
      defaultProps: {
        label: 'name',
        id: 'id',
        children: 'children'
      },
      isDisabled: false,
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

  },

  methods: {

    init() {
      this.visible = true;
      // this.getTreeData();
      this.getDataList()
    },

    checkTree(data, checked, childChecked) {
      this.firstDataId = data.id
      this.dataList1SetNull();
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

    scopeChange() {

    },

    rowClickHandle(val) {
      this.orderInfo = val.row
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

    getSelectedDataName() {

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
        url: this.appHttp.adornAppUrl('/package/queryErpOrderList'),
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

    dataFormSubmit() {
      this.$emit('setValue', this.orderInfo)
      this.visible = false;
    }

  }
}
</script>