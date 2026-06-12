<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选用户组" @click="selectUserGroupHandler"></el-button>
        <user-group-control-domain-manage ref="userGroupControlDomainManage" @listenToChildEvent="selectResultHandler"
                                          append-to-body></user-group-control-domain-manage>


    </div>

</template>

<script>
    import userGroupControlDomainManage from '@/platform/common/components/UserGroupControlDomainManage'

    export default {
        name: "AppControlDomainDemo",
        data() {
            return {
                userGroups: [],
                groupId: '4b50efeb6da745adb4f7a3c9f8474108',
                authId: '',
                userId: ''
            }
        },
        components: {
            userGroupControlDomainManage
        },
        created() {
        },
        methods: {
            selectUserGroupHandler() {
                this.$refs.userGroupControlDomainManage.showDialog(this.userId, this.userGroups, this.authId, this.groupId)
            },
            selectResultHandler(data) {
                this.userGroups = data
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
