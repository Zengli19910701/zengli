<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选岗位" @click="selectPostHandler"></el-button>
        <!--选择岗位-->
        <select-Post ref="selectPost" :title="'选择岗位'" :importData="importData"
                     :height="600" @submit="selectResultHandler"></select-Post>
    </div>

</template>

<script>
    import selectPost from '@/platform/common/components/select/SelectPost'

    export default {
        name: "SelectPostDemo",
        data() {
            return {
                importData: []
            }
        },
        components: {
            selectPost
        },
        created() {
        },
        methods: {
            selectPostHandler() {
                this.$refs.selectPost.init()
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
