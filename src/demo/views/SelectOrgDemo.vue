<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选组织" @click="selectOrgHandler"></el-button>
        <!--选择业务单元-->
        <select-Organization ref="selectOrganization" :title="'选择业务单元'" :importData="importData"
                             :height="600" @submit="selectResultHandler"></select-Organization>
    </div>

</template>

<script>
    import selectOrganization from '@/platform/common/components/select/SelectOrganization'

    export default {
        name: "SelectOrgDemo",
        data() {
            return {
                importData: []
            }
        },
        components: {
            selectOrganization
        },
        created() {
        },
        methods: {
            selectOrgHandler() {
                this.$refs.selectOrganization.init()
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
