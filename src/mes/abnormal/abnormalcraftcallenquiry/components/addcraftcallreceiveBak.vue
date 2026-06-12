<template>
  <el-dialog :title="isInserting ? '新增':'修改'" :close-on-click-modal="false" :visible.sync="visible" width="1000px"
    append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()"
      label-width="80px">

      <el-col :span="12">
        <el-form-item label="异常单号" prop="orderno">
          <el-input v-model="dataForm.orderno" placeholder="异常单号" readonly="true"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="异常设备" prop="maCodice">
          <el-select v-model="dataForm.maCodice" placeholder="请选择受影响的设备" heigh="20px">
            <!-- 遍历 -->
            <el-option v-for="(item,index) in maCodiceData" :key="index" :label="item" :value="item">

            </el-option>
          </el-select>
        </el-form-item>
      </el-col>

      <el-form-item label="异常类型" prop="atype">
        <el-select v-model="dataForm.atype" placeholder="请选择异常类型" @change="setAcceptUser" heigh="20px">

          <el-option :key="'设备异常'" :value="'设备异常'" :label="'设备异常'"></el-option>
          <el-option :key="'物料异常'" :value="'物料异常'" :label="'物料异常'"></el-option>
          <el-option :key="'生产异常'" :value="'生产异常'" :label="'生产异常'"></el-option>
          <el-option :key="'技术资料异常'" :value="'技术资料异常'" :label="'技术资料异常'"></el-option>
          <el-option :key="'其他异常'" :value="'其他异常'" :label="'其他异常'"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="接收人" prop="acceptUser">
        <el-input v-model="dataForm.acceptUser"></el-input>
      </el-form-item>

      <el-form-item label="是否停机" prop="stop">
        <el-radio-group v-model="dataForm.stop">
          <el-radio-button :label="1" :key="0">是</el-radio-button>
          <el-radio-button :label="0" :key="1">否</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="紧急程度" prop="emDegree">
        <el-radio-group v-model="dataForm.emDegree">
          <el-radio-button :label="'一般'" :key="0">一般</el-radio-button>
          <el-radio-button :label="'非常紧急'" :key="1">非常紧急</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="异常描述" prop="anote">
        <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.anote" placeholder="异常描述">
        </el-input>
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
          disabled: true,
          a_status: '',
          atype: '',
          emDegree: '',
          createuser: '',
          create_time: '',
          anote: '',
          maCodice: '',
          la_id: '',
          acceptUser: '',
          accepttime: '',
          closetime: '',
          orderno: '',
          stop: '',
        },
        formInline: {
          acceptuser: '',
          a_type: ''
        },
        dataRule: {
          // sectionId: [
          //   {required: true, message: '阶段不能为空', trigger: 'blur'}
          // ],
          maCodice: [
            { required: true, message: '设备或班组不能为空', trigger: 'blur' }
          ],
          atype: [
            { required: true, message: '异常分类不能为空', trigger: 'blur' }
          ],
          stop: [
            { required: true, message: '是否停机不能为空', trigger: 'blur' }
          ],
          emDegree: [
            { required: true, message: '紧急程度不能为空', trigger: 'blur' }
          ],
        }
      }
    },
    created() {
      this.getDataList();
    },

    methods: {
      getDataList() {
        this.maCodiceData = []

        // 获取getYcManager
        this.appHttp({
          url: this.appHttp.adornAppUrl("/abnManagement/getfname"),
          method: "post",
          params: this.appHttp.adornParams({
          }),
        }).then(({ data }) => {
          console.log(data);
          if (data && data.code === 40000) {
            for (let i = 0; i < data.instance.length; i++) {
              this.maCodiceData.push(data.instance[i].fname)
            }
          }
        })
      },

      init(id) {
        //初始化
        if (this.$refs['dataForm'] !== undefined) {
          this.$refs['dataForm'].resetFields()
        }
        //判断id，this.isInserting-布尔值
        this.isInserting = id === '' || id === undefined
        this.dataForm.id = id
        this.visible = true

        // 新增
        if (this.isInserting) {
          if (this.isInserting) {
            // 获取getYcManager
            this.appHttp({
              url: this.appHttp.adornAppUrl("/abnManagement/getYcManager"),
              method: "get",
              params: this.appHttp.adornParams({
                //传到后端的参数，后端自己生成了参数Yucum所以不用写 
              }),
            }).then(({ data }) => {
              if (data && data.code === 40000) {
                //后端传回来的参数，要写赋值，YuNum的值给orderno
                this.dataForm.orderno = data.YcNum;
              }
            });
          }
          this.dataForm.maCodice = ''
          this.dataForm.atype = ''
          this.dataForm.emDegree = '一般' //点进去自动选择
          this.dataForm.stop = '0' //点进去自动选择
          this.dataForm.anote = ''
          this.dataForm.acceptUser = ''
          this.dataForm.orderno = ''
        } else {
          // 修改
          this.appHttp({
            url: this.appHttp.adornAppUrl('/abnManagement/' + this.dataForm.id),
            methods: 'get'
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.dataForm.maCodice = data.instance.maCodice
              this.dataForm.atype = data.instance.atype
              this.dataForm.emDegree = data.instance.emDegree
              this.dataForm.stop = data.instance.stop
              this.dataForm.acceptUser = data.instance.acceptUser
              this.dataForm.orderno = data.instance.orderno
              this.dataForm.anote = data.instance.anote
            }
          })
        }
      },


      setAcceptUser() {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/abnManagement/getAcceptUser"),
          method: "get",
          params: this.appHttp.adornParams({
            'aType': this.dataForm.atype,
          }),
        }).then(({ data }) => {

          if (data && data.code === 40000) {
            this.dataForm.acceptUser = data.page.acceptUser
          }
        });
      },


      // 表单提交
      dataFormSubmit() {
        this.isSubmitDisable = true
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            var i = 1;
            this.appHttp({
              url: this.appHttp.adornAppUrl('/abnManagement'),
              method: this.isInserting ? 'post' : 'put',
              data: this.appHttp.adornParams({
                'id': this.dataForm.id || undefined,
                'maCodice': this.dataForm.maCodice,
                'atype': this.dataForm.atype,
                'emDegree': this.dataForm.emDegree,
                'acceptUser': this.dataForm.acceptUser,
                'stop': this.dataForm.stop,
                'anote': this.dataForm.anote,
                'orderno': this.dataForm.orderno,
                'astatus': '未接收' //设置提交后状态
              })
            }).then(({ data }) => {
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
                // this.getNextProcessNo();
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