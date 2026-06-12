<template>
    <article style="padding: 16px">
        <div class="z1" @click="click1">z-index:1</div>
        <div class="z2">z-index:2</div>
        <div class="z3">z-index:3</div>
        <el-button>按钮</el-button>
    </article>
</template>
<script>
    export default {
        data() {
            return {

            }
        },
        methods: {
            click1() {
                return z2
            }
        }
    }
</script>
<style scoped>
    .z1, .z2, .z3 {
        position: absolute;
        width: 200px;
        height: 100px;
        padding: 5px 10px;
        color: #fff;
        text-align: right;
    }

    .z1 {
        z-index: 1;
        background: #000;
    }

    .z2 {
        z-index: 2;
        top: 30px;
        left: 30px;
        background: #C00;
    }

    .z3 {
        z-index: 3;
        top: 60px;
        left: 60px;
        background: #999;
    }
</style>