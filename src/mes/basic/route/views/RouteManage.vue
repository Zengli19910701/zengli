<template>
  <article>
    <AddRoutes ref="AddRoutes" @getRoutes="getRoutes"></AddRoutes>
    <AddRouteProcess ref="AddRouteProcess" @getRouteProcess="getRouteProcess"></AddRouteProcess>

    <split-complex-page>
      <div slot="leftContent">
        <div style="margin-bottom: 10px">
          <single-selection-tree
              :treeData="tableData"
              style="margin-bottom: 10px;"
              ref="treeInput"
              width="100%"
              size="small"
              placeholder="请选择产品"
              @listenToChildEvent="categoryTreeClick"
              :treeInputWidth="400">
          </single-selection-tree>
        </div>
        <div style="margin-bottom: 10px">
          <el-col :span="12">
            <div style="padding-left: 4px">
              <el-button @click="addRoutesHandle" size="small" style="width: 100%">新增工艺路线
              </el-button>
            </div>
          </el-col>
          <el-col :span="12">
            <div>
              <el-button @click="deleteRouteHandle" size="small" style="width: 100%">删除工艺路线
              </el-button>
            </div>
          </el-col>
        </div>

        <div>
          <el-input size="small"
                    clearable
                    placeholder="输入关键字过滤工艺"
                    v-model.trim="filterText">

          </el-input>
        </div>
        <el-tree
            id="route-tree"
            class="route-tree"
            empty-text="当前产品下无工艺信息"
            :data="treeData"
            :render-after-expand="false"
            :props="routeProps"
            node-key="id"
            :default-expand-all="true"
            :expand-on-click-node="false"
            :check-on-click-node="true"
            :check-strictly="true"
            :highlight-current="true"
            :filter-node-method="filterNode"
            ref="routeTree"
            @check-change="checkRoute">
        </el-tree>
      </div>

      <div slot="header">
        <vxe-toolbar custom print export>
          <template v-slot:buttons>
            <el-row>
              <el-col :span="24" class="text-align-left">
                <el-input
                    placeholder="请输入编号/名称/类别/内容进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="margin-right: 10px;width: 500px;">
                  <el-button slot="append"
                             icon="el-icon-search" @click="getRouteProcess"></el-button>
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
            <vxe-button title="新增" type="submit" :circle="true" @click="addProcessHandle('0','')"
                        :disabled="routeId.length <= 0"
                        style="text-align: right"
                        icon="vxe-icon--plus"></vxe-button>
            <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete"
                        @click="deleteProcessHandle(false)"
                        :disabled="dataListSelectionsId.length <= 0"
                        style="margin-right: 12px"></vxe-button>
          </template>
        </vxe-toolbar>
      </div>
      <div slot="body">
        <vxe-table
            align="center"
            size="small"
            show-overflow
            export-config
            :cell-class-name="cellClassName"
            :max-height="maxHeight1"
            highlight-current-row
            highlight-hover-column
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
              field="sequence"
              header-align="center"
              align="center"
              min-width="100"
              title="序号">
            <!--                                    <template slot-scope="scope">-->
            <!--                                        <el-input size="mini"-->
            <!--                                                  type="number"-->
            <!--                                                  v-model="scope.row.sequence"-->
            <!--                                                  @change="inputBlue"-->
            <!--                                                  style="width: 95px"-->
            <!--                                                  v-if="isEdit">-->
            <!--                                        </el-input>-->
            <!--                                        <span @click="isEditHandle" v-if="!isEdit">{{scope.row.sequence}}</span>-->
            <!--                                    </template>-->
          </vxe-table-column>
          <vxe-table-column
              field="processNo"
              header-align="center"
              align="center"
              min-width="100"
              title="工序编码">
          </vxe-table-column>
          <vxe-table-column
              field="processName"
              header-align="center"
              align="center"
              min-width="100"
              :show-overflow-tooltip="false"
              title="工序名称">
          </vxe-table-column>
          <!--                    <vxe-table-column-->
          <!--                            field="processCategory"-->
          <!--                            header-align="center"-->
          <!--                            align="center"-->
          <!--                            min-width="100"-->
          <!--                            :show-overflow-tooltip="true"-->
          <!--                            title="工序类别">-->
          <!--                    </vxe-table-column>-->
          <vxe-table-column
              field="processContent"
              header-align="center"
              align="center"
              min-width="100"
              title="工序内容"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              field="processCycle"
              header-align="center"
              align="center"
              min-width="100"
              title="定额工时">
          </vxe-table-column>
          <vxe-table-column
              field="hideFlagProcess"
              header-align="center"
              align="center"
              min-width="100"
              title="是否弃用">
            <template slot-scope="scope">
              <p v-if="scope.row.hideFlagProcess === 0">✘</p>
              <p v-else-if="scope.row.hideFlagProcess === 1" style="color: blue">已弃用</p>
            </template>
          </vxe-table-column>
          <vxe-table-column
              field="inspectionFlag"
              align="center"
              title="检验类别"
              min-width="180">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.inspectionFlag.indexOf('0') !== -1" type="info" effect="dark"
                      style="margin-left: 2px">自检
              </el-tag>
              <el-tag v-if="scope.row.inspectionFlag.indexOf('1') !== -1" type="primary" effect="dark"
                      style="margin-left: 2px">专检
              </el-tag>
              <el-tag v-if="scope.row.inspectionFlag.indexOf('2') !== -1" type="primary" effect="dark"
                      style="margin-left: 2px">互检
              </el-tag>
              <el-tag v-if="scope.row.inspectionFlag.indexOf('3') !== -1" type="danger" effect="dark"
                      style="margin-left: 2px">军检
              </el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              width="250"
              title="操作">
            <template slot-scope="scope">
              <el-button
                  size="mini"
                  type="text"
                  title="插入下级工序"
                  @click="addProcessHandle(1,scope.row.sequence)">插入下级工序
              </el-button>
              <el-button
                  size="mini"
                  type="text"
                  title="上移"
                  @click="processMoveHandle(scope.row.id ,1)"
                  :disabled="scope.row.sequence == 1">上移
              </el-button>
              <el-button
                  size="mini"
                  type="text"
                  title="下移"
                  @click="processMoveHandle(scope.row.id , -1)"
                  :disabled="scope.row.sequence === total">下移
              </el-button>
              <el-button
                  size="mini"
                  type="text"
                  title="删除"
                  @click="deleteProcessHandle(true,scope.row.id,scope.row.processName)">删除
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>

        <vxe-pager
            id="route-pager"
            perfect
            size="small"
            :current-page="current"
            :page-size="size"
            :total="total"
            :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
            @page-change="currentChangeHandle"
        ></vxe-pager>
      </div>
    </split-complex-page>
  </article>
</template>

<script>

import AddRoutes from '../components/AddRoutes'
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import AddRouteProcess from '../components/AddRouteProcess'
import FileUploader from "@/platform/common/components/uploader/FileUploader"
import splitPane from 'vue-splitpane';

export default {
  name: 'routeManage',
  data() {
    return {
      configurationKey: 'testEnclosure1',
      formId: '',
      //message实例容器  用于关闭上一个message
      messageBox: null,
      filterText: '',
      //树状目录默认数据格式修改
      routeProps: {
        label: 'routeName',
        id: 'id',
        children: 'children'
      },
      defaultProps: {
        children: 'children',
        label: 'name'
      },
      leftMenuVisible: false,
      current: 1,
      size: 100,
      total: 0,
      //	总条目数
      dataListLoading: false,
      dataListLoading1: false,
      tableData: [],
      treeData: [],
      firstDataId: '',
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      search: '',
      scope: '1',
      //表格1数据
      dataList: [],
      //表格1数据
      dataList1: [],
      fileData: [],
      routeId: '',
      routeName: '',
      isEdit: false,
      moveFlag: '',
      routeProcessId: '',
      //工艺路线表格高度
      maxHeight1: document.documentElement.clientHeight - 180,
      //工艺指导书表格高度
      maxHeight2: document.documentElement.clientHeight - 145,


      allowUpload: '',
      allowDelete: '',
      allowDownload: ''
    };

  },
  watch: {
    filterText(val) {
      this.$refs.routeTree.filter(val)
    },
  },
  components: {
    AddRoutes,
    singleSelectionTree,
    splitPane,
    AddRouteProcess,
    FileUploader
  },
  created() {
    //获取产品目录
    this.getTreeData()
  },
  activated() {
  },
  methods: {
    checkRoute(data, checked, childChecked) {
      this.routeId = data.id
      this.routeName = data.routeName
      this.dataList = []
      this.current = 1
      this.getRouteProcess()
      this.getRouteProcess1()

    },
    filterNode(value, data) {
      if (!value) return true
      return data.routeName.indexOf(value) !== -1
    },

    refresh() {
      this.search = '';
      this.getRouteProcess()
    },
    scopeChange() {
      this.getRouteProcess1()
    },

    //产品目录点击触发事件
    categoryTreeClick(val) {
      this.firstDataId = val
      this.getRoutes()
      this.routeId = ''
      this.getRouteProcess()
    },

    cellClassName({row, rowIndex, column, columnIndex}) {
      if (column.property === 'hideFlagProcess') {
        if (row.hideFlagProcess === 1) {
          return 'col-red'
        }
      }
    },

    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getRouteProcess()
    },
    //分页改变
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getRouteProcess()
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },
    isEditHandle() {
      this.isEdit = true
    },

    inputBlue() {
      alert(11)
      this.isEdit = false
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

    getTreeData() {
      this.tableData = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basInventory/queryTree'),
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

    /**
     * 请求工艺路线的工序信息表格数据和分页数据
     */
    getRouteProcess() {
      this.dataListLoading = true
      let params = {
        routeId: this.routeId,
        current: this.current,
        size: this.size,
        search: this.search,
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basRoute/processList'),
        params: this.appHttp.adornParams(params),
        method: 'get'
      }).then((response) => {
        this.dataList = response.data.page.records
        this.total = response.data.page.total
        this.dataListLoading = false
      }).catch(() => {
        this.dataList = []
        this.total = 0
        this.dataListLoading = false
      })
    },

    /**
     * 请求工艺路线的工序信息所有数据
     */
    getRouteProcess1() {
      this.dataListLoading1 = true
      let params = {
        routeId: this.routeId,
        current: '1',
        size: '10000',
        search: this.search,
      }

      this.appHttp({
        url: this.appHttp.adornAppUrl('/basRoute/processList'),
        params: this.appHttp.adornParams(params),
        method: 'get'
      }).then((response) => {
        this.dataList1 = response.data.list.page.records
        this.dataListLoading1 = false
      }).catch(() => {
        this.dataList1 = []
        this.dataListLoading1 = false
      })
    },

    //工序顺序 改变（移动）事件
    processMoveHandle(id, flag) {
      this.routeProcessId = id
      this.moveFlag = flag;

      this.appHttp({
        url: this.appHttp.adornAppUrl('/basRoute/processMove'),
        method: 'put',
        data: this.appHttp.adornParams({
          'id': id,
          'moveFlag': flag,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: 'success',
            duration: 1500
          });
          this.getRouteProcess()
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }
      })

    },

    //获取当前产品下的工艺路线
    getRoutes() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basRoute', false),
        method: 'get',
        params: this.appHttp.adornParams({
          'firstDataId': this.firstDataId
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.treeData = data.list
        } else {
          this.treeData = []
        }
      })
    },


    //添加工艺路线中的工序  弹出工序列表进行选择
    addProcessHandle(isInsert, sequence) {
      if (this.routeId.length <= 0) {
        this.$message.warning("要添加工序请先选择所添加工序所在的工艺路线！");
      } else {
        this.$refs.AddRouteProcess.openView(isInsert, this.routeId, sequence);
      }

    },

    //删除工艺路线  ------同时删除的工序是通过外键完成删除的
    deleteRouteHandle() {
      if (this.routeId.length <= 0) {
        this.$message.error('请您先选择一条想要删除的工艺路线！')
      } else {
        let ids = [this.routeId]
        let uns = this.routeName
        this.$confirm(`您确定对名为 "${uns}" 的工艺路线和已绑定工序进行删除操作?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/basRoute'),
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
              this.routeId = ''
              this.getRoutes()
              this.getRouteProcess()
            } else {
              this.messageBox && this.messageBox.close()
              this.messageBox = this.$message.error(data.msg)
            }
          })
        }).catch(() => {
        })
      }
    },

    //新增工艺路线
    addRoutesHandle() {
      if (this.firstDataId.length > 0) {
        this.$refs.AddRoutes.openRecord(this.firstDataId);
      } else {
        this.$message.error('请先选择产品路径！')
      }
    },

    //工序的删除
    deleteProcessHandle(isAloneDelete, id, name) {
      let ids = isAloneDelete ? [id] : this.dataListSelectionsId
      let names = isAloneDelete ? [name] : this.dataListSelectionsName
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对工序名称为&nbsp ${names.join(', ')} &nbsp的工序进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/basRoute/deleteProcess', false),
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
            this.getRouteProcess()
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
      })
    },


    // 表点击事件
    handleCurrentChange(val) {
      // this.allowUpload = true;
      this.formId = val.row.id
      // this.xxx=val.xxx
      this.getFileList();

    },

    /**
     * 以下皆为附件相关配置
     */
    uploadFinished() {
      this.getFileList()
    },

    getFileList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basRoute/getFileListByFromId'),
        method: 'get',
        params: this.appHttp.adornParams({
          formId: this.formId
        })
      }).then(({data}) => {
        this.fileData = data.list
      })
    },

    download(id) {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basRoute/download'),
        method: 'get',
        params: this.appHttp.adornParams({
          fileToken: 'd408cd64-b92b-492b-aab8-4429eea78f2b',
          configurationKey: this.configurationKey,
          //     appName:'znzz-tot'
        })
      }).then(({data}) => {
        // this.tableData = data.list
      })
    },

    deleteFileByFileId(id, name) {
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对名称为&nbsp ${name}&nbsp 的文件进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/basRoute/deleteFileByFileId'),
          method: 'delete',
          data: this.appHttp.adornParams({fileId: id, configurationKey: this.configurationKey})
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
            this.getFileList()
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
<style lang="scss">

.route-tree{
  //background-color: red;
  height: calc(100vh - 227px);
}

#route-pager{
  position: absolute;
  bottom: 6px;
  width: calc(100% - 15px);
}
</style>
