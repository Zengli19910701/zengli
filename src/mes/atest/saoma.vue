<template>
    <el-input ref="mark" focus v-model="inputValue" @input="inputChange"></el-input>
</template>

<script>
    export default {
        name: "saoma",
        data() {
            return {
                inputValue: ''
            };
        },
        watch: {
            msg: {
                handler(oldValue, newValue) {
                    //由于此时扫描出的值是一个字符一个字符累加的，所有用一个数组装起来。
                    var arry = []
                    arry.push(this.msg)
                    for (var i = 0; i < arry.length; i++) {
                        //...做判断，调接口什么的，随业务逻辑写了
                    }
                }
            },
            immediate: true
        },
        created() {
            this.focus();

        },
        methods: {
            focus() {

            },
            inputChange() {
                alert(this.inputValue)
            }
        }
    }
</script>

<style scoped>

</style>