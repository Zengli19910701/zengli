<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>


    <div style=" margin-top: 0px;height: 500px;">
      <split-pane :default-percent='75' :min-percent="25" split="vertical">
        <template slot="paneL">
          <div>
            <el-row class="header">
              <el-col :span="24">
                <div style="margin-top: 5px;margin-bottom: 10px">
                  <el-input
                      v-model.trim="search"
                      placeholder="请输入名称或编码进行搜索"
                      style="width: 100%"
                      size="small"
                      clearable>
                    <el-button slot="append" size="small" type="success"
                               icon="el-icon-search"
                               @click="searchHandler"></el-button>
                  </el-input>
                </div>
                <el-table
                    ref="singleTable"
                    :data="dataList"
                    border
                    highlight-current-row
                    size="medium"
                    row-key="id"
                    @current-change="handleCurrentChange"
                    style="width: 100%;">
                  <!--                                    <el-table-column-->
                  <!--                                            type="selection"-->
                  <!--                                            header-align="center"-->
                  <!--                                            align="center"-->
                  <!--                                            width="50">-->
                  <!--                                    </el-table-column>-->
                  <el-table-column
                      prop="id"
                      v-if="false">
                  </el-table-column>
                  <el-table-column
                      prop="code"
                      align="center"
                      label="存货编码"
                      :show-overflow-tooltip="true">
                  </el-table-column>
                  <el-table-column
                      prop="inventoryName"
                      align="center"
                      label="存货名称"
                      :show-overflow-tooltip="true">
                  </el-table-column>
                  <el-table-column
                      prop="categoryName"
                      align="center"
                      label="存货类别"
                      :show-overflow-tooltip="true">
                  </el-table-column>
                  <el-table-column
                      prop="mainUnit"
                      align="center"
                      label="主单位"
                      :show-overflow-tooltip="true">
                  </el-table-column>
                  <el-table-column
                      prop="type"
                      align="center"
                      label="规格型号"
                      :show-overflow-tooltip="true">
                  </el-table-column>
                  <el-table-column
                      prop="hideFlag"
                      align="center"
                      label="隐藏标识"
                      :show-overflow-tooltip="true">
                  </el-table-column>
                </el-table>
                <div style="text-align: center">
                  <el-pagination
                      @size-change="sizeChangeHandle"
                      @current-change="currentChangeHandle"
                      :current-page="current"
                      :background="true"
                      :page-sizes="[10, 20, 50, 100]"
                      :page-size="size"
                      :total="total"
                      layout="total, sizes, prev, pager, next, jumper">
                  </el-pagination>
                </div>
              </el-col>
            </el-row>
          </div>
        </template>
        <template slot="paneR">
          <el-container class="select-result-box" direction="vertical">
            <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                     @keyup.enter.native="dataFormSubmit()" label-width="80px">
              <el-col :span="24">
                <el-form-item label="订单编号" prop="orderNo">
                  <el-input v-model="dataForm.orderNo" placeholder="编号" size="mini"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="项目代码" prop="projectCode">
                  <el-input v-model="dataForm.projectCode" placeholder="项目代码" size="mini"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="产品数量" prop="qty">
                  <el-input v-model="dataForm.qty" placeholder="数量" size="mini"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="开始时间" prop="planStartTime">
                  <el-date-picker v-model="dataForm.planStartTime" placeholder="startTime" size="mini"
                                  format="yyyy-MM-dd"
                                  value-format="yyyy-MM-dd">>
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="结束时间" prop="planEndTime">
                  <el-date-picker v-model="dataForm.planEndTime" placeholder="planEndTime" size="mini"
                                  format="yyyy-MM-dd"
                                  value-format="yyyy-MM-dd">>
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="采购时间" prop="purchaseTime">
                  <el-date-picker v-model="dataForm.purchaseTime" placeholder="planEndTime" size="mini"
                                  format="yyyy-MM-dd"
                                  value-format="yyyy-MM-dd">>
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="备注" prop="inspectionRequirement">
                  <el-input type="textarea" v-model="dataForm.remark" placeholder="备注" size="mini"></el-input>
                </el-form-item>
              </el-col>
            </el-form>
            <div style="position: absolute;left: 0px;bottom: 0px;right: 0px;width: 100%;margin-left: 10px">
              <el-col :span="12">
                <el-button size="medium" @click="clearResultHandler" style="width: 100%">重置</el-button>
              </el-col>
              <el-col :span="12">

                <el-button type="success" size="medium"
                           @click="submitResultHandler" style="width: 100%">保存
                </el-button>
              </el-col>

            </div>
          </el-container>
        </template>
      </split-pane>
    </div>


    <!--        <span slot="footer" class="dialog-footer">-->
    <!--        <el-button @click="visible = false">取消</el-button>-->
    <!--        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>-->
    <!--      </span>-->
  </el-dialog>
</template>
​
<script>
export default {
  name: "add-or-update",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      currentRow: [],
      current: 1,
      size: 10,
      total: 0,
      dataList: [],
      dataForm: {
        id: '',
        orderNo: '',
        projectCode: '',
        qty: '',
        planStartTime: '',
        planEndTime: '',
        purchaseTime: '',
        remark: '',
      },
      firstDataId: '',
      search: '',
      inventoryId: '',
      dataRule: {
        orderNo: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
        projectCode: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
        qty: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
        planStartTime: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
        planEndTime: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
        purchaseTime: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {

    searchHandler() {
      this.getDataList()
    },

    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },
    // 当前页
    currentChangeHandle(val) {
      this.current = val
      this.getDataList()
    },


    clearResultHandler() {
      this.setCurrent();
      this.inventoryId = '';
      this.dataForm.id = '';
      this.dataForm.orderNo = '';
      this.dataForm.qty = '';
      this.dataForm.planStartTime = '';
      this.dataForm.planEndTime = '';
      this.dataForm.remark = '';
    },

    submitResultHandler() {
      this.dataFormSubmit();
    },

    setCurrent(row) {
      this.$refs.singleTable.setCurrentRow(row);
    },

    handleCurrentChange(val) {
      this.currentRow = val;
      this.inventoryId = this.currentRow.id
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
          'isSelfMade': 1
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

    init(id, firstDataId) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.id = id
      this.visible = true
      this.firstDataId = firstDataId
      this.inventoryId = ''
      this.getDataList()
      // 新增
      if (this.isInserting) {
        this.dataForm.orderNo = ''
        this.dataForm.projectCode = ''
        this.dataForm.purchaseTime = ''
        this.dataForm.qty = ''
        this.dataForm.planStartTime = ''
        this.dataForm.planEndTime = ''
        this.dataForm.remark = ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/erpOrder/' + this.dataForm.id, false),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.dataForm.orderNo = data.instance.orderNo
            this.dataForm.qty = data.instance.qty
            this.dataForm.planStartTime = data.instance.planStartTime
            this.dataForm.planEndTime = data.instance.planEndTime
            this.dataForm.remark = data.instance.remark
            this.dataForm.purchaseTime = data.instance.purchaseTime
            this.dataForm.projectCode = data.instance.projectCode
          }
        })
      }
    },
    // 表单提交
    dataFormSubmit() {
      if (!this.inventoryId.length > 0) {
        this.$message.warning("请先选择自制件,才能够进行保存操作!!!");
        return;
      }
      this.isSubmitDisable = true;
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('erpOrder'),
            method: this.isInserting ? 'post' : 'put',
            data: this.$http.adornParams({
              // 'firstDataId':this.firstDataId,
              'inventoryCategory': this.inventoryCategory,
              'inventoryId': this.inventoryId,
              'id': this.dataForm.id || undefined,
              'orderNo': this.dataForm.orderNo,
              'qty': this.dataForm.qty,
              'planStartTime': this.dataForm.planStartTime,
              'planEndTime': this.dataForm.planEndTime,
              'remark': this.dataForm.remark,
              'projectCode': this.dataForm.projectCode,
              'purchaseTime':this.dataForm.purchaseTime
            })
          }).then(({data}) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: data.msg,
                type: 'success',
                duration: 1500
              });
              this.visible = false;
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg)
            }
          })
        }
      });
      setTimeout(() => {
        this.$emit('refreshDataList')
        this.isSubmitDisable = false
      }, 500)
    }
  }
}
</script>