<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update ref="addOrUpdate" @refreshDataList="refresh()"></add-or-update>
    <categoryMove ref="categoryMove" @refreshDataList="refresh()"></categoryMove>
    <single-page :footer="false">
      <div slot="header">
        <vxe-toolbar custom print export>
          <template v-slot:tools>
            <vxe-button title="新增顶级分类" type="submit" :circle="true" @click="addOrUpdateHandle('','1','1')"
                        icon="vxe-icon--plus" style="margin-right: 12px"></vxe-button>
                           <!-- <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle" -->
                                       <!-- :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button> -->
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
          export-config
          size="small"
          ref="categoryTree"
          :data="treeData"
          :tree-config="{transform:true ,rowField:'mtCodice',parentField:'parentMtCodice', line: true, iconOpen: 'fa fa-caret-down', iconClose: 'fa fa-caret-right'}"
          @cell-click="handleClickRow">
        <vxe-table-column fixed="left"
                          field="mtName"
                          title="设备分类名称"
                          min-width="100px"
                          tree-node>
        </vxe-table-column>

        <vxe-table-column field="mtCodice"
                          title="分类树路径">
        </vxe-table-column>

       


        <vxe-table-column fixed="right" width="320px" title="操作" align="center">
          <template slot-scope="scope">
            <el-button
                title="修改"
                type="text"
                @click="addOrUpdateHandle(scope.row.mtCodice,'','')">修改
            </el-button>
            <!-- <el-button
                type="text"
                @click="mvCategoryShow(scope.row.id, scope.row.parentId,scope.row.categoryName, scope.row.sortPath)">
              移动
            </el-button> -->
            
            <el-button class="custom-link-small"
                     :disabled="scope.row.type === 1"
                     type="text"
                     @click="addOrUpdateHandle(scope.row.mtCodice, scope.row.level,'-1')">新增下级分类
            </el-button>
            <el-divider direction="vertical"></el-divider>
            <el-button type="text"
            title="删除"
                     @click="deleteHandle(true,scope.row.mtCodice, scope.row.mtName)">删除
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../components/AddDeviceCategory";
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import categoryMove from '../components/CategoryMove'

export default {
  name: " deviceCategory",
  data() {
    return {
      treeData: [],
      firstDataId: '',
      firstDataName: '',
      id: '',
      mtCodice: '',
      mtName: '',  
      parentMtCodice: '', 
      tfmCodice: '',
      level: '',
      lingyongFlag: '',
      isAloneDelete: '',
      dataListSelectionsmtCodice: '',
      dataListSelectionsmtName: '',

    };
  },
  components: {
    addOrUpdate,
    singleSelectionTree,
  
    categoryMove 
  },
  created() {
    this.getTreeData(1);
    this.getTreeData(2);
    this.getTreeData(3);
    this.getTreeData(4);
    // this.getTreeData(5);

  },

  methods: {     
    getTreeData(TreeLevel) {
      // this.treeData = []

      this.appHttp({
        url: this.appHttp.adornAppUrl('/deviceCategory/queryTree'),
        method: 'get',
        params: this.appHttp.adornParams({
          // 'current': this.current,
          'id':TreeLevel,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.treeData=this.treeData.concat(data.list)
        } else {
          this.treeData = []
        }
      })
    },
    refresh()
    {
      this.treeData = [];
      this.getTreeData(1);
      this.getTreeData(2);
      this.getTreeData(3);
      this.getTreeData(4);
    },
    // 每次按categoryLevel查询显示点击父节点的子节点
    handleClickRow(tabletree){
      console.log(tabletree)
        this.appHttp({
          url: this.appHttp.adornAppUrl('/deviceCategory/queryTree'),
          method: 'get',
          params: this.appHttp.adornParams({
            // 'current': this.current,
          'id':tabletree.row.level+4,
          })
        }).then(({data}) => {

          if (data && data.code === 40000) {
            //data.list.length:判断点击获取的id的请求是否有值
            if(data.list.length>0)
            {
              //flag判断下级子节点是否应该添加
              var flag=true
              for(let i=0;i<this.treeData.length;i++){
                if(this.treeData[i].level==data.list[0].level){
                  flag=false    
                }
              }

              if(flag){
                this.treeData=this.treeData.concat(data.list)
              }
            }
          } else {
            // this.treeData = []
            alert("请求失败")
          }
        })
    },

    // 新增 / 修改
    addOrUpdateHandle(mtCodice, level, tfmCodice) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(mtCodice, level, tfmCodice)
      })
    },

    deleteHandle(isAloneDelete, mtCodice, mtName) {
      let ids = isAloneDelete ? [mtCodice] : this.dataListSelectionsmtCodice
      let names = isAloneDelete ? [mtName] : this.dataListSelectionsmtName
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对名称为&nbsp ${names.join(', ')} &nbsp的信息进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/deviceCategory'),
          method: 'delete',
          data: this.appHttp.adornParams(ids)
        }).then(result => {
          let data = result.data
          console.log(data)
          if (data && data.code === 40000) {
            
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message({
              message: '操作成功',
              type: 'success',
              //duration: 1500,
              onClose: () => {
              }
            });
            this.refresh();
            //console.log("refresh")
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
      })
      
    } ,
    //BOM 移动界面打开
    // mvCategoryShow(id, parentId, categoryName, sortPath) {
    //   this.$refs.categoryMove.init(id, parentId, categoryName, sortPath);
    // },
    //分类状态更改
 
  },
};
</script>
