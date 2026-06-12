<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选用户" @click="selectUserHandler"></el-button>
        <!--选用户-->
        <select-user-for-secret-level ref="selectUserForSecretLevel" :isSingle="true" :height="600" :title="'选择用户'"
                                      :importData="importData"></select-user-for-secret-level>
    </div>

</template>

<script>
    import selectUserForSecretLevel from "@/platform/common/components/select/SelectUserForSecretLevel";

    export default {
        name: "SelectUserForAllDemo",
        data() {
            return {
                importData: [],
                sourceData: [
                    {
                        id: '123', name: '123'
                    },
                    {
                        id: '324', name: '435'
                    }
                ]
            }
        },
        components: {
            selectUserForSecretLevel
        },
        created() {
        },
        methods: {
            selectUserHandler() {
                this.$refs.selectUserForSecretLevel.init()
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
