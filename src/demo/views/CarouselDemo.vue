<template>
    <div class="carouselDemo">
        <el-card class="demoContent">
            <div slot="header" class="clearfix header">
                <span>AceCarousel视窗</span>
            </div>
            <ace-carousel font-size="25px" color="#fff" :autoplay="false" direction="horizontal" height="200px" item-font-size="50px" item-color="pink" item-background-color="dodgerblue" item-height="100px" item-padding="10px" background-color="gray" margin-top="30px" margin-left="20px" border="1px solid black">
                <ace-carousel-item v-for="item in 3" :key="item" color="orange" border="1px solid pink">
                    <div class="medium">{{ item }}</div>
                </ace-carousel-item>
            </ace-carousel>
        </el-card>
    </div>
</template>
<script>
    import AceCarousel from "../../platform/ace-ui/container/carousel/AceCarousel";
    import AceCarouselItem from "../../platform/ace-ui/container/carousel/AceCarouselItem";

    export default {
        name: 'testCarousel',
        components: {
            AceCarousel,
            AceCarouselItem
        }
    }
</script>

<style lang="scss">
    .carouselDemo {
        padding: 10px;

        .demoContent {
            .el-card__header {
                height: 40px;
                line-height: 40px;
                border-bottom: 1px solid #ddd;
            }

            .el-card__body {
                padding: 10px;
                height: 260px;
            }
        }

        .header {
            font-weight: bold;
            font-size: 17px;
        }
    }
</style>