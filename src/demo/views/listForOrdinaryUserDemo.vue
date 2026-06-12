<template>
    <div>
        <div v-for="item in importData">
            <span>{{item.id+'_'+item.name}}</span>
            <br>
        </div>
        <el-button @click="click">查询</el-button>
        <select-department-for-ordinary-user ref="selectDepartmentForOrdinaryUser"
                                             :title="'选择部门'" :height="500" :importData="importData"
                                             @submit="getResult"></select-department-for-ordinary-user>
    </div>

</template>

<script>
    import selectDepartmentForOrdinaryUser from '@/platform/common/components/select/SelectDepartmentForOrdinaryUser'

    export default {
        name: "listForOrdinaryUser",
        data() {
            return {
                importData: []
            }
        },
        components: {
            selectDepartmentForOrdinaryUser
        },
        methods: {
            click() {
                this.$refs.selectDepartmentForOrdinaryUser.init()
            },
            getResult(data) {
                console.log(data)
                this.importData = data
            }

        }
    }
</script>

<style scoped>

</style>
