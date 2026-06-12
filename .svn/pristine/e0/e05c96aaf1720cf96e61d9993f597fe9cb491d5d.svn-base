<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <el-form-item label="工序编号" prop="processNo">
        <el-input v-model="dataForm.processNo" placeholder="编号" disabled></el-input>
      </el-form-item>
<!--      <el-form-item label="选择阶段" prop="sectionId">-->
<!--        <el-select v-model="dataForm.sectionId" placeholder="请选择阶段">-->
<!--          <el-option v-for="item in sectionList" :key="item.id" :value="item.id"-->
<!--                     :label="item.name"></el-option>-->
<!--        </el-select>-->
<!--      </el-form-item>-->
      <el-form-item label="工序名称" prop="processName">
        <el-input v-model="dataForm.processName" placeholder="名称"></el-input>
      </el-form-item>
<!--      <el-form-item label="工序类别" prop="processCategory">-->
<!--        <el-input v-model="dataForm.processCategory" placeholder="类别"></el-input>-->
<!--      </el-form-item>-->
      <el-form-item label="工序内容" prop="processContent">
        <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 8}"
                  v-model="dataForm.processContent" placeholder="内容"></el-input>
      </el-form-item>
      <el-form-item label="生产方式" prop="productionMode">
        <el-radio-group v-model="dataForm.productionMode">
          <el-radio-button :label="1">自制</el-radio-button>
          <el-radio-button :label="0">外协</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <!--            <el-col :span="12">-->
      <el-form-item label="是否专检" prop="inspectionFlag">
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
      <!--            </el-col>-->
<!--      <el-form-item label="定额工时" prop="processCycle">-->
<!--        <el-input-number v-model="dataForm.processCycle" :min="1" placeholder="定额工时"></el-input-number>-->
<!--      </el-form-item>-->
      <el-form-item label="备注" prop="remark">
        <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.remark"
                  placeholder="备注"></el-input>
      </el-form-item>
    </el-form>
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
      sectionList: '',
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        processNo: '',
        processName: '',
        processCategory: '',
        processContent: '',
        processCycle: '',
        remark: '',
        inspectionFlag: [],
        productionMode: '1',
        sectionId: ''
      },
      dataRule: {
        sectionId: [
          {required: true, message: '阶段不能为空', trigger: 'blur'}
        ],
        processName: [
          {required: true, message: '工序名称不能为空', trigger: 'blur'}
        ],
        processCategory: [
          {required: true, message: '类别不能为空', trigger: 'blur'}
        ],
        processContent: [
          {required: true, message: '工序内容不能为空', trigger: 'blur'}
        ],
        inspectionFlag: [
          {required: true, message: '检验类别不能为空', trigger: 'blur'}
        ],
        productionMode: [
          {required: true, message: '生产方式不能为空', trigger: 'blur'}
        ],
        processCycle: [
          {required: true, message: '周期不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.id = id
      this.visible = true

      // this.appHttp({
      //     url: this.appHttp.adornAppUrl('/basSection/querySectionIdAndName'),
      //     method: 'get',
      // }).then(({data}) => {
      //     if (data && data.code === 40000) {
      //         this.sectionList = data.list
      //     } else {
      //         this.sectionList = []
      //     }
      // })

      // 新增
      if (this.isInserting) {
        this.getNextProcessNo();
        this.dataForm.processName = ''
        this.dataForm.processCategory = ''
        this.dataForm.processContent = ''
        this.dataForm.processCycle = ''
        this.dataForm.remark = ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/basProcess/' + this.dataForm.id),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.dataForm.processNo = data.instance.processNo
            this.dataForm.processName = data.instance.processName
            this.dataForm.processCategory = data.instance.processCategory
            this.dataForm.processContent = data.instance.processContent
            this.dataForm.processCycle = data.instance.processCycle
            this.dataForm.remark = data.instance.remark;
            this.dataForm.sectionId = data.instance.sectionId;
            this.dataForm.productionMode = data.instance.productionMode;
            this.dataForm.inspectionFlag = data.instance.inspectionFlag.split(',');
            this.dataForm.keyFlag = data.instance.keyFlag;

          }
        })
      }
    },

    getNextProcessNo() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basProcess/getNextProcessNo'),
        method: 'get',
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.dataForm.processNo = data.processNo
        } else {
          this.processNo = '';
          this.$message.error("获取工序编码出错！")
        }
      })

    },


    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/basProcess'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id || undefined,

              'sectionId': this.dataForm.sectionId,
              'processNo': this.dataForm.processNo,
              'processName': this.dataForm.processName,
              'processCategory': this.dataForm.processCategory,
              'processContent': this.dataForm.processContent,
              'processCycle': this.dataForm.processCycle,
              'productionMode': this.dataForm.productionMode,
              'remark': this.dataForm.remark,
              'inspectionFlag': this.dataForm.inspectionFlag.toString(),
              'keyFlag': this.dataForm.keyFlag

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
              this.getNextProcessNo();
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