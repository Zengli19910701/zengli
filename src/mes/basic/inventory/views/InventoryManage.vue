<template>
  <article>
    <!--        添加或者更新存货档案-->
    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>

    <split-page>
      <div slot="leftContent">
        <div>
          <el-input size="small"
                    clearable
                    placeholder="输入关键字过滤存货分类"
                    v-model.trim="filterText">
          </el-input>
        </div>

        <el-tree
            empty-text="当前树下无存货分类"
            :data="treeData"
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
                    placeholder="输入名称/编码/规格型号进行搜索"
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
            <vxe-button title="新增" type="submit" :circle="true" :disabled="!firstDataId.length>0"
                        @click="addOrUpdateHandle('',firstDataId)"
                        style="text-align: right"
                        icon="vxe-icon--plus"></vxe-button>
            <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete"
                        @click="deleteHandle(false,'','')"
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
            field="code"
            align="center"
            title="存货编码"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="inventoryName"
            align="center"
            title="存货名称"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="categoryName"
            align="center"
            title="存货类别"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="mainUnit"
            align="center"
            title="主计量单位"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="type"
            align="center"
            title="规格型号"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="isSelfMade"
            align="center"
            title="属性"
            :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.isSelfMade === '-2'" effect="dark" type="info">虚设品号</el-tag>
            <el-tag v-if="scope.row.isSelfMade === '-1'" effect="dark" type="danger">外协件</el-tag>
            <el-tag v-else-if="scope.row.isSelfMade === '0'" effect="dark" type="success">采购件</el-tag>
            <el-tag v-else-if="scope.row.isSelfMade === '1'" effect="dark" type="primary">自制件</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
            field="supplierName"
            align="center"
            title="优选供应商"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="createUserName"
            align="center"
            title="创建人"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="createTime"
            align="center"
            title="创建时间"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <!--                        <vxe-table-column-->
        <!--                                field="hideFlag"-->
        <!--                                align="center"-->
        <!--                                title="隐藏标识"-->
        <!--                                :show-overflow-tooltip="true">-->
        <!--                        </vxe-table-column>-->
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
                @click="addOrUpdateHandle(scope.row.id,scope.row.categoryId)">修改
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.id,scope.row.inventoryName)">删除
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

<script>

import splitPane from 'vue-splitpane';
import addOrUpdate from '../components/AddInventory'

export default {
  name: 'inventory',
  data() {
    return {
      //message实例容器  用于关闭上一个message
      messageBox: null,
      firstDataId: '',
      filterText: '',
      //树状目录默认数据格式修改
      defaultProps: {
        label: 'name',
        id: 'id',
        children: 'children'
      },
      dataList: [],
      current: 1,
      size: 100,
      total: 0,
      //	总条目数
      dataListLoading: false,
      dataListLoading1: false,
      tableData: [],
      treeData: [],
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      search: '',
    };

  },
  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val)
    },
  },
  components: {
    splitPane,
    addOrUpdate,
  },

  created() {
    //获取产品目录
    this.getTreeData();
    this.getDataList();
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

    //分页改变
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList()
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
        this.dataListSelectionsName.push(val.records[i].inventoryName)
      }
    },

    refresh() {
      this.search = '';
      this.getDataList();
    },

    getTreeData() {
      this.treeData = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basInventory/queryTree'),
        method: 'get',
        params: this.appHttp.adornParams({})
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.treeData = data.list
        } else {
          this.treeData = []
        }
      })
    },

    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basInventory'),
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
    addOrUpdateHandle(id, categoryId) {
      console.log(id)
      console.log('categoryId')
      console.log(categoryId)
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id, categoryId)
      });
    },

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
          url: this.appHttp.adornAppUrl('/basInventory'),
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
<style lang="scss" scoped>


.right-content {
  position: absolute;
  left: 0;
  width: auto;
  right: 0;
  padding: 0 5px 10px 5px;
  max-height: 100%;
  overflow-y: auto;

  .el-input-group {
    width: 260px;
  }

  .filter-btn {
    margin: 0;
  }
}

.user-left-menu {
  background-color: #FFF;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 100;
  bottom: 0;
  width: 300px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, .2), 0 0 6px rgba(0, 0, 0, .08);
  border-right: 1px solid rgba(0, 0, 0, 0.2);

  .shrink-btn {
    position: absolute;
    width: 40px;
    height: 50px;
    line-height: 50px;
    text-align: center;
    z-index: 10;
    color: #FFF;
    display: block;
    right: -41px;
    top: 30px;
    cursor: pointer;
    background-color: rgba(0, 0, 0, 0.6);
    border-radius: 0 4px 4px 0;
  }

  .shrink-btn:active {
    transition: opacity 0.2s linear;
    opacity: 0.5;
  }

  .el-tree {
    padding: 0;
    border-bottom: none;
    background: #FFF;
    border-right: none;
    border-left: none;

    .el-tree-node {
      padding-top: 0;

      .el-tree-node__content {
        line-height: 1.5;
        padding: 10px;
        box-sizing: content-box;
      }
    }
  }

  .el-card__body {
    padding: 0;
  }

  .el-card {
    padding: 0;
  }

  .el-menu {
    border: none;

    .el-menu-item {
      padding: 0;
      margin: 0;
    }
  }

  .el-collapse-item__header {
    padding-left: 10px;

    span {
      line-height: inherit;
      margin-right: 10px;
    }
  }

  .el-collapse-item__content {
    padding-bottom: 0;
    font-size: 12px;
  }

  .el-tree-node__label {
    font-size: 12px;
  }

  .col-red {
    background-color: red;
    color: #fff;
  }
}
</style>
