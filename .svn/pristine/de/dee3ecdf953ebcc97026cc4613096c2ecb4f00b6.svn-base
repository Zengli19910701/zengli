<template>
  <div>
    <div>
      <ul class="right-btn111">
        <li @click="bomEditHandle">ＢＯＭ编制</li>
        <li @click="technologyEditHandle">工艺编制</li>
      </ul>
    </div>
    <article v-show="level==1">
      <el-row :gutter="10" style="padding: 0 0 10px 0" v-if="!hideFlag">
        <el-col :span="24" class="align-right">
          <workflow-button type="primary"
                           icon="el-icon-view"
                           title="展开全部"
                           size="mini"
                           @click="$refs.xTree.setAllTreeExpand(true)">展开全部
          </workflow-button>
          <workflow-button
              style="margin-right: 12px"
              type="danger"
              :disabled="dataListSelectionsId.length <= 0"
              icon="el-icon-delete"
              title="删除选择节点"
              size="mini"
              @click="deleteHandle(false,'','')">批量删除
          </workflow-button>
        </el-col>
      </el-row>
      <vxe-table
          ref="xTree"
          size="small"
          border
          :loading="bomTreeLoading"
          :height="bomTableHeight"
          auto-resize
          show-overflow
          row-id="id"
          :data="bomTree"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :tree-config="{children: 'children', expandAll: true, line: true,}">
        <vxe-table-column type="checkbox" width="60px" align="center"></vxe-table-column>
        <vxe-table-column
            header-align="left"
            align="left"
            min-width="240"
            title="编码-名称"
            tree-node>
          <template slot-scope="scope">
            <p class="key-name">
              {{ scope.row.name }}
            </p>
          </template>
        </vxe-table-column>
        <vxe-table-column
            field="num"
            align="center"
            title="基础数量">
        </vxe-table-column>
        <vxe-table-column
            field="mainUnit"
            align="center"
            title="单位">
        </vxe-table-column>
        <vxe-table-column
            header-align="center"
            field="inventoryNo"
            align="center"
            title="存货编号">
        </vxe-table-column>
        <vxe-table-column
            header-align="center"
            align="center"
            title="规格型号"
            field="specifications"
            :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
            field="isSelfmade"
            header-align="center"
            align="center"
            title="属性">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.isSelfmade == '-2'" effect="dark" type="info">虚设品号</el-tag>
            <el-tag v-if="scope.row.isSelfmade == '-1'" effect="dark" type="danger">外协件</el-tag>
            <el-tag v-else-if="scope.row.isSelfmade == '0'" effect="dark" type="success">采购件</el-tag>
            <el-tag v-else-if="scope.row.isSelfmade == '1'" effect="dark" type="primary">自制件</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
            v-if="!hideFlag"
            fixed="right"
            header-align="center"
            align="center"
            width="300"
            title="操作">
          <template slot-scope="scope">
            <el-button
                size="mini"
                type="text"
                title="修改"
                :disabled="scope.row.parentId === '0'"
                @click="addOrUpdateHandle(scope.row.id,scope.row.isSelfmade,scope.row.name,'','',scope.row.inventoryId,scope.row.num)">修改
            </el-button>
            <el-button
                :disabled="scope.row.parentId==='0'"
                type="text"
                size="mini"
                @click="addOrUpdateHandle('','-1','',scope.row.parentId,scope.row.versionId,'','')"
                title="新增同级节点">新增同级节点
            </el-button>
            <el-button
                :disabled="scope.row.isSelfmade == 0"
                type="text"
                size="mini"
                @click="addOrUpdateHandle('','-1','',scope.row.id,scope.row.versionId,'','')"
                title="新增下级节点">新增下级节点
            </el-button>
            <el-button
                :disabled="scope.row.parentId==''||scope.row.parentId==null"
                title="移动"
                size="mini"
                type="text"
                @click="mvBOMShow(scope.row.id,scope.row.name,scope.row.inventoryName,scope.row.parentId,scope.row.parentName,scope.row.versionId)">移动
            </el-button>
            <el-button
                :disabled="scope.row.parentId==='0'"
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.id,scope.row.inventoryName)">删除
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
      <AddBOM ref="AddBOM" @refreshDataList="getBomTree"></AddBOM>
      <BOMMove ref="BOMMove" @refreshDataList="getBomTree"></BOMMove>
    </article>

    <article v-show="level==2">
              <el-col :span="24">
                <el-row style="position: absolute;z-index: 999">
                  <el-col :span="24">
                    <el-tabs v-model="scope"  type="card"
                             @tab-click="scopeChange">
                      <el-tab-pane label="工艺信息绑定" name="1">

                      </el-tab-pane>
                      <el-tab-pane label="工艺图纸" name="3">

                      </el-tab-pane>
                      <el-tab-pane label="物料绑定" name="4">

                      </el-tab-pane>
                      <el-tab-pane label="检验标准绑定" name="5">

                      </el-tab-pane>
                      <el-tab-pane label="产品图纸" name="2">

                      </el-tab-pane>
                    </el-tabs>
                  </el-col>
                </el-row>
                <div>
                  <process-bind ref="ProcessBind"
                                        v-show="scope== 1"></process-bind>
                  <product-drawing ref="ProductDrawing" v-show="scope==2"></product-drawing>
                  <technology-drawing ref="TechnologyDrawing" v-show="scope==3"></technology-drawing>
                  <material-binding ref="MaterialBinding" v-show="scope==4"></material-binding>
                  <inspection-standard ref="InspectionStandard"
                                       v-show="scope==5"></inspection-standard>
                </div>
              </el-col>
    </article>
  </div>


</template>
​
<script>
import selectUserForSecretLevel from '@/platform/common/components/select/SelectUserForSecretLevel.vue'
import workflowRadioGroup from '@/platform/common/components/ace-ui/WorkflowRadioGroup'
import workflowCheckbox from '@/platform/common/components/ace-ui/WorkflowCheckbox'
import workflowCheckboxGroup from '@/platform/common/components/ace-ui/WorkflowCheckboxGroup'
import workflowSelect from '@/platform/common/components/ace-ui/WorkflowSelect'
import workflowRadio from '@/platform/common/components/ace-ui/WorkflowRadio'
import workflowDatePicker from '@/platform/common/components/ace-ui/WorkflowDatePicker'
import workflowButton from "@/platform/common/components/ace-ui/WorkflowButton"
import workflowInput from "@/platform/common/components/ace-ui/WorkflowInput"
import workflowUpload from '@/platform/common/components/ace-ui/WorkflowUpload'
import workflowInputNumber from '@/platform/common/components/ace-ui/WorkflowInputNumber'
import selectAuth from '@/platform/common/components/selectAuth'
import selectRole from '@/platform/common/components/select/SelectRole'
import fileUploader from '@/platform/common/components/ace-ui/WorkflowUpload'

import AddBOM from './technologyCenter/bomComponents/AddBOM'
import BOMMove from './technologyCenter/bomComponents/BOMMove'


import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import ElCarouselItem from "@/platform/ace-ui/container/carousel/AceCarouselItem";
import ProcessBind from "./technologyCenter/technologyComponents/ProcessBind";
import ProductDrawing from './technologyCenter/technologyComponents/ProductDrawing'
import TechnologyDrawing from './technologyCenter/technologyComponents/TechnologyDrawing'
import MaterialBinding from './technologyCenter/technologyComponents/MaterialBind'
import InspectionStandard from './technologyCenter/technologyComponents/InspectionStandardBind'

export default {
  name: 'Technology',
  data() {
    return {
      bomTreeLoading: false,
      bomTableHeight: document.documentElement.clientHeight - 220,
      hideFlag: false,
      userInfo: [],
      level: '1',
      treeData: [],
      dataList: [],
      dataListLoading: false,
      scope: '1',
      size: 10,
      total: 0,
      filterText: '',
      //树状目录默认数据格式修改
      bomProps: {
        label: 'name',
        id: 'id',
        children: 'children'
      },
      defaultProps: {
        children: 'children',
        label: 'name'
      },

      //message实例容器  用于关闭上一个message
      messageBox: null,
      bomTree: [],
      firstDataId: '',
      firstDataName: '',
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      dataListSelectionsParentId: [],
      search: '',
      versionId: '',
      bomNodeId: '',
      dataForm: {
        id: '',
        inventoryId: '',
        flowCode: 'technologyEditApplication',
        flowId: ''
      },
      addFlg: 0,
      selfMadeBom: []

    };
  },

  inject: ["processShell"],

  components: {
    selectUserForSecretLevel,
    workflowRadioGroup,
    workflowCheckbox,
    workflowCheckboxGroup,
    workflowSelect,
    workflowRadio,
    workflowDatePicker,
    workflowButton,
    workflowInput,
    workflowUpload,
    workflowInputNumber,
    selectAuth,
    selectRole,
    fileUploader,


    AddBOM,
    BOMMove,
    singleSelectionTree,


    ProcessBind,
    ElCarouselItem,
    ProductDrawing,
    TechnologyDrawing,
    MaterialBinding,
    InspectionStandard
  },
  mounted() {
    // this.processShell.createButton({
    //   name: '版本迭代',
    //   type: 'primary',
    //   eventName: 'copyBtn',
    //   operations: ['copy']
    // });
    //
    // this.processShell.$on("copyBtn", this.versionCopy);

    this.processShell.$on("beforeSave", this.dataFormSubmit);

    this.processShell.$on("beforeHandOver", this.beforeHandOver);

  },
  created() {
    this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
    this.appId = this.$cookie.get("appName");
    this.init()
  },

  watch: {
    filterText(val) {
      this.$refs.bomTree.filter(val)
    },
  },

  beforeDestroy() {
    // alert("1234
    //
    // ")

  },
  methods: {
    testBtnHandler() {
      this.processShell.rename("自定义标题")

    },
    init() {
      let formId = this.processShell.nodeInfo.flow.businessKey;
      let availableOperations = this.processShell.nodeInfo.availableOperations
      let nodeCode = this.processShell.nodeInfo.code;
      // console.log("availableOperations")
      // console.log(availableOperations)
      // console.log("availableOperations")

      this.dataForm.inventoryId = this.$route.params.inventoryId
      //如果存在隐藏标识 或者 是结束节点 那么久隐藏
      availableOperations.forEach(item => {
        if (item == 'hideFlag') {
          this.hideFlag = true;
          this.bomTableHeight = document.documentElement.clientHeight - 170

        }
        this.hideFlag = false;
      })
      // this.hideFlag = false;

      this.addFlg = 0
      this.formId = formId
      this.versionId = formId;
      this.getBomTree();
    },


    bomEditHandle() {
      this.level = 1;
    },
    technologyEditHandle() {
      this.level = 2;
      // this.queryBOMSelfMadeTreeList();
      this.scope = '1';
      this.scopeChange();
    },
    scopeChange() {
      if (this.scope == '1') {
        //工艺路线绑定工序
        this.$refs.ProcessBind.init(this.versionId, this.hideFlag);
      } else if (this.scope == '2') {
        this.$refs.ProductDrawing.init(this.versionId);
      } else if (this.scope == '3') {
        this.$refs.TechnologyDrawing.init(this.versionId, this.hideFlag);
      } else if (this.scope == '4') {
        //材料绑定
        this.$refs.MaterialBinding.init(this.versionId, this.hideFlag);
      } else if (this.scope == '5') {
        this.$refs.InspectionStandard.init(this.versionId, this.hideFlag);
      }
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id)
        this.dataListSelectionsName.push(val.records[i].inventoryName)
        this.dataListSelectionsParentId.push(val.records[i].parentId)

      }
    },
    //表格多选清空
    selectionClearHandle() {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      this.dataListSelectionsParentId = []
    },

    refresh() {
      this.search = ''
    },

    getSelectedDataId(val) {
      this.firstDataId = val
      this.getDataList()
    },

    // 新增 / 修改
    addOrUpdateHandle(id, isSelfmade, name, parentId, versionId, inventoryId, num) {
      this.$nextTick(() => {
        this.$refs.AddBOM.init(id, isSelfmade, name, parentId, versionId, inventoryId, num)
      })
    },
    //BOM 移动界面打开
    mvBOMShow(id, name, inventoryName, parentId, parentName, versionId) {
      this.$refs.BOMMove.init(id, name, inventoryName, parentId, parentName, versionId);
    },


    getSelectedDataIsLeaf(val) {
      this.isLeaf = val;
    },


    filterNode(value, data) {
      if (!value) return true
      return data.name.indexOf(value) !== -1
    },

    checkBom(data, checked, childChecked) {
      this.bomNodeId = data.id
      this.scopeChange()
    },

    //获取bom树形数据
    getBomTree() {
      this.bomTree = []
      this.bomTreeLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl('bom/queryBOMTreeList'),
        method: 'get',
        params: this.appHttp.adornParams({
          'versionId': this.versionId
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.bomTree = data.list
          this.bomTreeLoading = false
        } else {
          this.bomTree = []
          this.bomTreeLoading = false
        }
      })
    },
    //获取BOM树自制件
    queryBOMSelfMadeTreeList() {
      this.selfMadeBom = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/bom/queryBOMSelfMadeTreeList'),
        method: 'get',
        params: this.appHttp.adornParams({
          'versionId': this.versionId

        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.selfMadeBom = data.list
        } else {
          this.selfMadeBom = []
        }
      })
    },

    beforeSave() {
      alert("111")
    },

    dataFormSubmit(next) {
      if (this.addFlg === 1) {
        this.appHttp({
          url: this.appHttp.adornAppUrl(`tecVersion/add/addTechnologyVersion`),
          method: 'post',
          data: this.appHttp.adornData(this.dataForm)
        }).then((request) => {
          if (request.data.code === 40000) {
            this.addFlg = 0;
            this.processShell.reloadPage({
              formId: this.dataForm.id,
              flowCode: this.dataForm.flowCode
            })

          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(request.data.msg)
          }
        })
      }
    },

    beforeHandOver(next) {
      next();
      // this.appHttp({
      //     url: this.appHttp.adornAppUrl(`tecVersion/versionDefine`),
      //     method: 'put',
      //     data: this.appHttp.adornData(this.dataForm)
      // }).then((request) => {
      //     if (request.data.code === 40000) {
      //         next();
      //     } else {
      //         this.messageBox && this.messageBox.close();
      //         this.messageBox = this.$message.error(request.data.msg)
      //     }
      // })
    },


    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
      let ids = ''
      for (var i = 0; i < this.dataListSelectionsId.length; i++) {
        ids += this.dataListSelectionsId[i] + ",";
      }
      ids = isAloneDelete ? id : ids
      let names = isAloneDelete ? [name] : this.dataListSelectionsName
      if (isAloneDelete === false) {
        this.dataListSelectionsParentId.forEach(item => {
          if (item === "0") {
            this.isRoot = true
          }
        });
        if (this.isRoot) {
          this.$message.error("根节点不能删除，请重新选择！")
          this.isRoot = false
          return
        }
      }
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对名为&nbsp ${names.join(', ')} &nbsp的节点(包括子节点)进行删除操作?

                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/bom'),
          method: 'delete',
          data: this.appHttp.adornParams({ids: ids, versionId: this.versionId})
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
            this.getBomTree();
            this.selectionClearHandle()
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
      });
    },

    versionCopy() {

    },

    getUuid() {
      let s = [];
      let hexDigits = "0123456789abcdef";
      for (let i = 0; i < 36; i++) {
        s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
      }
      s[14] = "4";  // bits 12-15 of the time_hi_and_version field to 0010
      s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1);  // bits 6-7 of the clock_seq_hi_and_reserved to 01
      s[8] = s[13] = s[18] = s[23] = "-";

      let uuid = s.join("");
      return uuid;
    },
  }
}
</script>
<style lang="scss" scoped>
.split-pane {
  position: relative;
  margin-top: -15px;
  height: calc(100vh - 150px);
}

.right-btn111 {
  position: absolute;
  float: right;
  right: 40px;
  top: 220px;
  z-index: 88;
  width: 30px;
  font-size: 14px;
  text-align: center;

  li {
    line-height: 16px;
    color: #FFF;
    cursor: pointer;
    margin-bottom: 10px;
    background-color: #005996;
    width: inherit;
    padding: 20px 8px;
    border-radius: 4px 0 0 4px;
  }
}
</style>
