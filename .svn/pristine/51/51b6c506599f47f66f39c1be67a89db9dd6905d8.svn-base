<template>
    <div>
    <div><el-button @click="open">条码打印</el-button></div>
    <code-print ref="codePrint"></code-print>
    </div>
</template>

<script>
        import codePrint from '../components/CodePrintModel'

    export default {
        name: "taskDispatchManage",
        data() {
            return{
            };
        },
        components:{
            codePrint
        },
        methods:{
            open() {
                this.$refs.codePrint.open();
            }
        }
    }
</script>

<style scoped>

</style>