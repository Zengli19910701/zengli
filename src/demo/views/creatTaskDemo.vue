<template>
    <el-form>
        <el-row :gutter="20"  label-width="80px">
            <el-col :span="12">
                <el-form-item label="flowCode">
                    <el-input v-model="flowCode"></el-input>
                </el-form-item>

            </el-col>
            <el-col :span="12">
                <el-form-item label="formId">
                    <el-input v-model="formId"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="24">
                <el-button @click="creatBtnClickHandler">创建任务</el-button>
            </el-col>
            <el-col v-if="taskId" :span="24" style="margin-top: 20px">
                <h2 style="color: #1a9d00">创建成功</h2>
                <h3 style="margin-top: 10px">任务Id：{{taskId}}</h3>
            </el-col>

        </el-row>

    </el-form>
</template>

<script>
   /* flowBusinessKey: "form12"
    flowCode: "test_hxy"
    flowInstanceId: "62501"
    id: "62516"
    nodeCode: "step_01"
    nodeId: "8fed5866-9608-4e6b-8e34-eb563316aba3"
    nodeName: "部门审批"*/
    export default {
        name: "creatTaskDemo",
        data() {
            return {
                flowCode:'',
                formId:'',
                taskId:''
            }
        },
        components: {
        },
        created() {

        },
        mounted(){
        },
        methods: {
            creatBtnClickHandler(){
                this.$http({
                    url:this.$http.adornWorkFlowUrl('bpm/createFlowIntanceByCode'),
                    method:'post',
                    data:this.$http.adornData({
                        code: this.flowCode,
                        businessKey: this.formId
                    })
                }).then(({data})=>{
                    this.taskId = data.flow.id;
                }).catch(()=>{

                });
            }
        }
    }
</script>

<style scoped>

</style>
