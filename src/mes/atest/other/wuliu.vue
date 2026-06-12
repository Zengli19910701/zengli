<template>
    <div class="block">
        <iframe
                :width="searchTableWidth"
                :height="searchTableHeight"
                :src="reportUrl"
                style="border:none"
        />
    </div>
</template>

<script>
    export default {
        data() {
            return {
                reportUrl: '',
                searchTableHeight: 0,
                searchTableWidth: 0
            }
        },
        watch: {
            '$route': function() {
                // 监听路由变化
                this.reportUrl = '/wuliu/index.html'
            }
        },
        created() {
            //C:\Users\hp\Desktop\jarimes\demo-vue\public\wuliu\index.html
            this.reportUrl = '/wuliu/index.html'
        },
        mounted() {
            window.onresize = () => {
                this.widthHeight() // 自适应高宽度
            }
            this.$nextTick(function() {
                this.widthHeight()
            })
        },
        methods: {
            widthHeight() {
                this.searchTableHeight = window.innerHeight + 'px'
                this.searchTableWidth = window.innerWidth + 'px'
            }
        }
    }
</script>
<style lang="scss" scoped>
</style>