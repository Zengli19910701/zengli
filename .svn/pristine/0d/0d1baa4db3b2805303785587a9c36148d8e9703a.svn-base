<template>
  <div>
    <inventory-select ref="inventorySelect" @submit="selectResultHandle(arguments)"></inventory-select>
    <div class="ms-order-info">
      <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="80px">
        <el-row :gutter="24">
          <!--          <el-divider content-position="left">订单信息</el-divider>-->
          <el-col :span="8">
            <el-form-item label="项目代码" prop="projectCode">
              <workflow-input v-model="dataForm.projectCode" placeholder="项目代码"
                              :operationName="'edit'"></workflow-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="订单编号" prop="orderNo">
              <workflow-input v-model="dataForm.orderNo" placeholder="订单编号" :operationName="'edit'"></workflow-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" style="height: 51px">
            <el-form-item label="产品编码" prop="inventoryId">
              <workflow-input v-model="code" placeholder="产品编码" readonly>
                <workflow-button slot="append" icon="el-icon-search" @click="inventorySelectHandle"
                                 :operationName="'edit'"></workflow-button>
              </workflow-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="产品名称" prop="inventoryId">
              <workflow-input v-model="inventoryName" placeholder="产品名称" readonly
                              :operationName="'edit'"></workflow-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="合同额" prop="contractPrice">
              <workflow-input-number v-model="dataForm.contractPrice" :precision="2" :step="0.1" placeholder="合同额"
                                     style="width:50%" :operationName="'edit'"></workflow-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="产品数量" prop="qty">
              <workflow-input-number v-model="dataForm.qty" placeholder="产品数量" :min="1"
                                     :operationName="'edit'"></workflow-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="开始时间" prop="planStartTime">
              <workflow-date-picker v-model="dataForm.planStartTime" placeholder="计划开始时间"
                                    format="yyyy-MM-dd"
                                    value-format="yyyy-MM-dd"
                                    :operationName="'edit'">
              </workflow-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="结束时间" prop="planEndTime">
              <workflow-date-picker v-model="dataForm.planEndTime" placeholder="计划结束时间"
                                    format="yyyy-MM-dd"
                                    value-format="yyyy-MM-dd"
                                    :operationName="'edit'">
              </workflow-date-picker>
            </el-form-item>
          </el-col>
          <!--          <el-col :span="8">-->
          <!--            <el-form-item label="任务班组" prop="teamId">-->
          <!--              <workflow-select v-model="dataForm.teamId" placeholder="任务班组" :operationName="'edit'">-->
          <!--                <el-option v-for="item in teamList" :key="item.id" :value="item.id"-->
          <!--                           :label="item.name"></el-option>-->
          <!--              </workflow-select>-->
          <!--            </el-form-item>-->
          <!--          </el-col>-->
          <!--          <el-col :span="8">-->
          <!--            <el-form-item label="采购时间" prop="purchaseTime">-->
          <!--              <workflow-date-picker v-model="dataForm.purchaseTime" placeholder="计划采购时间"-->
          <!--                                    format="yyyy-MM-dd"-->
          <!--                                    :operationName="'edit'"-->
          <!--                                    value-format="yyyy-MM-dd">>-->
          <!--              </workflow-date-picker>-->
          <!--            </el-form-item>-->
          <!--          </el-col>-->
          <el-col :span="12">
            <el-form-item label="备注" prop="remark">
              <workflow-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.remark"
                              placeholder="" :operationName="'edit'"></workflow-input>
            </el-form-item>
          </el-col>
        </el-row>

        <div v-if="tecInfo">
          <el-divider content-position="left">工艺信息</el-divider>
          <el-col :span="24">
            <el-form-item label="工艺版本" prop="tecVersionId">
              <workflow-select :operationName="'tecBind'" v-model="dataForm.tecVersionId" placeholder="请选择工艺版本"
                               clearable
                               @change="changeHandle"
                               @clear="clearHandle"
                               style="width: 50%">
                <el-option v-for="item in versionLIst" :key="item.id" :value="item.id"
                           :label="item.versionNo"></el-option>
              </workflow-select>
              <workflow-button
                  v-model="dataForm.tecVersionId"
                  @click="tecBindHandle"
                  type="primary"
                  :disabled="tecBindBtn"
                  :operationName="'tecBind'">绑定
              </workflow-button>
              <workflow-button
                  v-model="dataForm.tecVersionId"
                  type="primary"
                  :disabled="tecViewBtn"
                  :operationName="'tecInfo'"
                  @click="$router.openTaskWindow({ flowCode: 'technologyEditApplication',formId:dataForm.tecVersionId })">
                工艺查看
              </workflow-button>
            </el-form-item>
          </el-col>
        </div>
      </el-form>
    </div>


    <el-row :gutter="24" v-show="hasFormId">
      <el-col :span="24">
        <el-divider content-position="left">成本信息</el-divider>
        <div>
          <workflow-button @click="insertEvent(-1)" type="success" icon="el-icon-plus" :operationName="'edit'">增加
          </workflow-button>
          <workflow-button
              @click="$refs.xTable.removeCheckboxRow()" icon="el-icon-delete" type="danger"
              :operationName="'edit'">删除
          </workflow-button>
          <workflow-button @click="getOrderInfo()" icon="el-icon-refresh" :operationName="'edit'">刷新</workflow-button>
          <!--      <vxe-button @click="saveEvent()" size="mini">保存</vxe-button>-->


          <div>
            <vxe-table
                style="margin-top: 10px"
                border
                resizable
                keep-source
                ref="xTable"
                align="left"
                size="mini"

                :data="dataList"
                :edit-rules="validRules"
                :edit-config="{trigger: 'click', mode: 'cell', showStatus: true, icon: 'fa fa-pencil' , enabled: editable}"
            >
              <vxe-table-column type="checkbox" width="60"></vxe-table-column>
              <!--                    <vxe-table-column type="seq" width="60"></vxe-table-column>-->
              <vxe-table-column type="seq" width="60"></vxe-table-column>
              <vxe-table-column field="type" title="成本类型" :edit-render="{name: '$select', options: typeList}"
                                class="vxe-select--panel"></vxe-table-column>
              <vxe-table-column field="supplierName" title="供应商名称" :edit-render="{name: 'input'}"
                                align="left"></vxe-table-column>
              <vxe-table-column field="price" title="报价" :edit-render="{name: 'input'}"
                                align="left"></vxe-table-column>
              <vxe-table-column field="unit" title="单位"
                                align="left">元
              </vxe-table-column>
              <vxe-table-column field="sequence" title="排序号" width="80"
                                :edit-render="{name: '$input', props: {type: 'number'}}"
                                align="center"></vxe-table-column>

            </vxe-table>
          </div>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="24" v-show="hasFormId">
      <el-col :span="24">
        <el-divider content-position="left">节点信息</el-divider>
        <div>
          <workflow-button @click="insertEvent1(-1)" type="success" icon="el-icon-plus" :operationName="'edit'">增加
          </workflow-button>
          <workflow-button
              @click="$refs.xTable1.removeCheckboxRow()" icon="el-icon-delete" type="danger"
              :operationName="'edit'">删除
          </workflow-button>
          <workflow-button @click="getOrderInfo()" icon="el-icon-refresh" :operationName="'edit'">刷新</workflow-button>
          <!--      <vxe-button @click="saveEvent()" size="mini">保存</vxe-button>-->


          <div>
            <vxe-table
                style="margin-top: 10px"
                border
                resizable
                keep-source
                ref="xTable1"
                align="left"
                size="mini"
                :data="dataList1"
                :edit-rules="validRules1"
                :edit-config="{trigger: 'click', mode: 'cell', showStatus: true, icon: 'fa fa-pencil' , enabled: editable}"
            >
              <vxe-table-column type="checkbox" width="60"></vxe-table-column>
              <!--                    <vxe-table-column type="seq" width="60"></vxe-table-column>-->
              <vxe-table-column type="seq" width="60"></vxe-table-column>
              <vxe-table-column field="nodeName" title="节点名称" :edit-render="{name: 'input'}"
                                align="left"></vxe-table-column>
              <vxe-table-column field="planStartTime" title="开始时间"
                                :edit-render="{name: '$input', props: {type: 'date'}}"
                                align="left"></vxe-table-column>
              <vxe-table-column field="planEndTime" title="结束时间" :edit-render="{name: '$input',  props: {type: 'date'}}"
                                align="left"></vxe-table-column>
              <vxe-table-column field="sequence" title="排序号" width="80"
                                :edit-render="{name: '$input', props: {type: 'number'}}"
                                align="center"></vxe-table-column>

            </vxe-table>
          </div>
        </div>
      </el-col>
    </el-row>

    <div v-if="planView">
      <el-row :gutter="24">
        <el-col :span="24">
          <el-divider content-position="left">计划排程</el-divider>
          <div>
            <vxe-table
                size="mini"
                resizable
                auto-resize
                :edit-rules="validRules2"
                keep-source
                ref="bTable"
                align="center"
                show-overflow
                border="inner"
                @edit-closed="editClosedEventB"
                :edit-config="{enabled:planEdit,trigger: 'click', mode: 'row'}"
                :data="processDate">
              <vxe-table-column type="seq" width="60"></vxe-table-column>
              <vxe-table-column field="taskNo" title="任务单号"></vxe-table-column>
              <!--                  <vxe-table-column field="sectionName" title="工段"></vxe-table-column>-->
              <vxe-table-column field="processNo" title="工序编码"></vxe-table-column>
              <vxe-table-column field="processName" title="工序名称"></vxe-table-column>
              <vxe-table-column field="planStartTime" title="计划开始时间"
                                :edit-render="{name: '$input', props: {type: 'date'}}"></vxe-table-column>
              <vxe-table-column field="planEndTime" title="计划结束时间"
                                :edit-render="{name: '$input', props: {type: 'date'}}"></vxe-table-column>
              <vxe-table-column field="processContent" title="工序内容"></vxe-table-column>
            </vxe-table>
          </div>
        </el-col>
      </el-row>
    </div>

  </div>
</template>

<script>
import workflowSelect from '@/platform/common/components/ace-ui/WorkflowSelect'
import workflowDatePicker from '@/platform/common/components/ace-ui/WorkflowDatePicker'
import workflowButton from "@/platform/common/components/ace-ui/WorkflowButton"
import workflowInput from "@/platform/common/components/ace-ui/WorkflowInput"
import workflowInputNumber from '@/platform/common/components/ace-ui/WorkflowInputNumber'
import {getUUID} from "../platform/utils";

import inventorySelect from '@/mes/components/InventorySelect'

export default {
  name: "FlowOrderAdd",
  data() {
    return {
      hasFormId: false,
      processDate: [],
      teamList: [],

      tecBindBtn: false,
      tecViewBtn: false,

      planEdit: false,
      planView: false,
      tecInfo: false,
      editable: false,

      typeList: [
        // {label: '', value: ''},
        {label: '采购', value: '1'},
        {label: '外协', value: '0'}
      ],

      dataRule: {
        orderNo: [
          {required: true, message: '订单编号不能为空', trigger: 'blur'}
        ],
        projectCode: [
          {required: true, message: '项目代码不能为空', trigger: 'blur'}
        ],
        inventoryId: [
          {required: true, message: '产品信息不能为空', trigger: 'blur'}
        ],
        contractPrice: [
          {required: true, message: '合同额不能为空', trigger: 'blur'}
        ],
        qty: [
          {required: true, message: '订单数量不能为空', trigger: 'blur'}
        ],
        planStartTime: [
          {required: true, message: '计划开始时间不能为空', trigger: 'blur'}
        ],
        planEndTime: [
          {required: true, message: '计划结束时间不能为空', trigger: 'blur'}
        ],
        purchaseTime: [
          {required: true, message: '计划采购时间时间不能为空', trigger: 'blur'}
        ],
        tecVersionId: [
          {required: true, message: '工艺版本不能为空', trigger: 'blur'}
        ],
        teamId: [
          {required: true, message: '任务班组不能为空', trigger: 'blur'}
        ]

      },

      validRules: {
        supplierName: [
          {required: true, message: '供应商名称必须填写'},
        ],
        type: [
          {required: true, message: '类别必须填写'},
        ],
        price: [
          {required: true, type: "number", message: '报价为空 或格式不对'},
        ],
        // sequence: [
        //   {required: true, message: '排序号必须填写'},
        // ],
      },

      validRules1: {
        nodeName: [
          {required: true, message: '节点名称必须填写'},
        ],
        planStartTime: [
          {required: true, message: '开始时间必须填写'},
        ],
        planEndTime: [
          {required: true, message: '结束时间必须填写'},
        ],
        // sequence: [
        //   {required: true, message: '排序号必须填写'},
        // ],
      },

      validRules2: {
        planStartTime: [
          {required: true, message: '日期必须填写'}
        ],
        planEndTime: [
          {required: true, message: '日期必须填写'}
        ]
      },

      messageBox: null,

      flowCode: 'orderAddApplication',
      code: '',
      inventoryName: '',

      dataForm: {
        id: '',
        tecVersionId: '',
        contractPrice: '',
        projectCode: '',
        orderNo: '',
        qty: '',
        soCode: '',
        planStartTime: '',
        planEndTime: '',
        state: '',
        remark: '',
        inventoryId: '',
        purchaseTime: '',
        teamId: ''
      },
      dataList: [],
      dataList1: [],
      versionLIst: [],

      userInfo: '',
      formId: '',
      addFlag: 0,
    }
  },
  inject: ["processShell"],
  components: {
    workflowSelect,
    workflowDatePicker,
    workflowButton,
    workflowInput,
    workflowInputNumber,
    inventorySelect
  },
  mounted() {
    this.processShell.$on("saveBtnClick", this.dataFormSubmit);
    this.processShell.$on("beforeSave", this.dataFormSubmit);
    this.processShell.$on("beforeUpdate", this.dataFormSubmit);
    this.processShell.$on("beforeHandOver", this.beforeHandOver);
    this.processShell.$on("beforeUpdate", this.beforeUpdate);
  },
  created() {
    this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
    let availableOperations = this.processShell.nodeInfo.availableOperations
    console.log(this.userInfo)
    this.appId = this.$cookie.get("appName");
    this.init()
    availableOperations.forEach(item => {
      console.log(item)
      if (item == 'edit') {
        this.editable = true;
      }
      if (item == 'tecInfo') {
        this.tecInfo = true;
      }
      if (item == 'planView') {
        this.planView = true;
      }
      if (item == 'planEdit') {
        this.planEdit = true;
      }
    })

    if (this.planView == true) {
       this.getRouteList();
    }

    },
  methods: {
    testBtnHandler() {
      this.processShell.rename("自定义标题")
    },

    saveBtnHandler() {

    },

    init() {
      let formId = this.processShell.nodeInfo.flow.businessKey;
      if (formId != undefined && formId != null && formId != '') {
        this.hasFormId = true
        this.addFlag = 0
        this.formId = formId
        this.dataForm.id = this.formId
        this.getOrderInfo()
        if (this.enabled = true) {
          this.processShell.createButton({
            name: '保存',
            type: 'primary',
            eventName: 'saveBtnClick',
            operations: ['edit']
          });
        }
      } else {
        this.addFlag = 1
        this.formId = getUUID();
        this.dataForm.id = this.formId;
      }
    },

    clearHandle() {
      this.tecBindBtn = false
      this.tecViewBtn = true
    },

    changeHandle() {
      this.tecBindBtn = false
      this.tecViewBtn = false
    },

    tecBindHandle() {
      this.$refs['dataForm'].validate(async (valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/erpOrder/updateOrderInfo'),
            method: 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id,
              'tecVersionId': this.dataForm.tecVersionId,
            })
          }).then((request) => {
            if (request.data.code === 40000) {
              this.tecBindBtn = true;
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(request.data.msg)
            }
          })
        }
      })
    },


    beforeUpdate(data, next) {
    },


    inventorySelectHandle() {
      this.$refs.inventorySelect.init()
    },

    selectResultHandle(val) {
      this.dataForm.inventoryId = val[0][0].id
      this.code = val[0][0].code
      this.inventoryName = val[0][0].inventoryName
      console.log(val)
    },

    getOrderInfo() {
      this.appHttp({
        url: this.appHttp.adornAppUrl(`/erpOrder/findErpOrderInfo/` + this.dataForm.id),
        methods: 'get'
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.dataForm.id = data.instance.id;
          this.dataForm.tecVersionId = data.instance.tecVersionId
          this.dataForm.projectCode = data.instance.projectCode
          this.dataForm.orderNo = data.instance.orderNo
          this.dataForm.inventoryId = data.instance.inventoryId
          this.code = data.instance.inventoryNo;
          this.inventoryName = data.instance.inventoryName
          this.dataForm.contractPrice = data.instance.contractPrice
          this.dataForm.qty = data.instance.qty
          this.dataForm.planStartTime = data.instance.planStartTime
          this.dataForm.planEndTime = data.instance.planEndTime
          this.dataForm.purchaseTime = data.instance.purchaseTime
          this.dataForm.remark = data.instance.remark
          this.dataForm.teamId = data.instance.teamId
          this.dataList = data.list;
          this.dataList1 = data.nodeList;
          if (this.dataForm.tecVersionId) {
            this.tecBindBtn = true
          }

          if (this.tecInfo == true) {
            this.appHttp({
              url: this.appHttp.adornAppUrl('/tecVersion/getApplyVersionByInventoryId/' + this.dataForm.inventoryId),
              method: 'get',
            }).then(({data}) => {
              if (data && data.code === 40000) {
                this.versionLIst = data.list
                if (this.versionLIst.length == 0) {
                  this.$alert('当前产品下无工艺信息，请先编辑工艺，再进行绑定！', '', {
                    confirmButtonText: '确定',
                    // callback: action => {
                    //     this.$message({
                    //         type: 'info',
                    //         message: `action: ${ action }`
                    //     });
                    // }
                  });
                } else {
                }
              } else {
                this.versionLIst = []
                this.$message.error(data.message)
              }
            });

          }
        }
      }).catch(() => {
      })
    },

    editClosedEventB({row, column}) {
      if ((row.planStartTime != null || row.planEndTime != null) && row.planStartTime > row.planEndTime) {
        this.$message.warning("计划开始时间不能大于计划结束时间");
        this.getRouteList()
      } else {
        let bTable = this.$refs.bTable;
        let field = column.property
        let cellValue = row[field]
        // 判断单元格值是否被修改
        if (bTable.isUpdateByRow(row, field)) {
          setTimeout(() => {
            this.appHttp({
              url: this.appHttp.adornAppUrl('/planEdit/action/updateScRouteInfo'),
              method: 'put',
              data: this.appHttp.adornData({
                'id': row.id,
                'planStartTime': row.planStartTime,
                'planEndTime': row.planEndTime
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
              } else {
                this.messageBox && this.messageBox.close()
                this.messageBox = this.$message.error(data.msg)
                // this.getBomNodeProcessList()
              }
            })
            // 局部更新单元格为已保存状态
            this.$refs.xTable.reloadRow(row, null, field)
          }, 300)
        }
      }
    },

    getRouteList() {
      this.processDate = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/planEdit/queryRouteList'),
        method: 'get',
        params: this.appHttp.adornParams({
          'erpOrderId': this.dataForm.id,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.processDate = data.list
          // this.total = data.page.total
        } else {
          this.processDate = []
        }
      })
    },


    async insertEvent(row) {
      let record = {
        id: getUUID(),
        jointId: this.formId
      }
      let {row: newRow} = await this.$refs.xTable.insertAt(record, row)
      await this.$refs.xTable.setActiveCell(newRow, 'type')
    },

    async insertEvent1(row) {
      let record = {
        id: getUUID(),
        jointId: this.formId
      }
      let {row: newRow} = await this.$refs.xTable1.insertAt(record, row)
      await this.$refs.xTable.setActiveCell(newRow, 'nodeName')
    },

    async saveEvent(arg) {
      const {insertRecords, removeRecords, updateRecords} = this.$refs.xTable.getRecordset()
      const {insertRecords1, removeRecords1, updateRecords1} = this.$refs.xTable1.getRecordset()

      const errMap = await this.$refs.xTable.validate().catch(errMap => errMap)
      if (errMap) {
        // this.$message.warning('校验不通过,请完善输入框内容！')
      } else {
        const errMap1 = await this.$refs.xTable1.validate().catch(errMap => errMap)
        if (errMap1) {

        } else {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/standardItem/addOrUpdateStandardItem'),
            method: 'post',
            data: this.appHttp.adornData({
              'standardId': this.standId,
              'insertRecords': insertRecords,
              'updateRecords': updateRecords,
              'removeRecords': removeRecords,
              'insertRecords1': insertRecords1,
              'updateRecords1': updateRecords1,
              'removeRecords1': removeRecords1
            })
          }).then(({data}) => {
            if (data && data.code === 40000) {
              this.$message.success(data.msg);
              if (arg) {
                this.visible = false;
              } else {
                this.getDataList();
              }
            } else {
              this.getDataList();
              this.$message.error(data.msg);
            }
          });
        }
        // this.$message.success('校验通过！')
      }
    },

    dateFormat() {
      let date = new Date();
      let year = date.getFullYear();
      /* 在日期格式中，月份是从0开始的，因此要加0
       * 使用三元表达式在小于10的前面加0，以达到格式统一  如 09:11:05
       * */
      let month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
      let day = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
      let hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
      let minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
      let seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
      // 拼接
      return year + "-" + month + "-" + day + " " + hours + ":" + minutes + ":" + seconds
    },


    dataFormSubmit(next) {
      this.$refs['dataForm'].validate(async (valid) => {
        if (valid) {
          const errMap = await this.$refs.xTable.validate().catch(errMap => errMap)
          if (errMap) {
            // this.$message.warning('校验不通过,请完善输入框内容！')
          } else {
            if (valid) {
              const errMap1 = await this.$refs.xTable1.validate().catch(errMap => errMap)
              if (errMap1) {

              } else {
                const {insertRecords, removeRecords, updateRecords} = this.$refs.xTable.getRecordset()
                // const {insertRecords, removeRecords, updateRecords} = this.$refs.xTable.getRecordset()
                this.appHttp({
                  url: this.appHttp.adornAppUrl(`erpOrder`),
                  method: 'post',
                  data: this.appHttp.adornData({
                    'addFlag': JSON.stringify(this.addFlag),
                    'instance': JSON.stringify(this.dataForm),
                    'insertRecords': JSON.stringify(insertRecords),
                    'updateRecords': JSON.stringify(updateRecords),
                    'removeRecords': JSON.stringify(removeRecords),
                    'insertRecords1': JSON.stringify(this.$refs.xTable1.getRecordset().insertRecords),
                    'updateRecords1': JSON.stringify(this.$refs.xTable1.getRecordset().updateRecords),
                    'removeRecords1': JSON.stringify(this.$refs.xTable1.getRecordset().removeRecords)
                  })
                }).then((request) => {
                  if (request.data.code === 40000) {
                    if (this.addFlag == 1) {
                      this.processShell.reloadPage({
                        formId: this.dataForm.id,
                        flowCode: this.flowCode
                      });
                    } else {
                      this.getOrderInfo();
                      this.$message.success(request.data.msg)

                    }

                  } else {
                    this.messageBox && this.messageBox.close();
                    this.messageBox = this.$message.error(request.data.msg)
                  }
                });
              }
            }
          }
        }
      })
    },
    async beforeHandOver(next) {
      if (this.tecInfo == true && this.tecBindBtn != true) {
        this.$alert('请先绑定工艺信息，在进行转交操作！', '', {
          confirmButtonText: '确定',
          // callback: action => {
          //     this.$message({
          //         type: 'info',
          //         message: `action: ${ action }`
          //     });
          // }
        })
        return;
      }
      if (this.planEdit) {
        const $table = this.$refs.bTable;
        const errMap = await $table.validate(true).catch(errMap => errMap);
        if (errMap) {
          this.$message.warning("请先完成排程 再进行转交操作")
          return;
        } else {
          next();
        }
      } else {
        next();
      }
      // this.appHttp({
      //   url: this.appHttp.adornAppUrl(`borrowBooks`),
      //   method: 'put',
      //   data: this.appHttp.adornData(this.dataForm)
      // }).then((request) => {
      //   if (request.data.code === 40000) {
      //     next();
      //   } else {
      //     this.messageBox && this.messageBox.close();
      //     this.messageBox = this.$message.error(request.data.msg)
      //   }
      // })
    },


  }
}
</script>

<style lang="scss" scoped>
.ms-order-info {
  overflow: hidden;

  .el-col {
    //margin-bottom: -10px;
    //background-color: red;
  }
}
</style>
