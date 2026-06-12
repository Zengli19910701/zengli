<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选个人档案" @click="selectPersonHandler"></el-button>
        <select-personnel @submitEvent="selectResultHandler" ref="selectPersonnel"></select-personnel>
    </div>

</template>

<script>
    import selectPersonnel from '@/platform/common/components/SelectPersonnel'

    export default {
        name: "SelectPersonForAllDemo",
        data() {
            return {
                importData: [],
                // 1单选,2多选
                type: 2
            }
        },
        components: {
            selectPersonnel
        },
        created() {
        },
        methods: {
            selectPersonHandler() {
                this.$refs.selectPersonnel.init(this.type)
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
