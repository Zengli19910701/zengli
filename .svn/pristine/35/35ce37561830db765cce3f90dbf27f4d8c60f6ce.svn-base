<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选用户" @click="selectUserHandler"></el-button>
        <!--选用户-->
        <select-user-for-all ref="selectUserForAll" :title="'选择用户'" :height="600"
                               :isSingle="false" :importData="importData" :isDataFromApi="false" :sourceData="sourceData"
                               @submit="selectResultHandler">
        </select-user-for-all>
    </div>

</template>

<script>
    import selectUserForAll from '@/platform/common/components/select/SelectUserForAll'

    export default {
        name: "SelectUserForAllDemo",
        data() {
            return {
                importData: [],
                sourceData:[
                    {
                        id:'123',name:'123'
                    },
                    {
                        id:'324',name:'435'
                    }
                ]
            }
        },
        components: {
            selectUserForAll
        },
        created() {
        },
        methods: {
            selectUserHandler() {
                this.$refs.selectUserForAll.init()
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
