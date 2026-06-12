<template>
    <article>
        <Sub-Page-Card-Box>
            <div slot="body">
                <h1>流程测试页面</h1>
                <p>flowCode:hxyTest</p>
                <p>发起权限:借书-发起权限</p>
                <p>测试账号:zgTest</p>
                <el-button @click="addProcessHandler" style="margin-top: 20px">
                    发起新的流程
                </el-button>
            </div>
        </Sub-Page-Card-Box>
    </article>
</template>

<script>
    import SubPageCardBox from '../../../platform/common/components/SubPageCardBox'

    export default {
        name: "BorrowBook",
        data() {
            return {

            }
        },
        components: {
            SubPageCardBox
        },
        created() {

        },
        methods: {
            addProcessHandler(){
                this.$router.openTaskWindow({flowCode:"hxyTest"})
            }
        }
    }
</script>

<style scoped>

</style>
