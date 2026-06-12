<template>
  <el-dialog
      :title="'设备排产任务'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="1500px"
      append-to-body>
    <div>
      <div>
        <vxe-table
            style="margin-top: 10px"
            border
            resizable
            keep-source
            ref="xTable"
            align="left"
            size="mini"
            :data="dataList"
        >
          <!-- <vxe-table-column type="seq" width="60"></vxe-table-column> -->
<!--          <vxe-table-column field="workshopName" title="车间" align="left"></vxe-table-column>-->
<!--          <vxe-table-column field="sectionName" title="工段"-->
<!--                            class="vxe-select&#45;&#45;panel"></vxe-table-column>-->
          <!-- <vxe-table-column field="deviceid" title="设备编号" -->
                            <!-- class="vxe-select--panel"></vxe-table-column> -->
          <!-- <vxe-table-column field="fname" title="设备名称" -->
                            <!-- class="vxe-select--panel"></vxe-table-column> -->
          <!-- <vxe-table-column field="staffName" title="姓名"
                            align="left"></vxe-table-column>
          <vxe-table-column field="roleName" title="班组角色"
                            align="left"></vxe-table-column> -->
          <vxe-table-column
          title="任务状态"
          field="laStatus"
          align="center"
          min-width="4%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.laStatus === '05'" effect="dark">未计划</el-tag>
            <el-tag v-if="scope.row.laStatus === '10'" effect="dark">已计划</el-tag>
            <el-tag v-if="scope.row.laStatus === '15'" effect="dark">已派工</el-tag>
            <el-tag v-if="scope.row.laStatus === '20'" effect="dark">已领取</el-tag>
            <el-tag v-if="scope.row.laStatus === '23'" effect="dark">暂停</el-tag>
            <el-tag v-if="scope.row.laStatus === '25'" effect="dark">加工开始</el-tag>
            <el-tag v-if="scope.row.laStatus === '30'" effect="dark">提交首检</el-tag>
            <el-tag v-if="scope.row.laStatus === '35'" effect="dark">首检不通过</el-tag>
            <el-tag v-if="scope.row.laStatus === '40'" effect="dark">首检通过</el-tag>
            <el-tag v-if="scope.row.laStatus === '45'" effect="dark">提交专检</el-tag>
            <el-tag v-if="scope.row.laStatus === '48'" effect="dark">正在专检</el-tag>
            <el-tag v-if="scope.row.laStatus === '50'" effect="dark">任务完成</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          align="center"
          :show-overflow-tooltip="true"
        />
        <vxe-table-column
          title="工序名称"
          field="opname"
          align="center"
          :show-overflow-tooltip="true"
        />
        <vxe-table-column
          title="订单号"
          field="olCodice"
          align="center"
          :show-overflow-tooltip="true"
          sortable
        />
        <vxe-table-column
          title="项目名称"
          field="projectname"
          align="center"
          :show-overflow-tooltip="true"
          sortable
        />
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          align="center"
          :show-overflow-tooltip="true"
          sortable
        />
        <!-- <vxe-table-column
        title="排程状态"
        field="scheduleOrderStatus"
        align="center"
        :show-overflow-tooltip="true"
        sortable
        >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.scheduleOrderStatus === '已排程'" effect="light">已排程</el-tag>
          <el-tag v-if="scope.row.scheduleOrderStatus === '未排程'" effect="dark">未排程</el-tag>
        </template>
      </vxe-table-column> -->
        <vxe-table-column
          title="排程开始时间"
          field="scheduleBeginTime"
          align="center"
          :show-overflow-tooltip="true"
          :formatter="FormData"
          sortable
          :edit-render="{
            name: '$input',
            props: { type: 'datetime' },
          }"
        />
        <vxe-table-column
          title="排程结束时间"
          field="scheduleEndTime"
          align="center"
          :formatter="FormData"
          sortable
          :edit-render="{
            name: '$input',
            props: { type: 'datetime' },
          }"
        />
        <vxe-table-column
          title="工作中心"
          field="clCodice"
          align="center"
          :show-overflow-tooltip="true"
          sortable
          :edit-render="{
            name: 'select',
            options: wclist,
            optionProps: { value: 'wcno', label: 'wcname' },
          }"
        />
        <vxe-table-column
          title="设备编号"
          field="maCodice"
          align="center"
          :show-overflow-tooltip="true"
          :edit-render="{
            name: 'select',
            options: devlist,
            optionProps: { value: 'devnum', label: 'devname' },
          }"
        />
        <!-- <vxe-table-column
          title="检验组"
          field="checkGroup"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :edit-render="{
            name: 'select',
            options: cklist,
            optionProps: { value: 'testgroupno', label: 'testgroupname' },
          }"
        /> -->
        <vxe-table-column
          title="定额单件工时"
          field="cpRaTime"
          align="center"
          :show-overflow-tooltip="true"
        />
        <vxe-table-column
          title="数量"
          field="laQntprv"
          align="center"
          :show-overflow-tooltip="true"
        />
        <!-- <vxe-table-column
          title="备注"
          field="bz"
          align="center"
          :show-overflow-tooltip="true"
          :edit-render="{
            name: 'input',
          }"
        /> -->
        </vxe-table>
        <vxe-pager
            style="padding: 20px"
            perfect
            size="mini"
            :loading="dataListLoading"
            :current-page="current"
            :page-size="size"
            :total="total"
            :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
            @page-change="currentChangeHandle"
        ></vxe-pager>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
<!--            <el-button type="primary" @click="">保存并关闭</el-button>-->
      <!--            <el-button @click="closeHandle">取消</el-button>-->
      </span>
    <!-- <select-user ref="selectUser" @submit="userSaveHandle(arguments)"></select-user> -->
  </el-dialog>
</template>
​
<script>

export default {
  data() {
    return {
      dataList: [],
      typeList: [
        // {label: '', value: ''},
        {label: '勾选', value: '1'},
        {label: '填空', value: '0'}
      ],

      search: '',
      current: 1,
      size: 10,
      total: 0,

      dataListLoading: false,

      dataListSelectionsId: '',
      dataListSelectionsName: '',

      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      devCode: '',
      month:'',
      
    }
  },

  components: {
  },

  methods: {
    init(id,month) {
      this.visible = true
      this.devCode = id
      this.month=month
      this.current = 1;
      this.size = 10;
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      this.getDataList()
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
      // this.search = "";
      this.getDataList();
    },
    getDataList() {
      this.dataListLoading = true;
      this.dataList = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/ApsBom/queryDeviceTask'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search': this.search,
          'devCode': this.devCode,
          'month':this.month,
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
          this.dataListLoading = false;
        } else {
          this.dataList = []
          this.dataListLoading = false;
        }
      })
    },


    userSaveHandle(arg) {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/team/addTeamStaff'),
        method: 'post',
        data: this.appHttp.adornData({
          'userList': arg,
          'devCode': this.devCode
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: 'success',
            duration: 1500
          });
          this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }
      })
    },

    closeHandle() {
      this.visible = false;
    },


  }
}
</script>
<style scoped>

/*//选择框*/
.vxe-select--panel {
  z-index: 9997 !important
}
</style>