<template>
  <article>
    <split-page>
      <div slot="leftContent">
        <el-input size="small"
                  clearable
                  placeholder="输入关键字过滤分类"
                  v-model.trim="filterText">
        </el-input>
        <el-tree
            empty-text="当前无分类"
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
        <vxe-toolbar custom print export>
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12" class="text-align-left">
                <el-input
                    placeholder="输入订单编号/产品编码-名称进行搜索"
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
          <template v-slot:tools>
            <!--                <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle('',true)"-->
            <!--                            style="text-align: right"-->
            <!--                            icon="vxe-icon&#45;&#45;plus"></vxe-button>-->
            <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false)"-->
            <!--                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>-->
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table
          slot="body"
          size="small"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :data="dataList"
      >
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
            field="orderNo"
            align="center"
            title="订单编号"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="inventoryNo"
            align="center"
            title="产品编码"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="inventoryName"
            align="center"
            title="产品名称"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="qty"
            width="60"
            align="center"
            title="数量"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="planStartTime"
            align="center"
            width="100"
            title="计划开始时间"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="planEndTime"
            align="center"
            width="100"
            title="计划结束时间"
            :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <p v-if="parseInt((new Date().getTime()- new Date(scope.row.planEndTime).getTime()) /1000/60/60/24) >= 0"
               style="background-color: #FF6666">{{ scope.row.planEndTime }}</p>
            <p v-else>{{ scope.row.planEndTime }}</p>
          </template>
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
            title="实际结束时间"
            :show-overflow-tooltip="true">
        </vxe-table-column>

        <vxe-table-column
            align="center"
            title="工单进度"
            :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-progress :text-inside="true" :color="customColors" stroke-linecap="square" :stroke-width="20"
                         :percentage="scope.row.progress*1000/10" style="margin-top: 4px"></el-progress>
          </template>
        </vxe-table-column>


        <vxe-table-column
            field="orderState"
            align="center"
            title="订单状态"
            :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.orderState=='待下发'" effect="dark" type="danger">{{ scope.row.orderState }}
            </el-tag>
            <el-tag v-if="scope.row.orderState=='已取消'" effect="dark" type="info">{{ scope.row.orderState }}
            </el-tag>
            <el-tag v-if="scope.row.orderState=='计划'" effect="dark" type="warning">{{ scope.row.orderState }}
            </el-tag>
            <el-tag v-if="scope.row.orderState=='派工'" effect="dark" type="success">{{ scope.row.orderState }}
            </el-tag>
            <el-tag v-if="scope.row.orderState=='生产'" effect="dark" type="warning">{{ scope.row.orderState }}
            </el-tag>
            <el-tag v-if="scope.row.orderState=='完成'" effect="dark" type="info">{{ scope.row.orderState }}
            </el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
            field="taskState"
            align="center"
            title="任务状态"
            :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.taskState=='正常'" effect="dark" type="success">{{ scope.row.taskState }}
            </el-tag>
            <el-tag v-if="scope.row.taskState=='暂停'" effect="dark" type="danger">{{ scope.row.taskState }}
            </el-tag>
            <el-tag v-if="scope.row.taskState=='已取消'" effect="dark" type="info">{{ scope.row.taskState }}</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
            field="remark"
            align="center"
            title="备注"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="180"
            title="操作">
          <template slot-scope="scope">
            <!--                    <el-button-->
            <!--                            size="mini"-->
            <!--                            type="primary"-->
            <!--                            title="修改"-->
            <!--                            icon="el-icon-edit"-->
            <!--                            @click="addOrUpdateHandle(scope.row.id,false)">-->
            <!--                    </el-button>-->
            <el-button
                size="mini"
                type="text"
                title="下发"
                :disabled="isSubmitDisable||(scope.row.orderState!='待下发')"
                @click="carryOutHandle(scope.row.id)">下发
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="暂停"
                :disabled="isSubmitDisable||(scope.row.taskState=='暂停')||(scope.row.orderState=='待下发')||scope.row.orderState =='已取消'||scope.row.orderState =='完成'"
                @click="stopHandle(scope.row.id)">暂停
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="继续"
                :disabled="isSubmitDisable||(scope.row.taskState=='正常')||scope.row.orderState=='待下发'||scope.row.orderState =='已取消'||scope.row.orderState =='完成'"
                @click="keepOnHandle(scope.row.id)">继续
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="取消"
                :disabled="isSubmitDisable||(scope.row.orderState!='待下发')"
                @click="cancelHandle(scope.row.id)">取消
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
    </split-page>
  </article>
</template>
​
<script>
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

export default {
  data() {
    return {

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
      isSubmitDisable: false,
      isInserting: '',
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
  components: {
    singleSelectionTree
  },

  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val)
    },
  },

  created() {
    this.getTreeData();
    this.getDataList()
  },
  methods: {

    checkTree(data, checked, childChecked) {
      this.firstDataId = data.id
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
        url: this.appHttp.adornAppUrl('/workOrder'),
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
    // 工单下发操作
    carryOutHandle(id) {
      this.$confirm('p', '提示', {
        message: `
                <p style="word-wrap:break-word">
                请确认工单信息，下发后不可取消 ?
                </p>
            `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.isSubmitDisable = true;
        this.appHttp({
          url: this.appHttp.adornAppUrl('/workOrder/carryOut/' + id),
          method: 'post',
          // data: this.$http.adornParams({
          //     'id':id,
          // })
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.$message.success("下发成功");
            this.getDataList()
          } else {
            this.$message.error(data.msg)
          }
        })
        setTimeout(() => {
          this.isSubmitDisable = false
        }, 500)
      })
    },


    stopHandle(id) {
      this.isSubmitDisable = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl('/workOrder/stop/' + id),
        method: 'post',
        // data: this.$http.adornParams({
        //     'id':id,
        // })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.$message.success("已暂停");
          this.getDataList()
        } else {
          this.$message.error(data.msg)
        }
      })
      setTimeout(() => {
        this.isSubmitDisable = false
      }, 500)

    }
    ,

    keepOnHandle(id) {
      this.isSubmitDisable = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl('/workOrder/keepOn/' + id),
        method: 'post',
        // data: this.$http.adornParams({
        //     'id':id,
        // })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.$message.success("操作成功");
          this.getDataList()
        } else {
          this.$message.error(data.msg)
        }
      })
      setTimeout(() => {
        this.isSubmitDisable = false
      }, 500)
    }
    ,

    cancelHandle(id) {
      this.isSubmitDisable = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl('/workOrder/cancel/' + id),
        method: 'post',
        // data: this.$http.adornParams({
        //     'id':id,
        // })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.$message.success("操作成功");
          this.getDataList()
        } else {
          this.$message.error(data.msg)
        }
      })
      setTimeout(() => {
        this.isSubmitDisable = false
      }, 500)

    }

    // deleteHandle(isAloneDelete, id, name) {
    //     let ids = isAloneDelete ? [id] : this.dataListSelectionsId
    //     let names = isAloneDelete ? [name] : this.dataListSelectionsName
    //     this.$confirm('p', '提示', {
    //         message: `
    //             <p style="word-wrap:break-word">
    //             您确定要对&nbsp ${names.join(', ')} &nbsp进行删除操作?
    //             </p>
    //         `,
    //         dangerouslyUseHTMLString: true,
    //         confirmButtonText: '确定',
    //         cancelButtonText: '取消',
    //         type: 'warning'
    //     }).then(() => {
    //         this.appHttp({
    //             url: this.appHttp.adornAppUrl('/basInventory', false),
    //             method: 'delete',
    //             data: this.appHttp.adornParams(ids, false)
    //         }).then(result => {
    //             let data = result.data
    //             if (data && data.code === 40000) {
    //                 this.messageBox && this.messageBox.close()
    //                 this.messageBox = this.$message({
    //                     message: '操作成功',
    //                     type: 'success',
    //                     //duration: 1500,
    //                     onClose: () => {
    //                     }
    //                 })
    //                 this.getDataList()
    //             } else {
    //                 this.messageBox && this.messageBox.close()
    //                 this.messageBox = this.$message.error(data.msg)
    //             }
    //         })
    //     }).catch(() => {
    //     })
    // },


  }
}
</script>