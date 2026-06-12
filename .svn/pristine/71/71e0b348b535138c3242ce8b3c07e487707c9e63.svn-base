<template>
    <div style="padding: 16px">
        <el-tabs v-model="buttonFlag" @tab-click="scopeChange">
            <el-tab-pane label="退料单申请" name="0" style="min-height: 600px">
                <backingList ref="backingList"></backingList>
            </el-tab-pane>
            <el-tab-pane label="退料单查询" name="1" style="min-height: 600px">
                <backingQuery ref="backingQuery"></backingQuery>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>
​
<script>
    import backingList from '../components/backingList'
    import backingQuery from '../components/backingQuery'

    export default {
        name: 'ERPbacking',
        data() {
            return {
                buttonFlag: '0',
            }
        },
        components: {
            backingList,
            backingQuery,
        },
        created() {

        },
        methods:{
            scopeChange(){
                this.$refs.backingList.setButtonFlag(this.buttonFlag);
                this.$refs.backingQuery.setButtonFlag(this.buttonFlag);
            }
        }
    }
</script>