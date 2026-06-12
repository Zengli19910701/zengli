<template>
  <article>
    <!-- 弹窗，编辑检验记录项-->
    <inspection-record-item-set ref="inspectionRecordItemSet"></inspection-record-item-set>
    <!-- 弹窗，新增/修改-->
    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>

    <split-page>
      <div slot="leftContent">
        <div>
          <el-input size="small"
                    clearable
                    placeholder="输入关键字搜索分类"
                    v-model.trim="filterText">
          </el-input>
        </div>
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
                    placeholder="输入检验项名称或工具进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="width: 80%;">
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
            <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                        :disabled="!firstDataId.length>0" style="text-align: right"
                        icon="vxe-icon--plus"></vxe-button>
            <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete"
                        @click="deleteHandle(false)"
                        :disabled="dataListSelectionsId.length <= 0"
                        style="margin-right: 12px"></vxe-button>
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table
          slot="body"
          size="small"
          show-overflow
          :print-config={}
          :export-config={}
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :span-method="mergeRowMethod"
          :loading="dataListLoading"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :data="dataList"
      >
        <vxe-table-column
            type="checkbox"
            header-align="center"
            align="center"
            width="50">
        </vxe-table-column>
        <vxe-table-column
            field="id"
            v-if="false">
        </vxe-table-column>
        <vxe-table-column
            field="checkItemName"
            align="center"
            title="检验项名称"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="categoryName"
            align="center"
            title="种类名称"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="tools"
            align="center"
            title="检验工具"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="standardContent"
            align="center"
            title="检验标准"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="inspectionFlag"
            align="center"
            title="检验类别"
            :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.inspectionFlag == '0'" type="primary" effect="dark">专检</el-tag>
            <el-tag v-else-if="scope.row.inspectionFlag == '1'" type="info" effect="dark">自检</el-tag>
            <!--                                    <el-tag v-else-if="scope.row.inspectionFlag == '2'" type="success" effect="dark">互检</el-tag>-->
            <!--                                    <el-tag v-else-if="scope.row.inspectionFlag == '3'" type="danger" effect="dark">军检</el-tag>-->
          </template>
        </vxe-table-column>
        <!--                            <vxe-table-column-->
        <!--                                    field="hideFlag"-->
        <!--                                    align="center"-->
        <!--                                    title="隐藏标识"-->
        <!--                                    :show-overflow-tooltip="true">-->
        <!--                            </vxe-table-column>-->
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
            width="200"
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
                title="检验记录项"
                @click="inspectionRecordItemSetHandle(scope.row.id)">检验记录项
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.id)">删除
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
import inspectionRecordItemSet from '../conponents/InspectionRecordItemSet'
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import addOrUpdate from '../conponents/AddOrUpdate'

export default {
  data() {
    return {
      maxHeight: document.documentElement.clientHeight - 186,
      filterText: '',
      defaultProps: {
        label: 'name',
        id: 'id',
        children: 'children'
      },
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

    }
  },
  components: {
    singleSelectionTree,
    addOrUpdate,
    inspectionRecordItemSet,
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
      this.firstDataId = ''
      this.firstDataName = ''
      this.getDataList()
    },
    getTreeData() {
      this.tableData = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/inventoryCategory/queryTree'),
        method: 'get',
        params: this.appHttp.adornParams({})
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.tableData = data.list
        } else {
          this.treeData = []
        }
      })
    },

    getSelectedDataId(val) {
      this.firstDataId = val
      this.getDataList()
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id)
        this.dataListSelectionsName.push(val.records[i].checkItemName)
      }
    },

    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/inspectionStandard'),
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

    // 新增 / 修改
    addOrUpdateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id, this.firstDataId)
      })
    },

    // 检验记录项
    inspectionRecordItemSetHandle(id) {
      this.$nextTick(() => {
        this.$refs.inspectionRecordItemSet.init(id)
      })
    },

    deleteHandle(isAloneDelete, id) {
      let ids = isAloneDelete ? [id] : this.dataListSelectionsId
      // let names = isAloneDelete ? [name] : this.dataListSelectionsName
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对所选进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/inspectionStandard'),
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

    mergeRowMethod({row, _rowIndex, column, visibleData}) {
      const fields = ['checkItemName']
      const cellValue = row[column.property]
      if (cellValue && fields.includes(column.property)) {
        const prevRow = visibleData[_rowIndex - 1]
        let nextRow = visibleData[_rowIndex + 1]
        if (prevRow && prevRow[column.property] === cellValue) {
          return {rowspan: 0, colspan: 0}
        } else {
          let countRowspan = 1
          while (nextRow && nextRow[column.property] === cellValue) {
            nextRow = visibleData[++countRowspan + _rowIndex]
          }
          if (countRowspan > 1) {
            return {rowspan: countRowspan, colspan: 1}
          }
        }
      }
    }
  }
}
</script>