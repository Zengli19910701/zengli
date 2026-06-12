<template>
    <transition enter-active-class="animated fadeInRight animate__faster"
                leave-active-class="animate__faster animated fadeOutRight"
                :duration="150">
        <div v-if="show" class="flow-right-pop" :style="{width:440+'px'}">
            <div class="flow-right-pop__header">
                <span @click="closeHandle" class="close">
                    <i class="fa fa-angle-double-right"></i>
                </span>
                <h2 class="title">{{title?title:name}}</h2>
            </div>
            <div class="flow-right-pop__main">
                <slot v-if="show">暂无内容</slot>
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
            title:{
                type:String,
                default:''
            }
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
                // 流程属性 / 人工节点
                name:''
            }
        },
        created(){
        },
        methods:{
            defultInputVal(val){
                this.name=val
            },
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

