<template>
    <el-dialog
        :title="'设置工作日信息'"
        :close-on-click-modal="false"
        :visible.sync="visible"
        width="800px"
        append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                @keyup.enter.native="dataFormSubmit()" label-width="150px">
          <el-form-item label="选择年份：" prop="workday">
              <el-date-picker v-model="dataForm.workday" size="mini"  type="year" style="width:150px"/>
              <button type="button" class="el-button el-button--plain el-button--mini" style="left:20px;position: relative;" @click="deleteAllyear()">
                <span>删除该年份信息</span>
              </button>
              <!-- {{dataForm.workday}} -->
          </el-form-item>
          <el-form-item label="已编辑年份：" prop="year">
              {{dataForm.year}}
          </el-form-item>
          <el-form-item label="休息日选项：" prop="offday">
            <input type="checkbox" value="6" v-model="checked"/>周六
            <input type="checkbox" value="0" v-model="checked"/>周日
            <!-- {{checked}} -->
          </el-form-item>
          <el-form-item label="自定义休息日：" prop="workdayset">
            <el-date-picker v-model="dataForm.workdayset" 
                            type="daterange" 
                            value-format="yyyy-MM-dd"
                            :picker-options="pickerOptions" 
                            range-separator="至"
                            start-placeholder="开始日期"
                            end-placeholder="结束日期"/>
            <button type="button" class="el-button el-button--success el-button--small" @click="addpicker"><i class="el-icon-plus"></i></button>
                              <!-- {{dataForm.workdayset}}
                              {{daysData}} -->
          </el-form-item>
          <el-form-item>
            <div v-for="(item,index) in daysData" :key="index">
              <el-form-item>
                <el-date-picker v-model="item.time" 
                                type="daterange" 
                                value-format="yyyy-MM-dd"
                                :picker-options="pickerOptions" 
                                range-separator="至"
                                start-placeholder="开始日期"
                                end-placeholder="结束日期"/>
                <button type="button" class="el-button el-button--danger el-button--small" @click="delepicker(item,index)"><i class="el-icon-delete"></i></button>
              </el-form-item>
            </div>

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
  name: "calendarDrawer",
  data() {
    return {
      pickerOptions:{
        shortcuts:[{
            text:'最近一周',
            onClick(picker) {
                const end = new Date();
                const start = new Date();
                end.setTime(end.getTime() + 3600*1000*24*7);
                picker.$emit('pick',[start,end]);
            }
        },{
            text:'最近一个月',
            onClick(picker) {
                const end = new Date();
                const start = new Date();
                end.setTime(end.getTime() + 3600*1000*24*30);
                picker.$emit('pick',[start,end]);
            }
        },
        ]
      },
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        // 选择年份
        workday: '',
        // 选择星期六日
        offday: '',
        // 自定义休息日
        workdayset: '',
        // 已编辑年份
        year:[]
      },
      //星期六日
      checked:[],
      //自定义日期
      daysData:[],
      dataRule: {        
        workday: [
          {required: true, message: '选择年份不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(years) {
      this.visible = true
      this.dataForm.workday = years

      this.appHttp({
        url: this.appHttp.adornAppUrl('/BasCalendar/getYear'),
        method: 'get',
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.dataForm.year = []
          for (let i = 0; i < data.page.length; i++) {
            this.dataForm.year.push(data.page[i].year)
          }
        } else {
          this.dataForm.year = []
        }
      })
    },
    //删除一整年日期
    deleteAllyear() {
      var years =new Date(this.dataForm.workday).getFullYear()
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对&nbsp ${years} &nbsp的全年工作日信息进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/BasCalendar'),
          method: 'delete',
          data: this.appHttp.adornParams(years)
        }).then(result => {
          let data = result.data
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message({
              message: '操作成功',
              type: 'success',
              duration: 1500,
            })
            this.visible = false;
            this.$emit('refreshDataList')
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
      })
    },
    //添加日期选择器
    addpicker() {
      this.daysData.push({time:''})
    },
    //删除日期选择器
    delepicker(item,index) {
      this.daysData.splice(index,1)
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      //选择年份
      let year = new Date(this.dataForm.workday).getFullYear()
      //选择星期六日
      this.dataForm.offday = this.checked.join(",")
      //自定义休息日
      var workset=[]
      // console.log("ths",this.dataForm.workdayset);
      if(this.dataForm.workdayset!=null){
        if(this.dataForm.workdayset.length >0){
          workset.push(this.dataForm.workdayset.join(","))
        }
      }
      for (let i = 0; i < this.daysData.length; i++) {
        workset.push(this.daysData[i].time.join(","))
      }
      // console.log(this.dataForm.workdayset.length);

      var dataForm = {
        workday:year,
        offday:this.dataForm.offday,
        workdayset:workset
      }
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/BasCalendar/setday'),
            method: 'POST',
            data: this.appHttp.adornParams(dataForm)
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