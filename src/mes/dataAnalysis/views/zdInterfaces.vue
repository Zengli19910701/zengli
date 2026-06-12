<template>
  <article>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:tools>
            <el-button round @click="letStart">启 动</el-button>
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table slot="body" align="center" size="small" show-overflow :print-config={} :export-config={}
        highlight-current-row highlight-current-column resizable row-key :loading="dataListLoading" :data="dataList"
        @checkbox-change="selectionChangeHandle" @checkbox-all="selectionChangeHandle">
        <vxe-table-column title="船舶编号" field="shipid" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="船舶名称" field="shipname" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="传递时间" field="ts" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="传递数据" field="recodes" :show-overflow-tooltip="true">
        </vxe-table-column>
      </vxe-table>
      <vxe-pager slot="footer" perfect size="small" :current-page="current" :page-size="size" :total="total"
        :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total',]"
        @page-change="currentChangeHandle"></vxe-pager>
    </single-page>
  </article>
</template>
​
<script>
export default {
  name: 'zdInterfaces',
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: '',
      current: 1,
      size: 18,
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

  },

  created() {
    this.getDataList()
  },
  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    refresh() {
      this.search = ''
      this.getDataList()
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id)
        this.dataListSelectionsName.push(val.records[i].projectName)
      }
    },

    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/zdInterfaces'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size
        })
      }).then(({ data }) => {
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

    letStart() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/zdInterfaces/start'),
        method: 'get',
        params: ''
      }).then(({ data }) => {
        this.getDataList();
      })
    },

    letStop() {

    },
  }
}
</script>
