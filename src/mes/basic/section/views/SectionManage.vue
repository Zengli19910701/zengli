<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>

    <single-page footer>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                    placeholder="请输入工段/车间名称进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="margin-right: 10px;width: 80%;">
                  <el-button slot="append"
                             icon="el-icon-search" @click="getDataList"></el-button>
                </el-input>
                <el-button-group>
                  <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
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
            <vxe-button title="新增" type="submit" :circle="true" style="margin-right: 12px" @click="addOrUpdateHandle()"
                        icon="vxe-icon--plus"></vxe-button>
            <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false)"-->
            <!--                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>-->
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table
          slot="body"
          align="center"
          size="small"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :span-method="mergeRowMethod"
          :loading="dataListLoading"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :data="dataList">
        <vxe-table-column
            field="id"
            v-if="false">
        </vxe-table-column>
        <vxe-table-column
            type="checkbox"
            header-align="center"
            align="center"
            width="50">
        </vxe-table-column>
        <vxe-table-column
            field="workshopCombine"
            align="center"
            title="车间"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="sectionCombine"
            align="center"
            title="工段"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="sectionName"
            align="center"
            title="工段名称">
        </vxe-table-column>
        <!--            <vxe-table-column-->
        <!--                    field="hideFlag"-->
        <!--                    align="center"-->
        <!--                    title="隐藏标识"-->
        <!--                    :show-overflow-tooltip="true">-->
        <!--            </vxe-table-column>-->
        <vxe-table-column
            field="remark"
            align="center"
            title="备注"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            fixed="right"
            header-align="center"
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
                @click="deleteHandle(true,scope.row.id, scope.row.sectionName)">删除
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
import addOrUpdate from '../components/AddSection'
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

export default {
  name: 'basSection',
  data() {
    return {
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
    addOrUpdate,
    singleSelectionTree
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
        this.dataListSelectionsName.push(val.records[i].sectionName)
      }
    },

    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basSection/querySectionList'),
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

    deleteHandle(isAloneDelete, id, name) {
      let ids = isAloneDelete ? [id] : this.dataListSelectionsId
      let names = isAloneDelete ? [name] : this.dataListSelectionsName
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对工段名称为&nbsp ${names.join(', ')} &nbsp的工段进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/basSection'),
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
    mergeRowMethod ({ row, _rowIndex, column, visibleData }) {
      const fields = ['workshopCombine']
      const cellValue = row[column.property]
      if (cellValue && fields.includes(column.property)) {
        const prevRow = visibleData[_rowIndex - 1]
        let nextRow = visibleData[_rowIndex + 1]
        if (prevRow && prevRow[column.property] === cellValue) {
          return { rowspan: 0, colspan: 0 }
        } else {
          let countRowspan = 1
          while (nextRow && nextRow[column.property] === cellValue) {
            nextRow = visibleData[++countRowspan + _rowIndex]
          }
          if (countRowspan > 1) {
            return { rowspan: countRowspan, colspan: 1 }
          }
        }
      }
    }

  }
}
</script>