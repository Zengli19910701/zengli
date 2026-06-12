<template>

</template>

<script>
    export default {
        //前往任务页面
        name: "GoToTask",
        //
        inject:['closeCurrentTab'],
        created() {
            //判断参数
            this.$router.openTaskWindow(this.$route.query)
            this.closeCurrentTab()
        }
    }
</script>

<style scoped>

</style>
