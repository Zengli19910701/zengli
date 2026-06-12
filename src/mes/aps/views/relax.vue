<template>
  <div>
    <!-- <i class="el-icon-circle-plus-outline"  @click="dialogFormVisible = true"></i> -->
    <el-dialog
      title="考勤信息"
      :visible.sync="dialogFormVisible"
      @close="clear">
      <el-form  v-model="form" style="text-align: left" ref="dataForm">
        <el-form-item label="班组编号" :label-width="formLabelWidth">
          <label  > {{this.form.workteamNo}}
            </label>
        </el-form-item>
<!--         <el-form-item label="是否加班" :label-width="formLabelWidth" prop="title">-->
<!--           <input type="checkbox"   v-model="form.workAddStatus">-->
<!--        </el-form-item>-->
        <el-form-item label="工作日状态" :label-width="formLabelWidth">
          <label  >    &nbsp正常作息&nbsp    </label>
          <input type="radio" value="0" v-model="form.workAddStatus" autocomplete="off"></input>
          <label  >    &nbsp周末加班&nbsp    </label>
          <input type="radio" value="1"  v-model="form.workAddStatus" autocomplete="off"></input>
          <label  >    &nbsp法定休假&nbsp   </label>
          <input type="radio" value="2"  v-model="form.workAddStatus" autocomplete="off"></input>
        </el-form-item>
        <el-form-item label="日期" :label-width="formLabelWidth" prop="author">
          <label  >{{ date
            }}</label>
        </el-form-item>
        <el-form-item label="说明" :label-width="formLabelWidth" prop="abs">
          <el-input type="textarea" v-model="form.comments" autocomplete="off"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>

        <el-button type="primary" @click="onSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>


  export default {
    name: 'EditForm',
    data () {
      return {
        url: {
          edit: "/aps/basCalendar/edit",
        },

        date:"",
        dialogFormVisible: false,
        form: {
          id      :'',
          workteamNo: '',
          workDate: '',
          comments:'',
          workAddStatus: "",
        },
        form2: {

        },
        formLabelWidth: '120px'
      }
    },
    // watch: {
    //   // 如果 `question` 发生改变，这个函数就会运行
    //   form: function () {
    //     alert(1111111111111)
    //     console.log(this.form2)
    //     alert(this.form2.workAddStatus)
    //     switch (this.form2.workAddStatus) {
    //       case 'true': "1";
    //       case 'false':"0";
    //      default :return 2 ;
    //      break;
    //     }
    //     alert(this.form2.workAddStatus)
    //   }
    // },





    methods: {

      clear () {
        this.form = {
          id      :'',
          workteamNo: '',
          workDate: '',
          comments:'',
          workAddStatus: "",
        }
      },
      onSubmit () {
        this.form2=this.form
        this.appHttp({
          url: this.appHttp.adornAppUrl('/basCalendar/edit'),
          method: 'post',
          data: this.appHttp.adornParams({
            apsBasCalendar:this.form
          })
        }).then(({data}) => {
          this.dialogFormVisible = false
          this.clear()
          this.$emit('onSubmit')

        })



        //
        // httpAction(this.url.edit,this.form2,'post').then((res) => {
        //   console.log(res)
        //   if (res.success) {
        //     console.log(res)
        //     this.dialogFormVisible = false
        //     this.clear()
        //     this.$emit('onSubmit')
        //   }
        //   if (res.code === 510) {
        //     this.$message.warning(res.message)
        //   }
        // })
      }
    }
  }
</script>

<style scoped>
  .el-icon-circle-plus-outline {
    font-size: 10px;
    float: right;
    cursor: pointer;
  }
</style>
