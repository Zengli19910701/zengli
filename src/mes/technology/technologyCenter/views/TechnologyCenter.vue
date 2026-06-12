<template xmlns:v-slot="http://www.w3.org/1999/XSL/Transform">
  <article>
    <new-version ref="newVersion" @refreshDataList="getChildList"></new-version>
    <tec-imp-info ref="tecImpInfo"></tec-imp-info>
    <split-complex-page>
      <div slot="leftContent">
        <el-input size="small"
                  clearable
                  placeholder="输入关键字订单分类"
                  v-model.trim="filterText">
        </el-input>
        <el-tree
            empty-text="当前无订单分类"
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
        <vxe-toolbar custom print :refresh="{query:this.getDataList}">
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                    placeholder="输入名称或编码进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="width: 80%;">
                  <el-button slot="append"
                             icon="el-icon-search" @click="searchHandle()"></el-button>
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
            <vxe-button title="新增" type="submit" :circle="true" :disabled="dataListSelectionsId.length <=0"
                        @click="newVersionEditHandle('','')" style="text-align: right;margin-right: 12px"
                        icon="vxe-icon--plus"></vxe-button>
            <el-upload
                :show-file-list="false"
                :on-success="impSuccessHandle"
                :action="uploadUrl"
                :multiple="false">
              <vxe-button size="small" type="submit" :circle="true" icon="vxe-icon--upload"
                          style="height: 35px;width: 35px;text-align: center;margin-right: 12px"></vxe-button>
              <!--              <div slot="tip" class="el-upload__tip">只能上传jpg/png文件，且不超过500kb</div>-->
            </el-upload>
            <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete"-->
            <!--                            @click="deleteHandle(false,'','')"-->
            <!--                            :disabled="dataListSelectionsId.length <= 0"-->
            <!--                            style="margin-right: 12px"></vxe-button>-->
          </template>
        </vxe-toolbar>
      </div>

      <div slot="body">
        <vxe-table
            border
            size="mini"
            show-overflow
            export-config
            highlight-current-row
            highlight-current-column
            :height="upTableHeight"
            @current-change="handleCurrentChange"
            @checkbox-change="selectionChangeHandle"
            @checkbox-all="selectionChangeHandle"
            :data="dataList">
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
          <!--            <vxe-table-column-->
          <!--                    field="hideFlag"-->
          <!--                    align="center"-->
          <!--                    title="隐藏标识"-->
          <!--                    :show-overflow-tooltip="true">-->
          <!--            </vxe-table-column>-->
        </vxe-table>
        <vxe-pager
            perfect
            size="small"
            :current-page="current"
            :page-size="size"
            :total="total"
            :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
            @page-change="currentChangeHandle"
        ></vxe-pager>
        <vxe-table
            border
            highlight-current-row
            highlight-current-column
            show-overflow
            size="mini"
            :height="downTableHeight"
            :data="childData">
          <vxe-table-column type="checkbox" width="60"></vxe-table-column>
          <vxe-table-column field="versionNo" title="版本号(名称)"></vxe-table-column>
          <vxe-table-column field="createUserName" title="创建人"></vxe-table-column>
          <vxe-table-column field="createTime" title="创建时间"></vxe-table-column>
          <vxe-table-column field="applyTime" title="应用时间"></vxe-table-column>
          <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              width="210"
              title="操作">
            <template slot-scope="scope">
              <el-button
                  size="mini"
                  type="text"
                  title="版本查看"
                  @click="$router.openTaskWindow({ flowCode: 'technologyEditApplication',formId:scope.row.id })">
                版本查看
              </el-button>
              <el-button
                  :disabled="!scope.row.applyTime"
                  size="mini"
                  type="text"
                  title="迭代此版本"
                  @click="newVersionEditHandle(scope.row.id,scope.row.versionNo)">迭代此版本
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
            perfect
            size="small"
            :current-page="current1"
            :page-size="size1"
            :total="total1"
            :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
            @page-change="currentChangeHandle1"
        ></vxe-pager>
      </div>
    </split-complex-page>
  </article>
</template>
​
<script>
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import splitPane from 'vue-splitpane';
import newVersion from '../components/NewVersion'
import tecImpInfo from '../components/TecImpInfo'
export default {
  data() {
    return {
      uploadUrl: this.appHttp.adornAppUrl("/tecVersion/tecImp"),
      inventoryId: '',
      code: '',
      upTableHeight: (document.documentElement.clientHeight - 100) / 2,
      downTableHeight: document.documentElement.clientHeight - (document.documentElement.clientHeight - 100) / 2 - 228,
      filterText: '',
      defaultProps: {
        label: 'name',
        id: 'id',
        children: 'children'
      },
      disabled: false,
      firstDataName: '',
      processDate: [],
      workOrderId: '',
      firstDataId: '',
      tableData: [],
      childData: [],
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: '',
      current: 1,
      size: 10,
      total: 0,
      current1: 1,
      size1: 10,
      total1: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: '',
      dataListSelectionsId: '',
      dataListSelectionsName: '',
    }
  },
  components: {
    singleSelectionTree,
    splitPane,
    newVersion,
    tecImpInfo
  },

  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val)
    },
  },


  created() {
    this.getDataList();
    this.getTreeData();
  },


  methods: {
    impSuccessHandle(response, file, fileList) {
      console.log(response)
      console.log(file)
      console.log(fileList)

      if (response.code == 40000) {
        this.$router.openTaskWindow({flowCode: 'technologyEditApplication', formId: response.versionId});
      } else if (response.code == 40002) {
        if (response.list.length > 0) {
          this.$refs.tecImpInfo.init(response.list);
        } else {
          this.$alert(response.msg);
        }
      } else {
        this.$alert(response.msg);
      }
    },

    filterNode(value, data) {
      if (!value) return true
      return data.name.indexOf(value) !== -1
    },

    checkTree(data, checked, childChecked) {
      this.firstDataId = data.id
      this.getDataList();
      this.dataListSelectionsId = '';
      this.childData = []
    },

    handleCurrentChange(val) {
      this.inventoryId = val.row.id;
      this.code = val.row.code
      this.dataListSelectionsId = val.row.id
      this.getChildList()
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
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },


    // 每页数
    sizeChangeHandle1(val) {
      this.size1 = val
      this.current1 = 1
      this.getChildList()
    },

    //分页改变
    currentChangeHandle1({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current1 = currentPage;
        this.getChildList();
      } else {
        this.sizeChangeHandle1(pageSize);
      }
    },

    searchHandle() {
      this.current = 1;
      this.childData = [];
      this.getDataList();
    },

    refresh() {
      this.search = '';
      this.getDataList()
      this.childData = []
    },

    selectionChangeHandle() {

    },

    historicalVersionHandle(id) {
      this.$nextTick(() => {
        this.$refs.historicalVersion.init(id)
      })
    },

    newVersionEditHandle(versionId, versionNo) {
      this.$nextTick(() => {
        this.$refs.newVersion.init(this.inventoryId, this.code, versionId, versionNo)
      })
    },

    getTreeData() {
      this.tableData = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/inventoryCategory/queryTree', false),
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
          'isSelfMade': '1'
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

    getSelectedDataId(val) {
      this.firstDataId = val
      this.getDataList()
    },

    getSelectedDataName() {

    },
    getSelectedDataIsLeaf(val) {
      this.isLeaf = val;
    },

    getChildList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/tecVersion/queryVersionPage/' + this.inventoryId),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current1,
          'size': this.size1,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.childData = data.page.records
            this.total1 = data.page.total
          } else {
            this.childData = []
            this.total1 = 0
          }
        } else {
          this.childData = []
        }
      })

      // setTimeout(() => {
      //     row.childData = this.childData
      //     resolve()
      // }, 500)
    },

  }
}
</script>
<style>
.page {
  position: absolute;
  bottom: 0;
  left: 16px;
  width: calc(100% - 32px);
}

</style>
