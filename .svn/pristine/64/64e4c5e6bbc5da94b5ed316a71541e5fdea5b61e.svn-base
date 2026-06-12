<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选集团" @click="selectGroupHandler"></el-button>
        <org-group-control-domain-manage ref="orgGroupControlDomainManage"
                                         @refreshDataList="selectResultHandler"></org-group-control-domain-manage>
    </div>

</template>

<script>
    import orgGroupControlDomainManage from '@/platform/common/components/OrgGroupControlDomainManage'

    export default {
        name: "GroupControlDomainDemo",
        data() {
            return {
                groups: [],
                roleType: 11,
                userId: '31694023fdae4222b272a7acd1c1559d'
            }
        },
        components: {
            orgGroupControlDomainManage
        },
        created() {
        },
        methods: {
            selectGroupHandler() {
                this.$refs.orgGroupControlDomainManage.showDialog(this.roleType, this.userId, this.groups)
            },
            selectResultHandler() {

                alert('执行成功');
            }
        }
    }
</script>

<style scoped>

</style>
