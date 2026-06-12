<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选个人档案" @click="selectPersonHandler"></el-button>
        <!--选个人档案-->
        <!--        <select-Job ref="selectJob" :title="'选择职务'" :importData="importData"-->
        <!--                    :height="600" @submit="selectResultHandler"></select-Job>-->
        <select-person-for-all ref="selectPersonForAll" :title="'选择个人档案'" :height="600"
                               :isSingle="false" :importData="importData" :isDataFromApi="false" :sourceData="sourceData"
                               @submit="selectResultHandler">
        </select-person-for-all>
    </div>

</template>

<script>
    import selectPersonForAll from '@/platform/common/components/select/SelectPersonForAll'

    export default {
        name: "SelectPersonForAllDemo",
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
            selectPersonForAll
        },
        created() {
        },
        methods: {
            selectPersonHandler() {
                this.$refs.selectPersonForAll.init()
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
