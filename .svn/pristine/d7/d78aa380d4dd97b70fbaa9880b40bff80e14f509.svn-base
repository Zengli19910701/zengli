<template>
  <div class="warpper">
    <section>
      <div class="time-box">
        <el-radio-group v-model="data.timeState" @change="changeTime">
          <el-radio-button
            v-for="(time, t_index) in data.timeList"
            :key="t_index"
            :label="time.code"
            size="default"
            border
            >{{ time.name }}</el-radio-button
          >
        </el-radio-group>
      </div>
    </section>
    <div  id="gantt_here1" style='width:100%; height:750px;' class="gantt-container" />
  </div>
</template>

<script>
// 引入模块
import  {gantt} from 'dhtmlx-gantt'
import 'dhtmlx-gantt/codebase/dhtmlxgantt.css'
    // import '../../../../public/codebase/dhtmlxgantt.js'
    // import '../../../../public/codebase/dhtmlxgantt.css'
    // import '../../../../public/codebase/commom/controls_styles.css'
    // import '../../../../public/codebase/commom/resource_filter.js'
import { reactive, toRefs, onBeforeMount, onMounted, watchEffect, defineExpose } from 'vue'
export default {
  name: 'Gantt',
  data() {
    return {
      type:'GA',
      typeUrl:'testGetGAJsonResult',
      JsonResult:[],
      LinksResult:[],
      resurceData:[],
      data:reactive({
  timeList: [
  {
        name: "分",
        code: "minute",
    },
    {
        name: "时",
        code: "hour",
    },
    {
        name: "日",
        code: "day",
    },
    {
        name: "周",
        code: "week",
    },
    {
      name: '月',
      code: 'month'
    },
    {
      name: '季',
      code: 'quarter'
    },
    {
      name: '年',
      code: 'year'
    },
    {
      name: '年+',
      code: 'decades'
    }
  ],
  timeState: 'month'
}),
      // 甘特图配置
      tasks: {
        data: [
          {
            id: 11,
            text: 'Project #1',
            type: gantt.config.types.project,
            progress: 0.6,
            open: true,
          },

          {
            id: 12,
            text: 'Task #1',
            start_date: '03-04-2022',
            duration: '5',
            parent: '11',
            progress: 1,
            open: true,
          },
          {
            id: 13,
            text: 'Task #2',
            start_date: '03-04-2022',
            type: gantt.config.types.project,
            parent: '11',
            progress: 0.5,
            open: true,
          },
          {
            id: 14,
            text: 'Task #3',
            start_date: '02-04-2022',
            duration: '6',
            parent: '11',
            progress: 0.8,
            open: true,
          },
          {
            id: 15,
            text: 'Task #4',
            type: gantt.config.types.project,
            parent: '11',
            progress: 0.2,
            open: true,
          },
          {
            id: 16,
            text: 'Final milestone',
            start_date: '15-04-2022',
            type: gantt.config.types.milestone,
            parent: '11',
            progress: 0,
            open: true,
          },

          {
            id: 17,
            text: 'Task #2.1',
            start_date: '03-04-2022',
            duration: '2',
            parent: '13',
            progress: 1,
            open: true,
          },
          {
            id: 18,
            text: 'Task #2.2',
            start_date: '06-04-2022',
            duration: '3',
            parent: '13',
            progress: 0.8,
            open: true,
          },
          {
            id: 19,
            text: 'Task #2.3',
            start_date: '10-04-2022',
            duration: '4',
            parent: '13',
            progress: 0.2,
            open: true,
          },
          {
            id: 20,
            text: 'Task #2.4',
            start_date: '10-04-2022',
            duration: '4',
            parent: '13',
            progress: 0,
            open: true,
          },
          {
            id: 21,
            text: 'Task #4.1',
            start_date: '03-04-2022',
            duration: '4',
            parent: '15',
            progress: 0.5,
            open: true,
          },
          {
            id: 22,
            text: 'Task #4.2',
            start_date: '03-04-2022',
            duration: '4',
            parent: '15',
            progress: 0.1,
            open: true,
          },
          {
            id: 23,
            text: 'Mediate milestone',
            start_date: '14-04-2022',
            type: gantt.config.types.milestone,
            parent: '15',
            progress: 0,
            open: true,
          },
        ],
        links: [
          { id: '10', source: '11', target: '12', type: '1' },
          { id: '11', source: '11', target: '13', type: '1' },
          { id: '12', source: '11', target: '14', type: '1' },
          { id: '13', source: '11', target: '15', type: '1' },
          { id: '14', source: '23', target: '16', type: '0' },
          { id: '15', source: '13', target: '17', type: '1' },
          { id: '16', source: '17', target: '18', type: '0' },
          { id: '17', source: '18', target: '19', type: '0' },
          { id: '18', source: '19', target: '20', type: '0' },
          { id: '19', source: '15', target: '21', type: '2' },
          { id: '20', source: '15', target: '22', type: '2' },
          { id: '21', source: '15', target: '23', type: '0' },
        ],
      },
    } 
  },
  mounted() {
    this.type = this.$route.query.type;
    if(this.$route.query.type=='order'){
      this.typeUrl='testGetJsonResult'
    }else if(this.$route.query.type=='GA'){
      this.typeUrl='testGetGAJsonResult'
    }
    this.init()
  },
  methods: {
    // 初始化
    init() {
const resources=[
        {
          key: "设备1",
          label: "设备1",
        },
        {
          key: "设备2",
          label: "设备2",
        },
        {
          key: "设备3",
          label: "设备3",
        },
      ]
      const zoomConfig = {
		levels: [
  			// minute
      {
				name:"minute",
				scale_height: 75,
				scales:[
        {unit: "hour", step: 1, format: "%g %a"},
        {unit: "day", step: 1, format: "%j %F, %l"},
        {unit: "minute", step: 10, format: "%i"}
				]
			},
			// hours
			{
				name:"hour",
				scale_height:50,
				scales:[
					{unit:"day", step: 1, format:"%d %M"},
					{unit:"hour", step: 1, format:"%H:%i"},
				]
			},
			// days
			{
				name:"day",
				scale_height: 27,
				scales:[
					{unit: "day", step: 1, format: "%j %D",
                  css: function (date) {
            if (date.getDay() == 0 || date.getDay() == 6) {
              return 'day-item weekend weekend-border-bottom'
            } else {
              return 'day-item'
            }
          }}
				]
			},
			// weeks
			{
				name:"week",
				scale_height: 50,
				scales:[
					{unit: "week", step: 1, format: function (date) {
						var dateToStr = gantt.date.date_to_str('%m-%d');
						var endDate =gantt.date.add(date, -6, 'day');
						var weekNum = gantt.date.date_to_str("%W")(date);
						return "第" + weekNum + "周  " + dateToStr(endDate) + " 至 " + dateToStr(date);
					}},
					{unit: "day", step: 1, format: "%j %D",          css: function (date) {
            if (date.getDay() == 0 || date.getDay() == 6) {
              return 'day-item weekend weekend-border-bottom'
            } else {
              return 'day-item'
            }
          }}
				]
			},
			// months
			{
				name:"month",
				scale_height: 50,
				scales:[
					{unit: "month", step: 1, format: "%Y, %F"},
					{unit: "week", step: 1, format: function (date) {
						var dateToStr = gantt.date.date_to_str("%M  %d");
						var endDate = gantt.date.add(gantt.date.add(date, 1, "week"), -1, "day");
						return dateToStr(date) + " - " + dateToStr(endDate);
					}}
				]
			},
			// quarters
			{
				name:"quarter",
				height: 50,
				scales:[
					{
						unit: "quarter", step: 3, format: function (date) {
							var dateToStr = gantt.date.date_to_str("%y %M");
							var endDate = gantt.date.add(gantt.date.add(date, 3, "month"), -1, "day");
							return dateToStr(date) + " - " + dateToStr(endDate);
						}
					},
					{unit: "month", step: 1, format: "%M"},
				]
			},
			// years
			{
				name:"year",
				scale_height: 50,
				scales:[
					{unit: "year", step: 5, format: function (date) {
						var dateToStr = gantt.date.date_to_str("%Y");
						var endDate = gantt.date.add(gantt.date.add(date, 5, "year"), -1, "day");
						return dateToStr(date) + " - " + dateToStr(endDate);
					}}
				]
			},
			// decades
			{
				name:"decades",
				scale_height: 50,
				scales:[
					{unit: "year", step: 30, format: function (date) {
						var dateToStr = gantt.date.date_to_str("%Y");
						var endDate = gantt.date.add(gantt.date.add(date, 30, "year"), -1, "day");
						return dateToStr(date) + " - " + dateToStr(endDate);
					}},
					{unit: "year", step: 10, format: function (date) {
						var dateToStr = gantt.date.date_to_str("%Y");
						var endDate = gantt.date.add(gantt.date.add(date, 10, "year"), -1, "day");
						return dateToStr(date) + " - " + dateToStr(endDate);
					}},
				]
			},
		],
		element: function(){
			return gantt.$root.querySelector(".gantt_task");
		}
	};   
  gantt.config.add_column = false //添加符号
  gantt.config.xml_date = "%Y-%m-%d %H:%i";
  //时间轴图表中，如果不设置，只有行边框，区分上下的任务，设置之后带有列的边框，整个时间轴变成格子状。
  gantt.config.autofit = true
  // gantt.config.min_grid_column_width = 1; 
  gantt.config.scale_height = 75;
  //周末样式突出
  // gantt.config.work_time = true
  gantt.templates.timeline_cell_class = function (task, date) {
    if (!gantt.isWorkTime(date)) return 'week_end'
    return ''
  }
  gantt.config.duration_unit = "minute";
	gantt.config.duration_step = 60;
  //文本
  gantt.plugins({
    tooltip: true,
    marker: true,
  });
  // gantt.addMarker({
  //       start_date: new Date(),
  //       css: "gantt_today_marker",
  //       text: "今日",
  //     });
  gantt.templates.tooltip_date_format = function (date) {
	return gantt.date.date_to_str("%Y-%m-%d %H:%i")(date);;
};
  gantt.templates.tooltip_text = function (start, end, task) {
      return (
        "<b>" +
        task.text +
        "</b><br/>" +
        "开始时间：" +
        gantt.templates.tooltip_date_format(start) +
        "<br/>" +
        "结束时间：" +
        gantt.templates.tooltip_date_format(end) +
        "<br/>" 
        );
};
  //任务条显示信息/自定义
gantt.templates.task_text = function (syart, end, task) {
        console.log(task, 'taskkkk')
        // var calendar = gantt.getTaskCalendar(task);
        // if (task.reason == 3 || task.reason == 1 || task.reason == 2 || task.reason == 4) {
        //   let obj = that.priorityOptions.find((item) => item.key == task.reason)
        //   if (obj !== undefined) {
        //     return obj.label
        //   }
        // } else {
        //   if (task.progorderName !== undefined) {
        //     return task.progorderName
        //   }
        //   return ''
        // }
        return task.text
      }
    //任务悬浮框位置
    gantt.config.tooltip_offset_x = 10;
    gantt.config.tooltip_offset_y = 30;
    //宽度自适应
    gantt.config.autofit = true;
    gantt.config.xml_date = "%Y-%m-%d %H:%i";
    gantt.config.columns = [
      { name: "text", label: "任务", tree: true, align: "left",width: "300", resize: true},
      { name: "start_date", label: "开始时间", align: "center", width: "80", resize: true },
      // { name: "end_date", label: "结束时间", align: "center", width: "120", resize: true },
      { name: "resource", label: "设备", align: "center", width: "100", resize: true,hide: true },
      { name: "duration", label: "时长", align: "center", width: "30", resize: true ,},
    ];
    gantt.templates.resource_cell_class = function (start_date, end_date, resource, tasks) {
      var css = "";
      for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].resource == resource) {
          css += "gantt_resource_marker";
        }
      }
      return css;
    };
  // gantt.config.row_height = 60
  // gantt.config.bar_height = 34
  gantt.config.fit_tasks = true //自动延长时间刻度，以适应所有显示的任务
  // gantt.config.auto_types = true //将包含子任务的任务转换为项目，将没有子任务的项目转换回任务
  // gantt.config.xml_date = '%Y-%m-%d' //甘特图时间数据格式
  gantt.config.readonly = true //是否只读
  gantt.i18n.setLocale('cn') //设置语言
  gantt.ext.zoom.init(zoomConfig) //配置初始化扩展
  gantt.ext.zoom.setLevel("day");
  // gantt.config.date_format="%Y-%m-%d %H:%i"
  // gantt.config.grid_resizer = true;
  gantt.init('gantt_here1') //初始化
  gantt.clearAll();
  var dateToStr = gantt.date.date_to_str(gantt.config.task_date);
	var today = new Date(2023, 9, 5);
	gantt.addMarker({
		start_date: new Date(),
		css: "today",
		text: "Today",
		title: "Today: " + dateToStr(today)
	});

	// var start = new Date(2023, 8, 8);
	// gantt.addMarker({
	// 	start_date: start,
	// 	css: "status_line",
	// 	text: "Start project",
	// 	title: "Start project: " + dateToStr(start)
	// });
  this.appHttp({
                    // url: this.appHttp.adornAppUrl("/apsManuOrder/testGetJsonResult"),
                    url: this.appHttp.adornAppUrl("/apsManuOrder/"+this.typeUrl),
                          method: "get",
                          params: this.appHttp.adornParams({
                            current: 1,
                            size: 1,
                            search: "",
                          }),
                    // url: this.appHttp.adornAppUrl('apsResource/InsertShipJson'),
                    // method: 'post',
                    // data: this.appHttp.adornParams({
                    //     // 'current': this.current,
                    //     objData:this.objData
                    // })
                }).then(({data}) => {
                    // this.resurceData = data
                    this.JsonResult=JSON.parse(data.instance);
                    this.LinksResult=JSON.parse(data.links);
                    // this.JsonResult=[{"duration":1,"resource":"资源1","progress":1,"id":97084,"text":"Bomorder:001001012002工序号:1","type":"gantt.config.types.task","open":true,"start_date":"2023-09-08 08:00"}]
                    // this.JsonResult= [{id: 11, text: "Project #1", start_date: "", duration: 0, progress: 0.6,resource: "设备1", open: true,type: gantt.config.types.project}];
                    this.$message.warning("读取数据完成！")
                    gantt.parse({data:this.JsonResult,links:this.LinksResult})
                    // gantt.parse({data:this.resurceData,links:[]})
                    // gantt.$resourcesStore.parse(this.resurceData)
                })
// const changeTime = () => {
//   gantt.ext.zoom.setLevel(data.timeState)
// }
function applyConfig(config, dates) {

gantt.config.scales = config.scales;

// restore the previous scroll position
if (config.scroll_position) {
  setTimeout(function(){
    gantt.scrollTo(config.scroll_position.x, config.scroll_position.y)
  },4)
}
}
onBeforeMount(() => {})
onMounted(() => {
  initGantt()
})
watchEffect(() => {})
defineExpose({
  ...toRefs(data)
})  
    },
changeTime(){
  gantt.ext.zoom.setLevel(this.data.timeState)
    }
   
  }
}
</script>
<style>
  body{
	        margin:0px;
	        padding:0px;
	        height:100%;
	        overflow:auto;
	    }
  .weekend {
      background: #ff9e2f;
      color: #fff;
    }
    .time-box {
    text-align: center;
    margin-bottom: 20px;
  }
</style>