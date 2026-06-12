<template>
    <process-shell ref="processShell" taskId="90558bb8-68c6-11ea-807f-10e7c63a3ba4">
    <!--    @beforeHandOver="beforeHandOver"
        @beforeReceive="beforeReceive"
        @initReturn="initReturn"
        @beforeCancelReceive="beforeCancelReceive"
        @beforeCompleted="beforeCompleted"-->
        <!--此处放业务表单--------------------------------------->
        <Process-Shell-Doc></Process-Shell-Doc>
        <!--此处放业务表单----------------------------------END------>
    </process-shell>
</template>
<script>
    import processShell from '@/platform/common/components/ProcessShell'
    import ProcessShellDoc from '@/demo/doc/ProcessShellDoc'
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
            processShell,
            ProcessShellDoc,
            WorkflowCheckboxGroup,
            WorkflowCheckbox,
            WorkflowRadioGroup,
            WorkflowRadio,
            WorkflowInput
        },
        created() {
            this.taskId = this.$route.query.taskId;
        },
        mounted(){
            this.$refs.processShell.init();
            //查看模式转办理模式
           /* this.$refs.processShell.beginTask({formId:'231d',flowCode:'dsadjad',callback:(result)=>{
                console.log('查看模式转办理模式返回结果',result)
                //code
            }})*/
        },
        methods: {
            // 初始化返回数据
            initReturn(data){
                this.nodeInfo=data;
            },
            // 转交事件触发
            beforeHandOver() {
                // 调用转交方法
                //code
                this.$refs.processShell.beginHandOver((result)=>{
                    if(result.type){
                        //code
                        alert(result.message)
                    }
                })
            },
            // 接收
            beforeReceive() {
                //code
                this.$refs.processShell.beginReceive((result)=>{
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
