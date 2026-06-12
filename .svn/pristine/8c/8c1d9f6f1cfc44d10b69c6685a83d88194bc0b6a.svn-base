<template>
    <el-card class="station-sub-page__card-box">
        <slot slot="header" name="header"></slot>
        <!--footer 为 true   padding-bottom:0-->
        <div class="station-sub-page__card-box__body" :style="{paddingBottom:footer?'53px':'0'}">
            <!--内容区域-->
            <slot name="body"></slot>
            <!--内容区域 END-->
        </div>
        <div v-if="footer" class="station-sub-page__card-box__pagination">
            <!--分页控件：footer 为 true 显示-->
            <slot name="footer"></slot>
            <!--分页控件 END-->
        </div>
    </el-card>
</template>

<script>
    export default {
        data() {
            return {
            }
        },
        props:{
            'footer':Boolean
        },
        components: {

        },
        created() {

        },
        mounted() {

        },
        activated() {
        },
        methods: {

        }
    }
</script>
<style lang="scss" scoped>

</style>
