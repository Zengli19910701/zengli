<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update ref="addOrUpdate" @refreshDataList="getTreeData()"></add-or-update>
    <categoryMove ref="categoryMove" @refreshDataList="getTreeData()"></categoryMove>

    <single-page :footer="false">
      <div slot="header">
        <vxe-toolbar custom print export>
          <template v-slot:tools>
            <vxe-button title="新增顶级分类" type="submit" :circle="true" @click="addOrUpdateHandle('','','1')"
                        style="margin-right: 12px"
                        icon="vxe-icon--plus"></vxe-button>
            <!--                <vxe-button title="批量删除" type="submit" circle="true" icon="el-icon-delete" @click="deleteHandle"-->
            <!--                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>-->
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table
          slot="body"
          show-overflow
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :print-config={}
          :export-config={}
          align="left"
          size="small"
          ref="categoryTree"
          :data="treeData"
          :tree-config="{children: 'children',  line: true, iconOpen: 'fa fa-caret-down', iconClose: 'fa fa-caret-right'}">
        <vxe-table-column fixed="left"
                          field="name"
                          title="存货分类名称"
                          min-width="100px"
                          tree-node>
        </vxe-table-column>

        <vxe-table-column field="sortPath"
                          title="分类树路径">
        </vxe-table-column>

        <vxe-table-column field="hideFlag"
                          width="100px"
                          align="center"
                          title="状态">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.hideFlag === 0" size="small">启用</el-tag>
            <el-tag v-else-if="scope.row.hideFlag === 1" size="small" type="danger">禁用</el-tag>
          </template>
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

        <!--            <vxe-table-column field="sortIndex"-->
        <!--                              title="排序号">-->
        <!--            </vxe-table-column>-->


        <vxe-table-column align="center" fixed="right" width="320px" title="操作">
          <template slot-scope="scope">
            <el-button title="修改" type="text" @click="addOrUpdateHandle(scope.row.id,'','')">修改</el-button>
            <el-button type="text" @click="mvCategoryShow(scope.row.id, scope.row.parentId,scope.row.categoryName, scope.row.sortPath)">移动</el-button>
            <el-button type="text" @click="stateChangeHandle(scope.row.id, scope.row.hideFlag)">更改状态</el-button>
            <el-button :disabled="scope.row.type === 1" type="text" @click="addOrUpdateHandle(scope.row.id,scope.row.categoryName,'-1')">新增下级分类</el-button>
            <el-button type="text" @click="deleteHandle(scope.row.id,scope.row.name)">删除</el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
    </single-page>
  </article>



</template>

<script>
import addOrUpdate from "../components/AddInventoryCategory";
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import categoryMove from '../components/CategoryMove'

export default {
  name: "inventoryCategory",
  data() {
    return {
      treeData: [],
      firstDataId: '',
      firstDataName: '',
    };
  },
  components: {
    addOrUpdate,
    singleSelectionTree,
    categoryMove
  },
  created() {
    this.getTreeData();
  },

  methods: {
    getTreeData() {
      this.treeData = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/inventoryCategory/queryTree'),
        method: 'get',
        params: this.appHttp.adornParams({
          // 'current': this.current,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.treeData = data.list
        } else {
          this.treeData = []
        }
      })
    },

    // 新增 / 修改
    addOrUpdateHandle(id, categoryName, insertFlag) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id, categoryName, insertFlag)
      })
    },
    //BOM 移动界面打开
    mvCategoryShow(id, parentId, categoryName, sortPath) {
      this.$refs.categoryMove.init(id, parentId, categoryName, sortPath);
    },
    //分类状态更改
    stateChangeHandle(id, hideFlag) {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/inventoryCategory'),
        method: 'put',
        data: this.appHttp.adornParams({
          'id': id,
          'hideFlag': hideFlag === 0 ? '1' : '0',
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: '操作成功',
            type: 'success',
            duration: 1500,
            onClose: () => {
            }
          });
          this.getTreeData();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }
      })
    },

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(id, name) {
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对名称为&nbsp ${name} &nbsp的分类进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/inventoryCategory'),
          method: 'delete',
          data: this.appHttp.adornParams(id)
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
            this.getTreeData()
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
      })
    }
  },
};
</script>

<style lang="scss">

</style>
