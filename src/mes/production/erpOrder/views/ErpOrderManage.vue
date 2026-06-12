<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <technology-edit ref="technologyEdit"></technology-edit>
    <!--    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>-->
    <OrderSplit ref="OrderSplit" @refreshDataList="getDataList"></OrderSplit>
    <version-bind ref="versionBind" @refreshDataList="getDataList"></version-bind>
    <enclosure-manage ref="enclosureManage"></enclosure-manage>
    <split-complex-page>
      <div slot="leftContent">
        <div>
          <el-input size="small"
                    clearable
                    placeholder="输入关键字过滤存货分类"
                    v-model.trim="filterText">
          </el-input>
        </div>
        <el-tree
            empty-text="当前无分类信息"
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
              <el-col :span="24" class="text-align-left">
                <el-col :span="12">
                  <el-input
                      placeholder="输入订单编号/产品编码/名称进行搜索"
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
              </el-col>
            </el-row>
          </template>
          <template v-slot:tools>
            <vxe-button title="新增" type="submit" :circle="true"
                        @click="$router.openTaskWindow({ flowCode: 'orderAddApplication' })"
                        style="text-align: right;margin-right: 12px"
                        icon="vxe-icon--plus"></vxe-button>
            <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete"-->
            <!--                            @click="deleteHandle(false)"-->
            <!--                            :disabled="dataListSelectionsId.length <= 0"-->
            <!--                            style="margin-right: 12px"></vxe-button>-->
          </template>
        </vxe-toolbar>
      </div>
      <div slot="body">
        <vxe-table
            size="mini"
            show-overflow
            export-config
            @cell-dblclick="cellDoubleClickHandle"
            show-header-overflow
            highlight-current-row
            highlight-current-column
            resizable
            row-key
            :cell-class-name="cellClassName"
            :height="upTableHeight"
            :loading="dataListLoading"
            @current-change="rowClickHandle"
            @checkbox-change="selectionChangeHandle"
            @checkbox-all="selectionChangeHandle"
            :data="dataList">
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
              field="projectCode"
              align="center"
              title="项目代码"
              :show-overflow-tooltip="true">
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
          <!--              <vxe-table-column-->
          <!--                  field="versionNo"-->
          <!--                  align="center"-->
          <!--                  title="工艺版本"-->
          <!--                  :show-overflow-tooltip="true">-->
          <!--              </vxe-table-column>-->
          <!--              <vxe-table-column-->
          <!--                  field="qty"-->
          <!--                  align="center"-->
          <!--                  title="订单数量"-->
          <!--                  :show-overflow-tooltip="true">-->
          <!--              </vxe-table-column>-->
          <!--              <vxe-table-column-->
          <!--                  field="remainQty"-->
          <!--                  align="center"-->
          <!--                  title="未拆数量"-->
          <!--                  :show-overflow-tooltip="true">-->
          <!--              </vxe-table-column>-->
          <!--              <vxe-table-column-->
          <!--                  field="soCode"-->
          <!--                  align="center"-->
          <!--                  title="销售编码"-->
          <!--                  :show-overflow-tooltip="true">-->
          <!--              </vxe-table-column>-->
          <vxe-table-column
              field="planStartTime"
              align="center"
              title="计划开始时间"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              field="planEndTime"
              align="center"
              width="100"
              title="计划结束时间"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              align="center"
              title="项目进度"
              :show-overflow="false">
            <template slot-scope="scope">
              <el-progress :text-inside="true" :color="customColors" stroke-linecap="square" :stroke-width="10"
                           :percentage="scope.row.progress*1000/10" style="margin-top: 4px"></el-progress>
              <el-progress :text-inside="true" :color="customColors" stroke-linecap="square" :stroke-width="10"
                           :percentage="scope.row.progress*1000/10" style="margin-top: 4px"></el-progress>
            </template>
          </vxe-table-column>
          <vxe-table-column
              field="state"
              align="center"
              title="订单状态">
          </vxe-table-column>
          <vxe-table-column
              field="remark"
              align="center"
              title="备注"
              :show-overflow-tooltip="true">
          </vxe-table-column>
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

        <el-tabs type="border-card" v-model="tab1" style="max-height: 400px">
          <el-tab-pane label="订单详情" name="1" style="min-height: 50px">
            <vxe-table
                style="margin-top: -15px"
                :data="dataList1"
                border
                size="mini"
                show-overflow
                :show-header="false"
                :height="downTableHeight"
            >
              <vxe-table-column
                  field="1"
                  width="180">
              </vxe-table-column>
              <vxe-table-column
                  field="2"
                  width="180">
              </vxe-table-column>
              <vxe-table-column
                  field="3">
              </vxe-table-column>
              <vxe-table-column
                  field="4">
              </vxe-table-column>
              <vxe-table-column
                  field="5">
              </vxe-table-column>
              <vxe-table-column
                  field="6">
              </vxe-table-column>
            </vxe-table>
          </el-tab-pane>
          <el-tab-pane label="成本信息" name="3">
            <vxe-table
                border
                auto-resize
                keep-source
                ref="xTable"
                align="left"
                size="mini"
                :height="downTableHeight"
                :data="offerList"
            >
              <vxe-table-column type="checkbox" width="60"></vxe-table-column>
              <!--                    <vxe-table-column type="seq" width="60"></vxe-table-column>-->
              <vxe-table-column type="seq" width="60"></vxe-table-column>
              <vxe-table-column field="type" title="成本类型">
                <template slot-scope="scope">
                  <p v-if="scope.row.type === 1" >采购</p>
                  <p v-if="scope.row.type === 0" >外协</p>
                </template>
              </vxe-table-column>
              <vxe-table-column field="supplierName" title="供应商名称"></vxe-table-column>
              <vxe-table-column field="price" title="报价" :edit-render="{name: 'input'}"></vxe-table-column>
              <vxe-table-column field="unit" title="单位" align="left">元
              </vxe-table-column>
<!--              <vxe-table-column field="sequence" title="排序号" width="80"-->
<!--                                :edit-render="{name: '$input', props: {type: 'number'}}"-->
<!--                                align="center"></vxe-table-column>-->

            </vxe-table>
          </el-tab-pane>
          <el-tab-pane label="附件" name="2">
            <el-tabs v-model="tab2" type="card" tab-position="left">
              <el-tab-pane label="项目策划" name="1">
                <file-uploader
                    v-if="tab2 == 1"
                    :configuration-key="configurationKey"
                    :form-id="formId1"
                    :allow-upload="allowUpload"
                    :allow-delete="allowDelete"
                    :allow-download="allowDownload"
                    @uploadComplete="uploadComplete"
                    @uploadSuccess="uploadSuccess"
                    @uploadError="uploadError"
                    @uploadFinished="uploadFinished"
                    @error="error"/>
              </el-tab-pane>
              <el-tab-pane label="工艺评审" name="2">
                <file-uploader
                    v-if="tab2 == 2"
                    :configuration-key="configurationKey"
                    :form-id="formId2"
                    :allow-upload="allowUpload"
                    :allow-delete="allowDelete"
                    :allow-download="allowDownload"
                    @uploadComplete="uploadComplete"
                    @uploadSuccess="uploadSuccess"
                    @uploadError="uploadError"
                    @uploadFinished="uploadFinished"
                    @error="error"/>
              </el-tab-pane>
              <el-tab-pane label="首件鉴定" name="3">
                <file-uploader
                    v-if="tab2 == 3"
                    :configuration-key="configurationKey"
                    :form-id="formId3"
                    :allow-upload="allowUpload"
                    :allow-delete="allowDelete"
                    :allow-download="allowDownload"
                    @uploadComplete="uploadComplete"
                    @uploadSuccess="uploadSuccess"
                    @uploadError="uploadError"
                    @uploadFinished="uploadFinished"
                    @error="error"/>
              </el-tab-pane>
              <el-tab-pane label="产品质量评审" name="4">
                <file-uploader
                    v-if="tab2 == 4"
                    :configuration-key="configurationKey"
                    :form-id="formId4"
                    :allow-upload="allowUpload"
                    :allow-delete="allowDelete"
                    :allow-download="allowDownload"
                    @uploadComplete="uploadComplete"
                    @uploadSuccess="uploadSuccess"
                    @uploadError="uploadError"
                    @uploadFinished="uploadFinished"
                    @error="error"/>
              </el-tab-pane>
              <el-tab-pane label="报验相关资料" name="5">
                <file-uploader
                    v-if="tab2 == 5"
                    :configuration-key="configurationKey"
                    :form-id="formId5"
                    :allow-upload="allowUpload"
                    :allow-delete="allowDelete"
                    :allow-download="allowDownload"
                    @uploadComplete="uploadComplete"
                    @uploadSuccess="uploadSuccess"
                    @uploadError="uploadError"
                    @uploadFinished="uploadFinished"
                    @error="error"/>
              </el-tab-pane>
            </el-tabs>
          </el-tab-pane>
        </el-tabs>
      </div>
    </split-complex-page>
  </article>
</template>
​
<script>
import FileUploader from "@/platform/common/components/uploader/FileUploader"
import technologyEdit from '../conponents/TechnologyEdit'
import enclosureManage from '../conponents/EnclosureManage'
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import OrderSplit from '../conponents/OrderSplit'
import versionBind from '../conponents/VersionBind'

export default {
  name: 'ErpOrder页面',
  data() {
    return {
      customColors: [
        {color: '#f56c6c', percentage: 20},
        {color: '#e6a23c', percentage: 40},
        {color: '#5cb87a', percentage: 60},
        {color: '#1989fa', percentage: 80},
        {color: '#6f7ad3', percentage: 100}
      ],

      upTableHeight: document.documentElement.clientHeight - 440,
      downTableHeight: 205,
      tab1: "1",
      tab2: '1',
      configurationKey: 'erpOrderEnclosure',
      formId1: '',
      formId2: '',
      formId3: '',
      formId4: '',
      formId5: '',

      scope: '',

      allowUpload: true,
      allowDelete: true,
      allowDownload: true,


      filterText: '',
      defaultProps: {
        label: 'name',
        id: 'id',
        children: 'children'
      },
      isDisabled: false,
      dataList: [],
      offerList: [],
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

      dataList1: [{
        1: '项目代码：',
        2: '',
        3: '订单编号：',
        4: '',
        5: '产品编码：',
        6: ''
      },
        {
          1: '产品数量：',
          2: '',
          3: '合同额：',
          4: '',
          5: '工艺版本',
          6: ''
        },
        {
          1: '计划开始时间：',
          2: '',
          3: '计划结束时间：',
          4: '',
          5: '',
          6: ''
        }, {
          1: '实际开始时间：',
          2: '',
          3: '实际结束时间：',
          4: '',
          5: '',
          6: ''
        },
      ]

    }
  },
  components: {
    FileUploader,
    technologyEdit,
    singleSelectionTree,
    OrderSplit,
    versionBind,
    enclosureManage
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
      this.dataList1SetNull();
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

    cellDoubleClickHandle(row) {
      this.$router.openTaskWindow({flowCode: 'orderAddApplication', formId: row.row.id})
    },

    scopeChange() {

    },

    rowClickHandle(val) {
      this.offerList = [];
      this.scope = '1'
      this.formId1 = val.row.id + "1"
      this.formId2 = val.row.id + "2"
      this.formId3 = val.row.id + "3"
      this.formId4 = val.row.id + "4"
      this.formId5 = val.row.id + "5"

      console.log(val)
      this.dataList1[0]["2"] = val.row.projectCode
      this.dataList1[0]["4"] = val.row.orderNo
      this.dataList1[0]["6"] = val.row.inventoryNo

      this.dataList1[1]["2"] = val.row.qty;
      this.dataList1[1]["4"] = val.row.contractPrice + "  元";
      this.dataList1[1]["6"] = val.row.versionNo

      this.dataList1[2]["2"] = val.row.purchaseTime
      this.dataList1[2]["4"] = val.row.purchaseTime
      // this.dataList1[2]["6"] = val.row.inventoryNo

      this.dataList1[2]["2"] = val.row.planStartTime
      this.dataList1[2]["4"] = val.row.planEndTime
      this.dataList1[2]["6"] = ''
      this.dataList1[3]["2"] = val.row.actualStartTime
      this.dataList1[3]["4"] = val.row.actualEndTime
      this.dataList1[3]["6"] = ''

      // this.$refs.inspectionRecord.getDataList(val.row.id);
      // this.$refs.maintainRecord.getDataList(val.row.id);
      // this.$refs.repairRecord.getDataList(val.row.id);

      this.appHttp({
          url: this.appHttp.adornAppUrl(`/erpOrder/findErpOrderInfo/` + val.row.id),
          methods: 'get'
        }).then(({data}) => {
        if (data && data.code === 40000) {
          this.offerList = data.list;
          // this.dataList1 = data.nodeList;}
        }
      })
    },

    dataList1SetNull() {
      this.dataList1 = [{
        1: '项目代码：',
        2: '',
        3: '订单编号：',
        4: '',
        5: '产品编码：',
        6: ''
      },
        {
          1: '工艺状态：',
          2: '',
          3: '工艺版本：',
          4: '',
          5: '',
          6: ''
        },
        {
          1: '',
          2: '',
          3: '',
          4: '',
          5: '',
          6: ''
        },
        {
          1: '计划开始时间：',
          2: '',
          3: '计划结束时间：',
          4: '',
          5: '订单数量：',
          6: ''
        }, {
          1: '实际开始时间：',
          2: '',
          3: '实际结束时间：',
          4: '',
          5: '未执行数量：',
          6: ''
        },
      ]
    },

    refresh() {
      this.search = ''
      this.dataList1SetNull();
      this.getDataList()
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
          this.tableData = []
        }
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
        url: this.appHttp.adornAppUrl('/erpOrder'),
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
    // addOrUpdateHandle(id) {
    //   this.$nextTick(() => {
    //     this.$refs.addOrUpdate.init(id, this.firstDataId)
    //   });
    // },


    // 订单下发操作
    carryOutHandle(id) {
      this.isDisabled = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl('/erpOrder/carryOut/' + id),
        method: 'post',
        // data: this.$http.adornParams({
        //     'id':id,
        // })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.$message.success(data.msg);
          this.getDataList()
        } else {
          this.$message.error(data.msg)
        }
      })
      setTimeout(() => {
        this.isDisabled = false
      }, 1000)
    },


    /**
     *版本绑定
     **/

    versionBindHandle(id, tecVersionId, inventoryId) {
      if (tecVersionId) {
        this.$router.openTaskWindow({
          flowCode: 'technologyBindApplication',
          formId: '',
          taskId: '',
          query: null,
          params: {erpOrderId: id, inventoryId: inventoryId}
        })
      } else {
        this.$router.openTaskWindow({
          flowCode: 'technologyBindApplication',
          formId: id,
          taskId: '',
          query: null,
          params: {erpOrderId: id, inventoryId: inventoryId}
        });
      }
    },

    technologyEditHandle(id, inventoryId) {
      this.$nextTick(() => {
        this.$refs.technologyEdit.init(id, inventoryId)
      })
    },

    //附件编辑
    enclosureHandle(id) {
      this.$refs.enclosureManage.init(id)
    },

    deleteHandle(id) {
      this.$confirm('p', '提示', {
        message: `
                <p style="word-wrap:break-word">
                您确定要对该订单进行删除操作?
                </p>
            `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('erpOrder'),
          method: 'delete',
          params: this.appHttp.adornParams({
            erpOrderId: id
          })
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

    cellClassName({row, rowIndex, column, columnIndex}) {


    },

    uploadComplete() {

    },
    uploadSuccess() {

    },
    uploadError() {

    },
    uploadFinished() {

    },
    error() {

    }
  }
}
</script>
<style>
.col-red {
  color: red;
  /*background-color: #ec8e00;*/
  font-family: iconfont
}
</style>