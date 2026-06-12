<template>
  <article>
     <!-- 弹窗，新增/修改-->
    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>

    <single-page>
      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
          </vxe-toolbar>

          <el-form :inline="true"  style="margin-top:-53px;">
             <el-form-item>
                <el-input
                    placeholder="请输入工作中心编号/设备编号进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="width: 380px;">
                     </el-input>
                   </el-form-item>

                  <vxe-button 
                 class="searchicon"
                             icon="el-icon-search" 
                             @click="getDataList">
                             </vxe-button>
            
                
                <el-button-group>
                  <el-tooltip 
                 class="refreshicon" 
                  content="重置刷新" 
                  placement="top-start" 
                  effect="light">
                    <el-button 
                               type="media"
                               size="small"
                               icon="el-icon-refresh"
                               @click="refresh()">
                    </el-button>
                  </el-tooltip>
                </el-button-group>

          <template v-slot:tools>
            <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                        icon="vxe-icon--plus"></vxe-button>
            <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"
                        :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
          </template>
       </el-form>
      </div>

      <vxe-table
          slot="body"
          align="center"
          size="small"
          show-overflow
          :print-config={}
          :export-config={}
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
      >
      <vxe-table-column
            type="checkbox"
            field="checkbox"
            width="50"
            fixed="left"
        ></vxe-table-column>  
        <vxe-table-column title="工作中心编号" field="clCodice" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="工作中心名称" field="clDescdl" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="设备编号" field="maCodice" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="设备名称" field="maDesmac" :show-overflow-tooltip="true">
        </vxe-table-column>        
        <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="150"
            title="操作">
          <template slot-scope="scope">
            <el-button
                size="mini"
                type="text"
                title="修改"
                @click="addOrUpdateHandle(scope.row.id)">修改
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.id,scope.row.clDescdl)">删除
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
      <vxe-pager
          slot="footer"
          perfect
          size="small"
          :current-page="current"
          :page-size="size"
          :total="total"
          :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
          @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
  </article>
</template>
​
<script>
import addOrUpdate from '../components/AddwDeviceInfo'

export default {
  name: 'WorkcenterDevice',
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
      isAloneDelete: '',
      clCodice: '',
      clDescdl: '',
      maCodice: '',
      maDesmac: '',
    }
  },
  components: {
    addOrUpdate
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
    currentChangeHandle({type, currentPage, pageSize}) {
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
        this.dataListSelectionsName.push(val.records[i].clDescdl)
      }
    },
    
    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/cdfm'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search': this.search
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
                        您确定要对名称为&nbsp ${names.join(', ')} &nbsp的工作中心信息进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/cdfm'),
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
    }  
  }
}
</script>

