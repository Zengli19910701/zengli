<template>
    <article style="padding: 16px">
        <el-row>
            <el-col :span="12">
                <div id="myChart" :style="{width: '100%',height:screenHeight/2+'px'}">
                </div>
            </el-col>
            <el-col :span="12">
                <div id="myChart1" :style="{width: '100%', height:screenHeight/2+'px'}">
                </div>
            </el-col>
            <el-col :span="12">
                <div id="myChart2" :style="{width: '100%', height:screenHeight/2+'px'}">
                </div>
            </el-col>
            <el-col :span="12">
                <div id="myChart3" :style="{width: '100%', height:screenHeight/2+'px'}">
                </div>
            </el-col>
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
                var myChart1 = echarts.init(document.getElementById('myChart1'));
                var myChart2 = echarts.init(document.getElementById('myChart2'));
                var myChart3 = echarts.init(document.getElementById('myChart3'));

                // 指定图表的配置项和数据
                var option = {
                    title: {
                        text: '动态数据',
                        subtext: '纯属虚构'
                    },
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'cross',
                            label: {
                                backgroundColor: '#283b56'
                            }
                        }
                    },
                    legend: {
                        data:['最新成交价', '预购队列']
                    },
                    toolbox: {
                        show: true,
                        feature: {
                            dataView: {readOnly: false},
                            restore: {},
                            saveAsImage: {}
                        }
                    },
                    dataZoom: {
                        show: false,
                        start: 0,
                        end: 100
                    },
                    xAxis: [
                        {
                            type: 'category',
                            boundaryGap: true,
                            data: (function (){
                                var now = new Date();
                                var res = [];
                                var len = 10;
                                while (len--) {
                                    res.unshift(now.toLocaleTimeString().replace(/^\D*/,''));
                                    now = new Date(now - 2000);
                                }
                                return res;
                            })()
                        },
                        {
                            type: 'category',
                            boundaryGap: true,
                            data: (function (){
                                var res = [];
                                var len = 10;
                                while (len--) {
                                    res.push(10 - len - 1);
                                }
                                return res;
                            })()
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            scale: true,
                            name: '价格',
                            max: 30,
                            min: 0,
                            boundaryGap: [0.2, 0.2]
                        },
                        {
                            type: 'value',
                            scale: true,
                            name: '预购量',
                            max: 1200,
                            min: 0,
                            boundaryGap: [0.2, 0.2]
                        }
                    ],
                    series: [
                        {
                            name: '预购队列',
                            type: 'bar',
                            xAxisIndex: 1,
                            yAxisIndex: 1,
                            data: (function (){
                                var res = [];
                                var len = 10;
                                while (len--) {
                                    res.push(Math.round(Math.random() * 1000));
                                }
                                return res;
                            })()
                        },
                        {
                            name: '最新成交价',
                            type: 'line',
                            data: (function (){
                                var res = [];
                                var len = 0;
                                while (len < 10) {
                                    res.push((Math.random()*10 + 5).toFixed(1) - 0);
                                    len++;
                                }
                                return res;
                            })()
                        }
                    ]
                };

                app.count = 11;
                setInterval(function (){
                    var axisData = (new Date()).toLocaleTimeString().replace(/^\D*/, '');

                    var data0 = option.series[0].data;
                    var data1 = option.series[1].data;
                    data0.shift();
                    data0.push(Math.round(Math.random() * 1000));
                    data1.shift();
                    data1.push((Math.random() * 10 + 5).toFixed(1) - 0);

                    option.xAxis[0].data.shift();
                    option.xAxis[0].data.push(axisData);
                    option.xAxis[1].data.shift();
                    option.xAxis[1].data.push(app.count++);

                    myChart.setOption(option);
                }, 2100);

                var option1 = {
                    title: {
                        text: '设备状态'
                    },
                    tooltip: {
                        trigger: 'item',
                        formatter: '{a} <br/>{b}: {c} ({d}%)'
                    },
                    legend: {
                        orient: 'vertical',
                        top:100,
                        left: 10,
                        data: ['报废', '维修中', '备用', '外调', '在用']
                    },
                    series: [
                        {
                            name: '设备状态',
                            type: 'pie',
                            radius: ['50%', '70%'],
                            avoidLabelOverlap: false,
                            label: {
                                show: false,
                                position: 'center'
                            },
                            emphasis: {
                                label: {
                                    show: true,
                                    fontSize: '30',
                                    fontWeight: 'bold'
                                }
                            },
                            labelLine: {
                                show: false
                            },
                            data: [
                                {value: 3, name: '报废'},
                                {value: 4, name: '维修中'},
                                {value: 4, name: '备用'},
                                {value: 1, name: '外调'},
                                {value: 117, name: '在用'}
                            ]
                        }
                    ]
                };

                var option2 = {
                    title: {
                        text: '巡检分析（超期）'
                    },
                    color: ['#3398DB'],
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {            // 坐标轴指示器，坐标轴触发有效
                            type: 'shadow'        // 默认为直线，可选为：'line' | 'shadow'
                        }
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: ['1', '2', '3', '4', '5', '6', '7','8','9','10','11','12'],
                            axisTick: {
                                alignWithLabel: true
                            }
                        }
                    ],
                    yAxis: [
                        {
                            type: 'value'
                        }
                    ],
                    series: [
                        {
                            name: '超期次数',
                            type: 'bar',
                            barWidth: '60%',
                            data: [1, 4, 6, 2, 4, 3, 1,2,2,1,1,0]
                        }
                    ]
                };


                var option3 = {
                    title: {
                        text: '保养分析(待保养设备）'
                    },
                    xAxis: {
                        type: 'category',
                        boundaryGap: false,
                        data: ['1', '2', '3', '4', '5', '6', '7','8','9','10','11','12']
                    },
                    yAxis: {
                        type: 'value'
                    },
                    series: [{
                        data: [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0   ],
                        type: 'line',
                        areaStyle: {}
                    }]
                };




                // 使用刚指定的配置项和数据显示图表。
                myChart.setOption(option);
                myChart1.setOption(option1);
                myChart2.setOption(option2);
                myChart3.setOption(option3);


            },

        }
    }
</script>