<template>
    <div class="page-404" :style="{height:documentClientHeight+'px'}">
    </div>
</template>

<script>
    export default {
        name: "page404",
        computed:{
            documentClientHeight: {
                get () {
                    return this.$store.state.common.documentClientHeight
                },
            },
            documentClientWidth: {
                get () {
                    return this.$store.state.common.documentClientWidth
                },
            },
        },
        mounted() {
        },
        methods:{
            goHome(){
                this.$router.go(-1)
            }
        }
    }
</script>

<style lang="scss" scoped>
    .page-404{
        background-image: url("~@/platform/assets/img/404.jpg");
        background-position:center 10%;
        background-repeat: no-repeat;
        width: 100%;
        position: relative;
    }
</style>
<style lang="scss">
    .page-404{
        .el-button{
            position: absolute;
            left: 50%;
            margin-left: -120px;
            width: 240px;
            font-size: 18px;
            top:calc(10% + 500px);

        }
    }
</style>