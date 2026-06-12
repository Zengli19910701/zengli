<template>
   <el-dialog title="添加书籍"
              :close-on-click-modal="false"
              :visible.sync="visible"
              width="900px"
              append-to-body>
      <el-form :model="formData" label-width="80px" style="margin-top: 10px">
         <el-form-item label="书籍名称">
            <el-input v-model="formData.name"></el-input>
         </el-form-item>
         <el-form-item label="书籍价格">
            <el-input v-model="formData.price"></el-input>
         </el-form-item>
      </el-form>
      <span slot="footer">
         <el-button v-if="type==='add'" type="primary" @click="submitHandler">提交</el-button>
         <el-button v-if="type==='edit'" type="warning" @click="updateHandler">修改</el-button>
         <el-button @click="visible=false">取消</el-button>

      </span>
   </el-dialog>
</template>

<script>
    export default {
        name: "Demo",
        data(){
            return {
               formData:{
                  name:'',
                  price:''
               },
               type:'',
               visible:false,
            }
        },
        computed:{

        },
        methods:{
           //提交新建
            submitHandler(){
               //post
               this.$http({
                 // url:this.$http.adornUrl('/demo/books',false),
                  url:'http://192.168.16.192/demo/books',
                  method:'post',
                  data:this.$http.adornData(this.formData)
               }).then((result)=>{
                  if(result.data.code===40000){
                     this.$message({
                        message: result.data.msg,
                        type: 'success',
                     });
                     this.visible=false
                     this.$emit('add-success')
                  }else{
                     this.$message({
                        message: result.data.msg,
                        type: 'error',
                     });
                  }
               }).catch((error)=>{
                  console.log('http請求失敗',error)
               })
            },
           //修改编辑
           updateHandler(){
              this.$http({
                 url:this.$http.adornUrl('/demo/books',false),
                 method:'put',
                 data:this.$http.adornData(this.formData)
              }).then((result)=>{
                 if(result.data.code===40000){
                    this.$message({
                       message: result.data.msg,
                       type: 'success',
                    });
                    this.visible=false
                    this.$emit('update-success')
                 }else{
                    this.$message({
                       message: result.data.msg,
                       type: 'error',
                    });
                 }
              }).catch((error)=>{
                 console.log('http請求失敗',error)
              })
           },
           //弹窗初始化
           addInit(){
               this.visible=true;
               this.type='add';
               this.formData = {
                  name:'',
                  price:''
               }
           },
           editInit(data){
               console.log('修改数据',data)
              this.visible=true;
              this.type='edit';
              this.formData = data
           }
        }
    }
</script>

<style scoped>

</style>
