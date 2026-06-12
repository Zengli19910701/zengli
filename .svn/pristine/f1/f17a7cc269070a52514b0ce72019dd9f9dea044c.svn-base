<template>
  <el-dialog
      :title="'工号'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <SelectProject ref="SelectProject" @setDeviceResult="setDeviceResult(arguments)"/>
    <div>
      <vxe-button @click="addStaffHandle" size="mini" plain>新增</vxe-button>
      <vxe-button @click="deleteHandle" :disabled="!dataListSelectionsId.length > 0" size="mini">删除</vxe-button>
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
            @checkbox-change="selectionChangeHandle"
            @checkbox-all="selectionChangeHandle"
        >
          <vxe-table-column type="checkbox" width="60"></vxe-table-column>
          <!--                    <vxe-table-column type="seq" width="60"></vxe-table-column>-->
          <vxe-table-column type="seq" width="60"></vxe-table-column>
<!--          <vxe-table-column field="workshopName" title="车间" align="left"></vxe-table-column>-->
<!--          <vxe-table-column field="sectionName" title="工段"-->
<!--                            class="vxe-select&#45;&#45;panel"></vxe-table-column>-->
          <vxe-table-column field="deviceid" title="设备编号"
                            class="vxe-select--panel"></vxe-table-column>
          <vxe-table-column field="fname" title="设备名称"
                            class="vxe-select--panel"></vxe-table-column>
          <!-- <vxe-table-column field="staffName" title="姓名"
                            align="left"></vxe-table-column>
          <vxe-table-column field="roleName" title="班组角色"
                            align="left"></vxe-table-column> -->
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
 import SelectProject from '../components/SelectProject'
// import selectUser from '@/platform/common/components/select/SelectUserForGroup.vue'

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
      basTeamId: '',
    }
  },

  components: {
    SelectProject,
    // selectUser
  },

  methods: {
    init(id) {
      this.visible = true
      this.basTeamId = id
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

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id)
        this.dataListSelectionsName.push(val.records[i].staffName)
      }
    },
    // 显示
    setDeviceResult(arg){
      let deviceid=arg[0][0].deviceid
      let baswcId=arg[0][0].baswcId
      // this.appHttp({
      //   url: this.appHttp.adornAppUrl('/apsBasWcDevice/staffAdd'),
      //   method: 'post',
      //   params: this.appHttp.adornParams({
      //     'deviceid': deviceid,
      //     'baswcId':baswcId
      //   })
      // }).then(({data}) => {
      //     if (data && data.code === 40000) {
      //       this.messageBox && this.messageBox.close()
      //       this.messageBox = this.$message({
      //         message: '操作成功',
      //         type: 'success',
      //         //duration: 1500,
      //         onClose: () => {
      //         }
      //       })
      //     this.getDataList()
      //     } else {
      //       this.messageBox && this.messageBox.close()
      //       this.messageBox = this.$message.error(data.msg)
      //     }
      // })        
    },
      refresh() {
      // this.search = "";
      this.getDataList();
    },
    getDataList() {
      // this.dataListLoading = true;
      // this.dataList = []
      // this.appHttp({
      //   url: this.appHttp.adornAppUrl('/apsBasWcDevice/queryDeviceStaff'),
      //   method: 'get',
      //   params: this.appHttp.adornParams({
      //     'current': this.current,
      //     'size': this.size,
      //     'search': this.search,
      //     'basTeamId': this.basTeamId,
      //   })
      // }).then(({data}) => {
      //   if (data && data.code === 40000) {
      //     if (data.page !== undefined) {
      //       this.dataList = data.page.records
      //       this.total = data.page.total
      //     } else {
      //       this.dataList = []
      //       this.total = 0
      //     }
      //     this.dataListLoading = false;
      //   } else {
      //     this.dataList = []
      //     this.dataListLoading = false;
      //   }
      // })
    },

    addStaffHandle() {
            this.$nextTick(()=>{
        let baswcId=this.basTeamId;
        this.$refs.apsselectDevice.open(baswcId);
      })
    },

    userSaveHandle(arg) {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/team/addTeamStaff'),
        method: 'post',
        data: this.appHttp.adornData({
          'userList': arg,
          'basTeamId': this.basTeamId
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

    deleteHandle() {
      let ids = this.dataListSelectionsId
      let names = this.dataListSelectionsName
      let wcid=this.basTeamId
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要进行删除工作中心与设备关联操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/apsBasWcDevice/staffDelete'),
          method: 'POST',
          params: this.appHttp.adornParams({
          'deviceids':JSON.stringify(ids),
          'wcid':wcid,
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
            this.getDataList()
            this.dataListSelectionsId = [];
            this.dataListSelectionsName = [];
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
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