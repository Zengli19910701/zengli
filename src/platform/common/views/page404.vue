<template>
    <div class="page404-01">
        <div class="footer">
            <div class="left-btn" @click="goBack">刷新试试</div>

        </div>
    </div>
</template>

<script>
    export default {
        computed:{
        },
        data(){
            return{
            }
        },
        mounted() {
        },
        created() {

        },
        methods:{
            goBack(){
                window.location.href = window.location.origin
            },


        }
    }
</script>

<style lang="scss" scoped>
    .page404-01{
        width:100%;
        height: 100%;
        background-image: url("~@/platform/assets/img/page404_bg_01.png");
        position: relative;
        .footer{
            position: absolute;
            width: 100%;
            height: 180px;
            display: flex;
            justify-content: center;
            align-items: center;
            bottom:0;
            .left-btn,.right-btn{
                cursor: pointer;
                width: 240px;
                height: 48px;
                line-height: 48px;
                text-align: center;
                border-radius: 24px;
                color: #FFF;
                border: 1px solid #FFF;
            }
            .left-btn{
                margin-right: 60px;
            }
        }
    }
</style>
