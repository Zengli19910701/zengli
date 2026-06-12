<template>
    <el-button @click="addJobHandler">工作流</el-button>
</template>

<script>
    export default {
        name: "gongzuoliu2",
        data() {
            return{

            }
        },
        components: {

        },
        methods:{
            addJobHandler(data) {
                data.label = "流程名称"
                data.code = 'qwerty'
                let newDate = new Date()
                let dateStr = newDate.getFullYear().toString() + newDate.getMonth().toString() +
                    newDate.getDate().toString() + '-' + newDate.getMilliseconds().toString()

                this.$router.createDynamicRoute({
                    //路由名称
                    name: data.label + '-' + dateStr,
                    //路由地址
                    path: dateStr,
                    //引用组件地址
                    url: 'platform/common/components/ProcessShell.vue',
                    //标签页 title
                    title: data.label + '-' + dateStr,
                }, {flowCode: data.code})

            },
        }

    }
</script>

<style scoped>

</style>