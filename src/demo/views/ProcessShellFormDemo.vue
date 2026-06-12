<template>
    <div>
    <el-form>
        <h1>测试表单页</h1>
        <el-button @click="refreshClickHandle">
            刷新
        </el-button>
        <el-button @click="reloadClickHandle">
            重载
        </el-button>
        <Workflow-Input></Workflow-Input>
    </el-form>
        <ProcessShellDoc></ProcessShellDoc>
    </div>
</template>
<script>
    import ProcessShellDoc from "../doc/ProcessShellDoc";
    import WorkflowCheckboxGroup from "@/platform/common/components/ace-ui/WorkflowCheckboxGroup"
    import WorkflowCheckbox from "@/platform/common/components/ace-ui/WorkflowCheckbox"
    import WorkflowRadioGroup from "@/platform/common/components/ace-ui/WorkflowRadioGroup"
    import WorkflowRadio from "@/platform/common/components/ace-ui/WorkflowRadio"
    import WorkflowInput from "@/platform/common/components/ace-ui/WorkflowInput"
    export default {
        name: "processShellDemo",
        data() {
            return {
                checkList:[],
                messageBox: '',
                taskId: '',
                formId:'form110',
                flowCode:'test01',
                nodeInfo: null
            }
        },
        components: {
            WorkflowCheckboxGroup,
            WorkflowCheckbox,
            WorkflowRadioGroup,
            WorkflowRadio,
            WorkflowInput,
            ProcessShellDoc
        },
        inject:['processShell',"reload"],
        created() {
            this.taskId = this.$route.query.taskId;

            this.processShell.$on("beforeHandOver",this.beforeHandOver);
            this.processShell.$on("beforeReceive",this.beforeReceive);
            this.processShell.$on("beforeReject",this.beforeReject)
        },
        mounted(){
            //this.$refs.processShell.init();
            //查看模式转办理模式
           /* this.$refs.processShell.beginTask({formId:'231d',flowCode:'dsadjad',callback:(result)=>{
                console.log('查看模式转办理模式返回结果',result)
                //code
            }})*/
        },
        methods: {
            refreshClickHandle(){
                this.reload()
            },
            reloadClickHandle(){
                this.processShell.reloadPage({formId:"n10",flowCode:"hxy"})
            },
            // 初始化返回数据
            initReturn(data){
                this.nodeInfo=data;
            },
            // 转交事件触发
            beforeHandOver() {
                // 调用转交方法
                //code
                this.processShell.beginHandOver((result)=>{
                    if(result.type){
                        //code
                        alert(result.message)
                    }
                })
            },
            beforeReject(){
                this.processShell.beginReject((result)=>{
                    console.log(result)
                })
            },
            // 接收
            beforeReceive() {
                //code
                this.processShell.beginReceive((result)=>{
                    if(result.type){
                        //code
                        alert(result.message)
                    }
                })
            },
            // 取消接收
            beforeCancelReceive() {
                //code
                this.$refs.processShell.beginCancelReceive((result)=>{
                    if(result.type){
                        //code
                        alert(result.message)
                    }
                })
            },
            // 办结完毕
            beforeCompleted() {
                //code
                this.$refs.processShell.beginCompleted((result)=>{
                    if(result.type){
                        //code
                        alert(result.message)
                    }
                })
            }
        }
    }
</script>

<style scoped>

</style>
