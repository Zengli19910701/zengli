<template>
  <el-dialog
      :title="'设置日期信息'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="800px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="150px">
      <el-form-item label="节假日日期" prop="day">
        <el-input v-model="dataForm.day" placeholder="节假日日期" disabled style="width:80%"></el-input>
      </el-form-item>
      <el-form-item label="节假日状态" prop="state">
        <el-radio-group v-model="dataForm.state">
          <el-radio-button :label="1">上班</el-radio-button>
          <el-radio-button :label="0">休假</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="所属组织" prop="organizationId">
        <el-input v-model="dataForm.organizationId" placeholder="所属组织"  style="width:80%"></el-input>
      </el-form-item>
      <el-form-item label="班次" prop="workstaff">
        <el-radio-group v-model="dataForm.workstaff">
          <el-radio-button :label="0" @click.native="setworktime($event,'0')">普通</el-radio-button>
          <el-radio-button :label="1" @click.native="setworktime($event,'1')">早班</el-radio-button>
          <el-radio-button :label="2" @click.native="setworktime($event,'2')">中班</el-radio-button>
          <el-radio-button :label="3" @click.native="setworktime($event,'3')">晚班</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="班次时间" prop="worktime">
        <el-time-picker v-model="dataForm.worktime"
                        is-range
                        format="HH:mm"
                        value-format="HH:mm"
                        start-placeholde="开始时间"
                        range-separator="至"
                        end-placeholde="结束时间"
                        placeholder="选择时间范围">
        </el-time-picker>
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
  name: "setDayinfo",
  data() {
    return {
      sectionList: '',
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id:"",
        year:'',
        day:"",
        state:"",
        organizationId:"",
        workstaff:"",
        worktime:[]
      },
      dataRule: {        
        // state: [
        //   {required: true, message: '部门编号不能为空', trigger: 'blur'}
        // ],
      }
    }
  },
  methods: {
    init(id) {
        this.visible = true
        this.dataForm.id = id
        this.appHttp({
          url: this.appHttp.adornAppUrl('/BasCalendar/' + id),
          methods: 'GET',
        }).then(({data}) => {
          console.log(data);
          if (data && data.code === 40000) {
            this.dataForm= data.instance
            this.dataForm.worktime=[ "08:30", "10:30" ]
          }
        })
    },
    //班次改变时，同步班次时间
    setworktime(e,workstaff){
      // console.log("bain",workstaff);
      // console.log(e.target.tagName);
      if(e.target.tagName == 'INPUT'){return;}
      if(workstaff =="0"){
        this.dataForm.worktime=[ "08:30", "10:30" ]
      }else if(workstaff =="1"){
        this.dataForm.worktime=[ "08:00", "09:00" ]
      }else if(workstaff =="2"){
        this.dataForm.worktime=[ "10:00", "14:00" ]
      }else if(workstaff =="3"){
        this.dataForm.worktime=[ "14:00", "16:00" ]
      }
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      console.log(this.dataForm.state);
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/BasCalendar'),
            method: 'put',
            data: this.appHttp.adornParams({
              'id':this.dataForm.id,
              'year':this.dataForm.year,
              'day':this.dataForm.day,
              'state':this.dataForm.state,
              'organizationId': this.dataForm.organizationId,
              'workstaff': this.dataForm.workstaff,
            })
          }).then(({data}) => {
            console.log(data);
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
<style scoped>
/* el-input禁用后字体颜色不变 */
.el-input /deep/ .el-input__inner{
  color: rgb(83, 80, 80) !important;
  cursor: pointer;
}
</style>