<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <div>
      <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
               @keyup.enter.native="dataFormSubmit()" label-width="80px">
        <el-form-item label="工序编号" prop="processNo">
          <el-input v-model="dataForm.processNo" placeholder="编号" readonly></el-input>
        </el-form-item>
        <el-form-item label="工序名称" prop="processName">
          <el-input v-model="dataForm.processName" placeholder="名称"></el-input>
        </el-form-item>
        <el-form-item label="工序内容" prop="processContent">
          <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                    v-model="dataForm.processContent" placeholder="内容"></el-input>
        </el-form-item>
        <!--            <el-form-item label="检验标准" prop="inspectionRequirement">-->
        <!--                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"-->
        <!--                          v-model="dataForm.inspectionRequirement" placeholder="检验标准"></el-input>-->
        <!--            </el-form-item>-->
        <el-form-item label="生产方式" prop="productionMode">
          <el-radio-group v-model="dataForm.productionMode">
            <el-radio-button :label="1">自制</el-radio-button>
            <el-radio-button :label="0">外协</el-radio-button>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="检验方式" prop="inspectionFlag">
          <el-checkbox-group v-model="dataForm.inspectionFlag">
            <el-checkbox-button :label="'0'" :key="0">专检</el-checkbox-button>
            <el-checkbox-button :label="'1'" :key="1">自检</el-checkbox-button>
            <!--                        <el-checkbox-button :label="'2'" :key="2">互检</el-checkbox-button>-->
            <!--                        <el-checkbox-button :label="'3'" :key="3">军检</el-checkbox-button>-->
          </el-checkbox-group>

          <!--                    <el-radio-group v-model="dataForm.inspectionFlag" size="small">-->
          <!--                        <el-radio-button :label="0" style="z-index: 999">是</el-radio-button>-->
          <!--                        <el-radio-button :label="1" style="z-index: 999">否</el-radio-button>-->
          <!--                    </el-radio-group>-->
        </el-form-item>
        <el-form-item label="定额工时" prop="ratedHour">
          <el-input-number v-model="dataForm.ratedHour" :min="1" :max="9999999" placeholder="定额工时"></el-input-number>
        </el-form-item>
        <!--                <el-form-item label="关键工序" prop="kefFlag" >-->
        <!--                    <el-radio-group v-model="dataForm.keyFlag" size="middle">-->
        <!--                        <el-radio-button :label="1">是</el-radio-button>-->
        <!--                        <el-radio-button :label="0">否</el-radio-button>-->
        <!--                    </el-radio-group>-->
        <!--                </el-form-item>-->
        <el-form-item label="备注" prop="remarks">
          <el-input v-model="dataForm.remarks" placeholder="备注"></el-input>
        </el-form-item>
      </el-form>
    </div>

    <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "add-or-update",
  data() {
    return {
      sectionList: [],
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        keyFlag: '',
        processNo: '',
        processName: '',
        processContent: '',
        productionMode: 1,
        inspectionFlag: [],
        ratedHour: '',
        sequence: '',
        remarks: '',
        bomNodeId: ''
      },

      sequence: '',
      bomNodeId: '',
      dataRule: {
        processNo: [
          {required: true, message: '工序编号不能为空', trigger: 'blur'}
        ],
        processName: [
          {required: true, message: '工序名称不能为空', trigger: 'blur'}
        ],
        processContent: [
          {required: true, message: '工序内容不能为空', trigger: 'blur'}
        ],
        inspectionFlag: [
          {required: true, message: '检验项目不能为空', trigger: 'blur'}
        ],
        productionMode: [
          {required: true, message: '生产方式不能为空', trigger: 'blur'}
        ],
        ratedHour: [
          {required: true, message: '周期不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(id, sequence, bomNodeId) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.id = id
      this.visible = true

      this.appHttp({
        url: this.appHttp.adornAppUrl('/basSection/querySectionIdAndName'),
        method: 'get',
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.sectionList = data.list
        } else {
          this.sectionList = []
        }
      })

      // 新增
      if (this.isInserting) {
        this.dataForm.processNo = ''
        this.dataForm.keyFlag = ''
        this.dataForm.processName = ''
        this.dataForm.processContent = ''
        this.dataForm.inspectionRequirement = ''
        this.dataForm.productionMode = 1
        this.dataForm.ratedHour = ''
        this.dataForm.remarks = ''
        this.dataForm.sequence = sequence;
        this.dataForm.bomNodeId = bomNodeId
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/technology/' + this.dataForm.id, false),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.dataForm.processNo = data.instance.processNo
            this.dataForm.keyFlag = data.instance.keyFlag
            this.dataForm.inspectionFlag = data.instance.inspectionFlag.split(',');
            this.dataForm.processName = data.instance.processName
            this.dataForm.processContent = data.instance.processContent
            this.dataForm.productionMode = data.instance.productionMode
            this.dataForm.inspectionRequirement = data.instance.inspectionRequirement
            this.dataForm.ratedHour = data.instance.ratedHour
            this.dataForm.remarks = data.instance.remarks
            this.dataForm.bomNodeId = data.instance.bomNodeId;
            this.dataForm.sequence = data.instance.sequence
          }
        })
      }
    },

    labelChange(label) {
      this.dataForm.radio = label
    },
    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/technology'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id || undefined,
              'processNo': this.dataForm.processNo,
              'keyFlag': this.dataForm.keyFlag,
              'processName': this.dataForm.processName,
              'processContent': this.dataForm.processContent,
              'productionMode': this.dataForm.productionMode,
              'inspectionFlag': this.dataForm.inspectionFlag.toString(),
              'inspectionRequirement': this.dataForm.inspectionRequirement,
              'ratedHour': this.dataForm.ratedHour,
              'remarks': this.dataForm.remarks,
              'sequence': this.dataForm.sequence || undefined,
              'bomNodeId': this.dataForm.bomNodeId,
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
              this.$emit('refreshDataList')
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg)
            }
          })
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false
      }, 500)
    }
  }
}
</script>