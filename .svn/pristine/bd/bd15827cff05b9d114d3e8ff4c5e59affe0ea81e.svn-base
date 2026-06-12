<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选角色" @click="selectRoleHandler"></el-button>
        <!--选择角色-->
        <select-Role ref="selectRole" :title="'选择角色'" :appId="currentAppId" :enableMultiSelect="true"
                     :height="600" @submit="selectResultHandler"></select-Role>
    </div>

</template>

<script>
    import selectRole from '@/platform/common/components/select/SelectRole'

    export default {
        name: "SelectRoleDemo",
        data() {
            return {
                currentAppId: 'bpmApi.js',
                importData: [
                ]
            }
        },
        components: {
            selectRole
        },
        created() {
        },
        methods: {
            selectRoleHandler() {
                this.$refs.selectRole.init(this.importData)
            },
            selectResultHandler(data) {
                this.importData = data;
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
