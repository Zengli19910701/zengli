<template>
    <div>
        <el-button slot="append" icon="el-icon-search"
                   title="选Url" @click="selectUrlHandler"></el-button>
        <!-- 弹窗，选择URL -->
        <select-url ref="selectUrl"></select-url>
    </div>

</template>

<script>
    import selectUrl from '@/platform/common/components/SelectUrl'

    export default {
        name: "SelectUrlDemo",
        data() {
            return {
                api: {},
                appId: 'bpmApi.js'
            }
        },
        components: {
            selectUrl
        },
        created() {
        },
        methods: {
            selectUrlHandler() {
                this.$refs.selectUrl.showDialog(this, {
                    appId: this.appId,
                    onSelected: function (owner, api) {
                        owner.api = api
                    }
                })
            },

        }
    }
</script>

<style scoped>

</style>
