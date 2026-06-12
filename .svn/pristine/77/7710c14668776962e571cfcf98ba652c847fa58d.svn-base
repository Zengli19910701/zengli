<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选职务" @click="selectJobHandler"></el-button>
        <!--选择岗位-->
        <select-Job ref="selectJob" :title="'选择职务'" :importData="importData"
                    :height="600" @submit="selectResultHandler"></select-Job>
    </div>

</template>

<script>
    import selectJob from '@/platform/common/components/select/SelectJob'

    export default {
        name: "SelectJobDemo",
        data() {
            return {
                importData: []
            }
        },
        components: {
            selectJob
        },
        created() {
        },
        methods: {
            selectJobHandler() {
                this.$refs.selectJob.init()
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
