<template>
    <div style="padding: 16px;">
        <el-button @click="getDataList">测试数字序列</el-button>
        <el-button @click="getDataList1">测试消息</el-button>
        <el-button @click="getDataList2">连接PLC</el-button>

    </div>


</template>

<script>
    export default {
        name: "model6",
        data() {
            return{

            }
        },
        created() {

        },
        methods:{
            getDataList() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/model6'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                    })
                }).then(({data}) => {
                        console.log(data)
                })
            },

            getDataList1() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/model6/test'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                    })
                }).then(({data}) => {
                    console.log(data)
                })
            },
            getDataList2() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/model6/plcTest'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                    })
                }).then(({data}) => {
                    console.log(data)
                })
            },

        }
    }
</script>

<style scoped>

</style>