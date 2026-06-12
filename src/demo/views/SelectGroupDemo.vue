<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选集团" @click="selectGroupHandler"></el-button>
        <!--选择集团-->
        <select-Group ref="selectGroup" :title="'选择集团'" :importData="importData"
                      :height="600" @submit="selectResultHandler"></select-Group>
    </div>

</template>

<script>
    import selectGroup from '@/platform/common/components/select/SelectGroup'

    export default {
        name: "SelectGroupDemo",
        data() {
            return {
                importData: []
            }
        },
        components: {
            selectGroup
        },
        created() {
        },
        methods: {
            selectGroupHandler() {
                this.$refs.selectGroup.init()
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
