<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选Api" @click="selectApiHandler"></el-button>
        <select-api ref="selectApi"></select-api>
    </div>

</template>

<script>
    import selectApi from '@/platform/common/components/SelectApi'

    export default {
        name: "SelectApiDemo",
        data() {
            return {
                apis: [],
                appId: ' bpmApi.js'
            }
        },
        components: {
            selectApi
        },
        created() {
        },
        methods: {
            selectApiHandler() {
                this.$refs.selectApi.showDialog(this, {
                    appId: this.appId,
                    onSelected: function (owner, apis) {
                        owner.apis = apis
                    }
                })
            },

        }
    }
</script>

<style scoped>

</style>
