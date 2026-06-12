<template>
  <article>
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
                      placeholder="输入检验项名称进行搜索"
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
              <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                          :disabled="!firstDataId.length>0" style="text-align: right"
                          icon="vxe-icon--plus"></vxe-button>
              <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle"
                          :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
            </template>
          </vxe-toolbar>
        </div>

          <vxe-table
              slot="body"
              size="small"
              show-overflow
              :print-config={}
              :export-config={}              highlight-current-row
              highlight-current-column
              resizable
              row-key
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
                    @click="deleteHandle(true,scope.row.id,scope.row.checkItemName)">删除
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
import mesConfig from '@/mes.config.js'
import addOrUpdate from '../conponents/AddCheckItem'
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

export default {
  name: 'CheckItemManage',
  data() {
    return {
      maxHeight: document.documentElement.clientHeight - 186,
      isSideTreeSelect: mesConfig.isSideTreeSelect,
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
    addOrUpdate,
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
      this.firstDataName = data.name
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
        url: this.appHttp.adornAppUrl('/checkItem'),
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
        this.$refs.addOrUpdate.init(id, this.firstDataId, this.firstDataName)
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
                        您确定要对&nbsp ${names.join(', ')} &nbsp进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/checkItem'),
          method: 'delete',
          data: this.appHttp.adornParams(ids, false)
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