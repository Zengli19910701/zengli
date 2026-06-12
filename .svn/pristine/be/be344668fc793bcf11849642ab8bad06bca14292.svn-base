<template>
    <div class="block" style="width: 100%;height: 100%">
        <iframe
                :width="searchTableWidth"
                :height="searchTableHeight"
                :src="reportUrl"
                style="width: 100%;height: 100%"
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
                this.reportUrl = 'http://192.168.16.176:2716/Business/StationTerminal/Kanban/KanbanInspectionList.aspx'
            }
        },
        created() {
            //C:\Users\hp\Desktop\jarimes\demo-vue\public\wuliu\index.html
            this.reportUrl = 'http://192.168.16.176:2716/Business/StationTerminal/Kanban/KanbanInspectionList.aspx'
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