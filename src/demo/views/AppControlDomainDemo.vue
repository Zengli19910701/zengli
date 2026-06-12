<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选应用" @click="selectAppHandler"></el-button>
        <app-control-domain-manage-for-admin ref="appControlDomainManageForAdmin"
                                             @listenToChildEvent="selectResultHandler"
                                             ></app-control-domain-manage-for-admin>

    </div>

</template>

<script>
    import appControlDomainManageForAdmin from '@/platform/common/components/AppControlDomainManageForAdmin'

    export default {
        name: "AppControlDomainDemo",
        data() {
            return {
                appData:[],
                groupId:'4b50efeb6da745adb4f7a3c9f8474108'
            }
        },
        components: {
            appControlDomainManageForAdmin
        },
        created() {
        },
        methods: {
            selectAppHandler() {
                let appIds = []
                for (let i = 0; i < this.appData.length; i++) {
                    if (appIds.indexOf(this.appData[i].id) < 0) {
                        appIds.push(this.appData[i].id)
                    }
                }
                this.$refs.appControlDomainManageForAdmin.showDialog(appIds, this.groupId)
            },
            selectResultHandler(data) {
                this.appData = data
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
