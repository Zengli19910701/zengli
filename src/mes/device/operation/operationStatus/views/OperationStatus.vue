<template>
    <div style="padding: 16px">
        <el-tabs v-model="buttonFlag" @tab-click="scopeChange">
            <el-tab-pane label="压力粗滤器1前" name="0" style="min-height: 600px">
                <label1 ref="label1"></label1>
            </el-tab-pane>
            <el-tab-pane label="压力粗滤器2前" name="1" style="min-height: 600px">
<!--                <label2 ref="label2"></label2>-->
            </el-tab-pane>
        </el-tabs>
    </div>
</template>
​
<script>
    import label1 from '../components/Label1'
    import label2 from '../components/Lable2'

    export default {
        name: 'Problem',
        data() {
            return {
                buttonFlag: '0',
            }
        },
        components: {
            label1,
            label2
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