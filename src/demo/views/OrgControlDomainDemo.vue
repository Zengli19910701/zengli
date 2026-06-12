<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选组织" @click="selectOrgHandler"></el-button>
        <org-control-domain-manage ref="orgControlDomainManage" @listenToChildEvent="selectResultHandler"
        ></org-control-domain-manage>
    </div>

</template>

<script>
    import orgControlDomainManage from '@/platform/common/components/OrgControlDomainManage'

    export default {
        name: "OrgControlDomainDemo",
        data() {
            return {
                orgData: [],
                groupId: '954a8243977d497a88e4870ff1931382',
                userId: '4f8566cd702340579a8395b79827e75c',
                authId: ''
            }
        },
        components: {
            orgControlDomainManage
        },
        created() {
        },
        methods: {
            selectOrgHandler() {
                this.$refs.orgControlDomainManage.showDialog(this.userId, this.orgData, this.authId, this.groupId)
            },
            selectResultHandler(data) {
                this.orgData = data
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
