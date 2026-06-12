<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选用户" @click="selectUserHandler"></el-button>
        <!--选用户-->
        <select-user-for-app @submit="selectResultHandler" ref="selectUserForApp" :isSingle="false"></select-user-for-app>
    </div>

</template>

<script>
    import selectUserForApp from '@/platform/common/components/SelectUserForApp'

    export default {
        name: "SelectUserDemo",
        data() {
            return {
                importData: [],
                groupId: '954a8243977d497a88e4870ff1931382',
                appId: 'az-first',
            }
        },
        components: {
            selectUserForApp
        },
        created() {
        },
        methods: {
            selectUserHandler() {
                this.$nextTick(() => {
                    this.$refs.selectUserForApp.init(this.groupId, this.appId)
                });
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
