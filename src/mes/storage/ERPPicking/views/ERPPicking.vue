<template>
    <div style="padding: 16px">
        <el-tabs v-model="buttonFlag" @tab-click="scopeChange">
            <el-tab-pane label="领料单申请" name="0" style="min-height: 600px">
                <pickingList ref="pickingList"></pickingList>
            </el-tab-pane>
            <el-tab-pane label="领料单查询" name="1" style="min-height: 600px">
                <pickingQuery ref="pickingQuery"></pickingQuery>
            </el-tab-pane>
            <el-tab-pane label="领料单入库" name="2" style="min-height: 600px">
                <pickingStorageIn ref="pickingStorageIn"></pickingStorageIn>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>
​
<script>
    import pickingList from '../components/pickingList'
    import pickingQuery from '../components/pickingQuery'
    import pickingStorageIn from '../components/pickingStorageIn'

    export default {
        name: 'ERPPicking',
        data() {
            return {
                buttonFlag: '0',
            }
        },
        components: {
            pickingList,
            pickingQuery,
            pickingStorageIn
        },
        created() {

        },
        methods:{
            scopeChange(){
                this.$refs.pickingList.setButtonFlag(this.buttonFlag);
                this.$refs.pickingQuery.setButtonFlag(this.buttonFlag);
                this.$refs.pickingStorageIn.setButtonFlag(this.buttonFlag);
            }
        }
    }
</script>