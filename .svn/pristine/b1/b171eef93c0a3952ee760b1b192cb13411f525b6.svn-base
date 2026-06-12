<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选用户" @click="selectUserHandler"></el-button>

        <select-user-for-group ref="selectUserForGroup" :title="'选择用户'" :height="600"
                               :isSingle="false" :importData="importData"
                               @submit="selectResultHandler"></select-user-for-group>
    </div>

</template>

<script>
    import selectUserForGroup from '@/platform/common/components/select/SelectUserForGroup'

    export default {
        name: "SelectUserForGroupDemo",
        data() {
            return {
                importData: [],
                sourceData:[
                    // {
                    //     id:'123',name:'123'
                    // },
                    // {
                    //     id:'324',name:'435'
                    // }
                ]
            }
        },
        components: {
            selectUserForGroup
        },
        created() {
        },
        methods: {
            selectUserHandler() {
                this.$refs.selectUserForGroup.init()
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
