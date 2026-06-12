<template>
    <div style="padding: 16px">
        <el-tabs v-model="buttonFlag" @tab-click="scopeChange">
            <el-tab-pane label="问题反馈" name="0" style="min-height: 600px">
                <ProblemManage1 ref="ProblemManage1"></ProblemManage1>
            </el-tab-pane>
            <el-tab-pane label="处理记录" name="1" style="min-height: 600px">
                <ProblemManage2 ref="ProblemManage2"></ProblemManage2>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>
​
<script>
    import ProblemManage1 from '../components/ProblemManage1'
    import ProblemManage2 from '../components/ProblemManage2'

    export default {
        name: 'Problem',
        data() {
            return {
                buttonFlag: '0',
            }
        },
        components: {
            ProblemManage1,
            ProblemManage2
        },
        created() {

        },
        methods:{
            scopeChange(){
                this.$refs.ProblemManage1.setButtonFlag(this.buttonFlag);
                this.$refs.ProblemManage2.setButtonFlag(this.buttonFlag);
            }
        }
    }
</script>