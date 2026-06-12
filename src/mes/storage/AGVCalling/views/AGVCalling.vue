<template>
    <div style="padding: 16px">
        <el-tabs v-model="buttonFlag" @tab-click="scopeChange">
            <el-tab-pane label="AGV呼叫" name="0" style="min-height: 600px">
                <AGVCallout ref="AGVCallout"></AGVCallout>
            </el-tab-pane>
            <el-tab-pane label="呼叫记录查询" name="1" style="min-height: 600px">
                <AGVCallquery ref="AGVCallquery"></AGVCallquery>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>
​
<script>
    import AGVCallout from '../components/AGVCallout'
    import AGVCallquery from '../components/AGVCallquery'

    export default {
        name: 'AGVCalling',
        data() {
            return {
                buttonFlag: '0',
            }
        },
        components: {
            AGVCallout,
            AGVCallquery
        },
        created() {

        },
        methods:{
            scopeChange(){
                this.$refs.AGVCallout.setButtonFlag(this.buttonFlag);
                this.$refs.AGVCallquery.setButtonFlag(this.buttonFlag);
            }
        }
    }
</script>