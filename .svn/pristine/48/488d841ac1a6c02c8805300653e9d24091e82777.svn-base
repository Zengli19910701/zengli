<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选部门" @click="selectDepHandler"></el-button>
        <!--选择岗位-->
        <select-Department ref="selectDepartment" :title="'选择部门'" :importData="importData"
                           :height="600" @submit="selectResultHandler"></select-Department>
    </div>

</template>

<script>
    import selectDepartment from '@/platform/common/components/select/SelectDepartment'

    export default {
        name: "SelectDepDemo",
        data() {
            return {
                importData: []
            }
        },
        components: {
            selectDepartment
        },
        created() {
        },
        methods: {
            selectDepHandler() {
                this.$refs.selectDepartment.init()
            },
            selectResultHandler(data) {
                this.importData = data
                let str = '';
                data.forEach(item => {
                    str = str + item.name + ','
                })
                alert(str);
            }
        }
    }
</script>

<style scoped>

</style>
