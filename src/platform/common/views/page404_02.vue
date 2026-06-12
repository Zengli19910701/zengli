<template>
    <div class="page-404">
        <div class="page-404__body">
            <div style="position:absolute;color: #FFFFFF;left:364px;top:67%;font-size:35px;line-height:35px;">不如搜索一下你想要的，或者刷新网页试试吧。</div>
            <div style="position:relative;color: #FFFFFF;left:364px;top:85%;font-size:35px;line-height:35px;">HI！真不巧，网页走丢了。</div>
        </div>
        <div class="page-404__footer">
            <el-button type="primary" @click="goHome">刷新试试</el-button>
            <el-button type="primary" @click="goHome">返回登录</el-button>
        </div>
            
         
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
            document.getElementById('initLoading').style.display = 'none';
        },
        methods:{
            goHome(){
                this.$router.go(-1)
            }
        }
    }
</script>


<style lang="scss">
    .page-404{
        height: 100%;
        width: 100%;
        position: relative;
        overflow: hidden;
        &__body{
            height: 87%;
            width: 100%;
            background-image: url("/img/page404_bg.png");
            background-position:center;
            background-repeat: no-repeat;
            background-size: 100% 100%;
        }
         &__footer{
             height: 13%;
              width: 100%;
              background-color: #1787A8;
              display: flex;
              justify-content: center;
              align-items: center;

            .el-button{
                position:absolute;
                font-weight:bold;
                color: #0E586D;
                border: none;
                border-radius: 26px;
                width: 205px;
                height: 52px;
                background:rgba(255,255,255,1);
                font-size: 18px;
            }
         }
        
    }
</style>