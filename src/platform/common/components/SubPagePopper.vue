<template>
    <transition enter-active-class="animate__faster animated fadeInRight"
                leave-active-class="animate__faster animated fadeOutRight">
        <div class="main-pop-page" v-if="show">
            <div class="main-pop-page__header">
                <el-button circle class="back-btn" size="small" icon="el-icon-back" @click="closeHandle"></el-button>
                <div class="header-content">
                    <slot name="header">暂无内容</slot>
                </div>
            </div>
            <div class="main-pop-page__main" :style="{padding:'0',paddingBottom:footer?'50px':'0'}">
                <div class="main-pop-page__main__body">
                    <el-scrollbar class="default-scrollbar"
                                  wrap-class="default-scrollbar__wrap"
                                  view-class="p20-scrollbar__view">
                        <slot name="body">暂无内容</slot>
                    </el-scrollbar>
                </div>
                <div v-if="footer" class="main-pop-page__footer">
                    <slot name="footer">暂无内容</slot>
                </div>
            </div>
        </div>
    </transition>
</template>

<script>
    export default {
        components:{

        },
        props:{
            visible: {
                type: Boolean,
                default: false
            },
            footer: {
                type: Boolean,
                default: true
            },
        },
        watch: {
            visible(val) {
                this.show=val;
            }
        },
        computed:{
        },
        data(){
            return {
                show:false,
            }
        },
        created(){
        },
        methods:{
            closeHandle(){
                this.$emit('closed');
                this.show=false;
                this.$emit('update:visible', false);
            }
        }
    }
</script>

<style lang="scss" scoped>


</style>
