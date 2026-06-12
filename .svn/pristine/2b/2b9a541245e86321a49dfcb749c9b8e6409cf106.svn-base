<template>
    <article style="padding: 16px">
        <el-row>
                <div id="myChart" :style="{width: '100%',height:screenHeight+'px'}">
                </div>
        </el-row>
    </article>
</template>
​
<script>
    import echarts from 'echarts'

    export default {
        data() {
            return {
                screenHeight:document.body.clientHeight-147,
            }
        },
        watch: {

        },
        mounted() {
            this.drawLine();
        },
        components: {
            echarts,
        },
        created() {
        },
        methods: {
            drawLine() {
                let that=this;
                console.log(that,"--that")
                // 基于准备好的dom，初始化echarts实例
                var myChart = echarts.init(document.getElementById('myChart'));






                // 使用刚指定的配置项和数据显示图表。
                myChart.setOption(option);


            },

        }
    }
</script>