<template>
  <article>

    <single-page :footer="false">
      <vxe-table
          slot="body"
          show-overflow
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :print-config={}
          :export-config={}
          align="left"
          size="small"
          ref="categoryTree"
          :data="treeData"
          :tree-config="{transform:true , parentField:'parentId', children: 'children', line: true, iconOpen: 'fa fa-caret-down', iconClose: 'fa fa-caret-right'}"
          @cell-click="handleClickRow">
          <!-- 官方配置的树是一个数组，需要在tree-config对象里设置transform为ture，才会自动把数组转换为需要的树结构，如果是已经具有树形结构的表数据，则设置transform为false。 -->
        <vxe-table-column fixed="left"
                          field="name"
                          title="物料分类名称"
                          min-width="100px"
                          tree-node
                          >
        </vxe-table-column>

        <vxe-table-column field="sortPath"
                          title="分类树路径">
        </vxe-table-column>

        <vxe-table-column field="hideFlag"
                          width="100px"
                          align="center"
                          title="状态">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.hideFlag === 1" size="small">启用</el-tag>
            <el-tag v-else-if="scope.row.hideFlag === 0" size="small" type="danger">禁用</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
            field="createTime"
            align="center"
            title="创建时间"
            :show-overflow-tooltip="true">
        </vxe-table-column>
      </vxe-table>
      
    </single-page>
  </article>



</template>

<script>
export default {
  name: "materialGroup",
  data() {
    return {
      dataListLoading: false,

      treeData: [],
      firstDataId: '',
      firstDataName: '',
    };
  },
  components: {
  },
  created() {
    this.getTreeData();
  },

  methods: {
    getTreeData() {
      // this.treeData = []
      this.dataListLoading = true

      this.appHttp({
        url: this.appHttp.adornAppUrl('/basKniftoolsType/queryTree'),
        method: 'get',
      }).then(({data}) => {
        // console.log(data)
        if (data && data.code === 40000) {
          this.treeData=this.treeData.concat(data.list)
        } else {
          this.treeData = []
        }
        this.dataListLoading = false
      })
    },
    //每次按fid查询显示点击节点的子节点
    handleClickRow(tabletree){
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basKniftoolsType/queryTreeFparentid'),
        method: 'get',
        params: this.appHttp.adornParams({
            'id': encodeURIComponent(tabletree.row.id),
        })
      }).then(({data}) => {
      // console.log(data)
        if (data && data.code === 40000) {
          this.treeData=this.treeData.concat(data.list)
          const map = new Map();
          this.treeData =this.treeData.filter(key => !map.has(key.name)&& map.set(key.name,1))
        } else {
          this.treeData = []
        }
      })
    },

  }
};
</script>

