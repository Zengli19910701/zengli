<template>
    <transition enter-active-class="animated fadeInRight animate__faster"
                leave-active-class="animated fadeOutRight animate__faster">
        <div class="station-main-pop-tabs" v-if="show">
            <el-button circle class="back-btn" size="large" icon="el-icon-back" @click="closeHandle"></el-button>
            <slot></slot>
            <div class="main-pop-tabs__right-btn" v-if="topBtn">
                <slot name="topBtn">
                </slot>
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
            topBtn:{
                type: Boolean,
                default: false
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
