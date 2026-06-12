<template>
  <article>


    <single-page>
      <div slot="header">
    <el-form :inline="true" :model="formInline">
      <div style="height: 13px"></div>
      
    </el-form>
      </div>
      
    <vxe-table
      slot="body"
      align="center"
      size="mini"
      show-overflow
      :print-config="{}"
      :export-config="{}"
      highlight-current-row
      highlight-current-column
      resizable
      row-key
      :loading="dataListLoading"
      :data="dataList"
    >
      <vxe-table-column
        title="序号"
        type="seq"
        width="80px"
      ></vxe-table-column>
     
      <vxe-table-column
        title="异常类型"
        field="atype"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
     
      <vxe-table-column
        title="发起人"
        field="createUser"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
    
      <vxe-table-column
        title="关联设备"
        field="maCodice"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
      <vxe-table-column
        title="关联任务"
        field="laId"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
      <vxe-table-column
        title="接收人"
        field="acceptUser"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
         
    </vxe-table>
    <vxe-pager
      slot="footer"
      perfect
      size="small"
      :current-page="current"
      :page-size="size"
      :total="total"
      :layouts="[
        'PrevPage',
        'JumpNumber',
        'NextPage',
        'FullJump',
        'Sizes',
        'Total',
      ]"
      @page-change="currentChangeHandle"
    ></vxe-pager>
    </single-page>
  </article>
</template>

<script>
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree"

export default {
  name: "Process",
  inject:['reload'],
  data() {
    return {
      
      disabled: true,
      formInline: {
        id:'',
        a_status:'',
        a_type:'',
        emDegree:'',
        createuser:'',
        create_time:'',
        anote:'',
        ma_codice:'',
        la_id:'',
        acceptuser:'',
        dealNote:'',
        accept_time:'',
        close_time:'',
        stop:'',
        rateScore:'',
        pickerOptions:'',
        // {
        //   disabledDate:(time)=>{
        //     return this.dealDisabledDate(time)
        //   }
        
        
      },
      
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 15,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
    };
  },
  components: {
 
    singleSelectionTree
  },
  created() {
    this.getDataList();
  },
  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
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


 scoresHandle(id) {
      this.$refs.scores.init(id)
    },

    getDataList() {
      this.dataList = [];
      // this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.dataListLoading = true;
      // var json = JSON.stringify(this.formInline);
      
      this.appHttp({
        url: this.appHttp.adornAppUrl("/abnPersonlist"),
        method: "get",
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search':  this.formInline,
        
        }),
      }).then(({ data }) => {
        console.log(JSON.stringify(data))
        if (data && data.code === 40000) {
          console.log(2,data);
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },

 
  

    // 新增 / 修改
    addOrUpdateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id)
      })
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
                        您确定要对关联设备为&nbsp ${names.join(', ')} &nbsp的异常进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/abnPersonlist'),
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
            this.getDataList()
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
      })
    },

    onSubmit() {
      this.getDataList();
    },
  
  }    
};
</script>
<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

.el-button--mini,
.el-button--mini.is-round {
  padding: 9px 7px;
}
</style>
