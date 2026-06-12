<template>
    <el-button @click="addHandler">新工作流</el-button>
</template>

<script>
    import {getUUID} from "../../../platform/utils";

    export default {
        name: "gongzuoliu3",
        data() {
            return {

            };
        },

        components:{

        },

        methods: {
            addHandler() {
                this.$router.openTaskWindow({flowCode: 'q2'})
            }

        }

    }
</script>

<style scoped>

</style>