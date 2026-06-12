<template>
    <article style="padding: 16px">
        <el-card>
            <el-button style="border: 0; background-color: whitesmoke;" @click.middle="aaa()">1111</el-button>
        </el-card>
    </article>
</template>

<script>
    import splitPane from 'vue-splitpane'

    export default {
        name: "model10",
        data() {
            return{

            }
        },
        components: {
            splitPane
        },
        methods:{
            aaa() {
                alert("111")
            }
        }
    }
</script>

<style scoped>

</style>