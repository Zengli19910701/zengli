<template>
  <div class="hightChart-gantt">
    <div id="container"></div>
  </div>
</template>

<script>
import dayjs from 'dayjs'
//import Highcharts from 'highcharts';
import * as Highcharts from '@/platform/highcharts/highcharts-gantt.js'
//import xrange from 'highcharts/modules/xrange';
//import{ WEEKS } from './constants'
//import { onMounted, ref } from 'vue';
//xrange(Highcharts);

export default {
  name: 'hightCharts',

  methods:{
    
    init()
    {
      const dragStart = () => {
    }
    const drag = () => {
    }
    const drop = (e) => {
      
    }
    // 选中，可以弹窗，编辑一些业务数据
    const handleSelect = () => {
      console.log('选中')
    }

      Highcharts.ganttChart('container', {
    chart: {
        type: 'xrange'
    },
    title: {
        text: '生产任务甘特图'
    },
    xAxis: [{
      currentDateIndicator: true,
      tickPixelInterval: 70,
      labels: {
              align: 'center',
              formatter: function() {
				return `${dayjs(this.value).format('M月D')}`;
			}
            }
    },
    {
      labels: {
              align: 'center',
              formatter: function() {
                return `${dayjs(this.value).format('YYYY年M月')}`;
              }
            },
    }],
    yAxis: {
      type: 'category',
      title: {
            text: ''
        },
        categories: ['零件1', '零件2', '零件3'],
        reversed: true
    },
    tooltip: {
        formatter: function () {
              return `<div>
              开始时间: ${dayjs(this.point.x).format('YYYY-MM-DD HH:mm:ss')}<br/>
            结束时间: ${dayjs(this.point.x2).format('YYYY-MM-DD HH:mm:ss')}<br/>
              </div>`
            }
    },
    series: [{
        name: '项目1',
        // pointPadding: 0,
        // groupPadding: 0,
        borderColor: 'gray',
        pointWidth: 20,
        data: [{
            x: Date.UTC(2022, 2, 2),
            x2: Date.UTC(2022, 2, 21),
            y: 0,
            partialFill: 0.25
        }, {
            x: Date.UTC(2022, 2, 20),
            x2: Date.UTC(2022, 3, 5),
            y: 1,
            partialFill:0.35
        }, {
            x: Date.UTC(2022, 2, 1),
            x2: Date.UTC(2022, 2, 9),
            y: 2,
            partialFill:0.85
        }, {
            x: Date.UTC(2022, 2, 9),
            x2: Date.UTC(2022, 2, 19),
            y: 1
        }, {
            x: Date.UTC(2022, 2, 10),
            x2: Date.UTC(2022, 2, 23),
            y: 2
        }],
        dataLabels: {
            enabled: true
        }
      }],
      plotOptions: {
            series: {
              animation: false,     // Do not animate dependency connectors
              dragDrop: {
                draggableX: true,   // 横向拖拽
                draggableY: true,   // 纵向拖拽
                dragMinY: 0,        // 纵向拖拽下限
                dragMaxY: 2,        // 纵向拖拽上限
                dragPrecisionX: 3600000   // 横向拖拽精度，单位毫秒
              },
              dataLabels: {
                enabled: true,
                //format: '{point.x}-{point.x2}',
                format:'工序',
                style: {
                  cursor: 'default',
                  pointerEvents: 'none'
                }
              },
              allowPointSelect: true,
              point: {
                events: {
                  dragStart: dragStart,
                  drag: drag,
                  drop: drop,
                  select: handleSelect
                }
              }
            }
          },
        credits: {    // 去掉右下角版权信息
            enabled: false
          },
    });

  }
  },
 mounted()
 {
   this.init();
 }
}

</script>

<style  lang="less" scoped>
.hightChart-gantt {
  overflow-x: auto;
	-webkit-overflow-scrolling: touch;
  #container {
    max-width: 12000px;
    min-width: 800px;
    height: 400px;
    margin: 1em auto;
  }
}
</style>
