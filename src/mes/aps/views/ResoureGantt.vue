<template>
  <div >
        <div class="gantt_control">
            <el-row>
                <el-col :span="16">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button @click="changeTime('minute')" type="primary" >分刻度</el-button>
               </el-col>
               <el-col :span="0.5">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button @click="changeTime('hour')" type="primary" >时刻度</el-button>
               </el-col>
               <el-col :span="0.5">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button @click="changeTime('day')" type="primary" >日刻度</el-button>
               </el-col>
               <el-col :span="0.5">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button @click="changeTime('week')" type="primary" >周刻度</el-button>
               </el-col>
               <el-col :span="0.5">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button @click="changeTime('month')" type="primary">月刻度</el-button>
               </el-col>
               <el-col :span="0.5">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button @click="changeTime('quarter')" type="primary">季刻度</el-button>
               </el-col>
                <el-col :span="0.5">&nbsp</el-col>
                               <el-col :span="1.5">
                   <el-button @click="changeTime('year')" type="primary">年刻度</el-button>
               </el-col>
                <el-col :span="0.5">&nbsp</el-col>
            </el-row>

        </div>
    <div  ref="ganttContainer" style='width:100%; height:950px;' />
  </div>
</template>

<script>
// 引入模块
import  {gantt} from 'dhtmlx-gantt'
import 'dhtmlx-gantt/codebase/dhtmlxgantt.css'
export default {
  name: 'GanttTest',
    data() {
    return {
      type:'GA',
      self:'',
      typeUrl:'testGetGAJsonResult',
      JsonResult:[],
      LinksResult:[],
      resurceData:[],
      timeState: 'month',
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
    },{
      name: '年',
      code: 'year'
    },{
      name: '年+',
      code: 'decades'
    }
  ],
    timeState: 'month',
      modelGant:'Resource',
      type:'GA',
      typeUrl:'testGetGAResoureJsonResult',
      AllJsonResult:[],
      JsonResult:[],
      LinksResult:[],
      resurceData:[],
    }
  },
   mounted(){
    //  if(this.$route.query.modelGant==null){
    //    this.$route.query.modelGant='Resource';
    //    this.$route.query.type='GA';

    //  }
    // this.type = this.$route.query.type;
    // this.modelGant=this.$route.query.modelGant;
    //  if(this.$route.query.modelGant=='Resource'){
    //   this.typeUrl='testGetGAResoureJsonResult'
    //   }else if(this.$route.query.modelGant=='Bom'){
    //   this.typeUrl='testGetGAJsonResult'
    //   }
    // if(this.$route.query.type=='order'){
    //   this.typeUrl='testGetResoureJsonResult'
    // }else if(this.$route.query.type=='GA'){
    //   if(this.$route.query.modelGant=='Resource'){
    //   this.typeUrl='testGetGAResoureJsonResult'
    //   }else if(this.$route.query.modelGant=='Bom'){
    //   this.typeUrl='testGetGAJsonResult'
    //   }
    // }
     this.init();
   },
 methods: {
   init(){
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
    //  gantt.init(this.$refs.ganttContainer);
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
        //任务悬浮框位置
    gantt.config.tooltip_offset_x = 10;
    gantt.config.tooltip_offset_y = 30;
    gantt.config.xml_date = "%Y-%m-%d %H:%i:%s";
      //宽度自适应
    gantt.config.autofit = true;
    gantt.config.xml_date = "%Y-%m-%d %H:%i:%s";
    gantt.config.columns = [
      { name: "text", label: "任务", tree: true, align: "left",width: "250", resize: true },
      { name: "start_date", label: "开始时间", align: "center", width: "100", resize: true },
      // { name: "end_date", label: "结束时间", align: "center", width: "120", resize: true },
      // { name: "resource", label: "设备", align: "center", width: "100", resize: true },
      { name: "duration", label: "时长", align: "center", width: "60", resize: true },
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
      gantt.config.fit_tasks = true //自动延长时间刻度，以适应所有显示的任务
  // gantt.config.auto_types = true //将包含子任务的任务转换为项目，将没有子任务的项目转换回任务
  // gantt.config.xml_date = '%Y-%m-%d' //甘特图时间数据格式
      gantt.config.readonly = true //是否只读
      gantt.i18n.setLocale('cn') //设置语言
      gantt.ext.zoom.init(zoomConfig) //配置初始化扩展
      gantt.ext.zoom.setLevel("day");
      // gantt.ext.zoom.init(zoomConfig) //配置初始化扩展
      // gantt.ext.zoom.setLevel("day");
      var self = this;
      gantt.attachEvent("onTaskOpened",function(id){
            console.log("ID:"+id);
            if(self.modelGant=='Resource'){
            var index=self.AllJsonResult.findIndex(function(obj){
                              return obj.id=== id});
            if(self.AllJsonResult[index+1].render==="split"){
              var childrenResult=self.AllJsonResult.filter(function(obj){
              return obj.parent=== self.AllJsonResult[index].id});
              for (var i = 0; i < childrenResult.length; i++) {
                   var GrandchildrenResult=self.AllJsonResult.filter(function(obj){
                  return obj.parent=== childrenResult[i].id});
                   self.JsonResult.splice(index,0,...GrandchildrenResult); 
              }
              // var parentid=self.AllJsonResult[index+1].id;
              // var childrenResult=self.AllJsonResult.filter(function(obj){
              //                 return obj.parent=== parentid});
              // self.JsonResult.splice(index,0,...childrenResult); 
              gantt.parse({data:self.JsonResult,links:[]})
            }
            }
      });
      gantt.init(this.$refs.ganttContainer);
      gantt.clearAll();
        this.appHttp({
                    // url: this.appHttp.adornAppUrl("/apsManuOrder/testGetGAJsonResult"),
                    url: this.appHttp.adornAppUrl("/apsManuOrder/"+this.typeUrl),
                          method: "get",
                          params: this.appHttp.adornParams({
                            current: 1,
                            size: 1,
                            search: "",
                          }),
                }).then(({data}) => {
                   this.AllJsonResult=JSON.parse(data.instance);
                   this.JsonResult=JSON.parse(data.instance).filter(function(obj){
                      return obj.type=== "project"});
                    this.$message.warning("读取数据完成！")
                    gantt.parse({data:this.JsonResult,links:[]})
                  // if(this.modelGant=='Bom'){
                  //   this.AllJsonResult=JSON.parse(data.instance);
                  //   this.LinksResult=JSON.parse(data.links);
                  //   this.JsonResult=JSON.parse(data.instance);
                  //   this.$message.warning("读取数据完成！")
                  //   gantt.parse({data:this.JsonResult,links:this.LinksResult})
                  // }else if(this.modelGant=='Resource'){
                  //   this.AllJsonResult=JSON.parse(data.instance);
                  //  this.JsonResult=JSON.parse(data.instance).filter(function(obj){
                  //     return obj.type=== "project"});
                  //   this.$message.warning("读取数据完成！")
                  //   gantt.parse({data:this.JsonResult,links:[]})
                  // }
                  }
                    // this.resurceData = data
                    // this.AllJsonResult=JSON.parse(data.instance);
                    // this.LinksResult=JSON.parse(data.links);
                    // this.JsonResult=JSON.parse(data.instance);
                    // // this.JsonResult=JSON.parse(data.instance).filter(function(obj){
                    // //   return obj.type=== "project"});
                    // // this.LinksResult=JSON.parse(data.links);
                    // // this.JsonResult=[{"duration":"","resource":"","progress":1,"id":"00300","text":"00300","type":"project","open":true,"start_date":"2023-05-11 09:00:00"},{"duration":"","parent":"00300","resource":"","progress":1,"id":"012503","text":"012503","type":"project","open":true,"start_date":"2023-05-11 09:00:00"},{"duration":"","parent":"012503","resource":"","progress":1,"id":"0103033","text":"0103033","type":"project","render":"split","open":true,"start_date":"2023-05-11 09:00:00"},{"duration":1,"parent":"0103033","progress":1,"id":"146252","text":"001001012002001{20}","open":true,"start_date":"2023-05-11 09:00:00"},{"duration":"","parent":"00300","resource":"","progress":1,"id":"014512","text":"014512","type":"project","open":true,"start_date":"2023-05-09 08:00:00"},{"duration":"","parent":"014512","resource":"","progress":1,"id":"0302008","text":"0302008","type":"project","render":"split","open":true,"start_date":"2023-05-09 08:00:00"},{"duration":50,"parent":"0302008","progress":1,"id":"159508","text":"001001033003{2}","open":true,"start_date":"2023-05-09 08:00:00"},{"duration":75,"parent":"0302008","progress":1,"id":"159600","text":"001001076{2}","open":true,"start_date":"2023-11-23 13:30:00"},
                    // // this.JsonResult= [{id: 11, text: "Project #1", start_date: "", duration: 0, progress: 0.6,resource: "设备1", open: true,type: gantt.config.types.project}];
                    // this.$message.warning("读取数据完成！")
                    // gantt.parse({data:this.JsonResult,links:this.LinksResult})
                    // gantt.parse({data:this.resurceData,links:[]})
                    // gantt.$resourcesStore.parse(this.resurceData)
                )
      function applyConfig(config, dates) {

gantt.config.scales = config.scales;

// restore the previous scroll position
if (config.scroll_position) {
  setTimeout(function(){
    gantt.scrollTo(config.scroll_position.x, config.scroll_position.y)
  },4)
}
}
      //  this.getGanttData();
    //  gantt.parse( {data:this.JsonResult,links:[]});
   },
  //  getGanttData(){
  // this.appHttp({
  //                   url: this.appHttp.adornAppUrl("/apsManuOrder/testGetGAResoureJsonResult"),
  //               // url: this.appHttp.adornAppUrl("/apsManuOrder/"+this.typeUrl),
  //                         method: "get",
  //                         params: this.appHttp.adornParams({
  //                           current: 1,
  //                           size: 1,
  //                           search: "",
  //                         }),
  //               }).then(({data}) => {
  //                   // this.resurceData = data
  //                   this.JsonResult=JSON.parse(data.instance);
  //                   // this.LinksResult=JSON.parse(data.links);
  //                   // this.JsonResult=[{"duration":"","resource":"","progress":1,"id":"00300","text":"00300","type":"project","open":true,"start_date":"2023-05-11 09:00:00"},{"duration":"","parent":"00300","resource":"","progress":1,"id":"012503","text":"012503","type":"project","open":true,"start_date":"2023-05-11 09:00:00"},{"duration":"","parent":"012503","resource":"","progress":1,"id":"0103033","text":"0103033","type":"project","render":"split","open":true,"start_date":"2023-05-11 09:00:00"},{"duration":1,"parent":"0103033","progress":1,"id":"146252","text":"001001012002001{20}","open":true,"start_date":"2023-05-11 09:00:00"},{"duration":"","parent":"00300","resource":"","progress":1,"id":"014512","text":"014512","type":"project","open":true,"start_date":"2023-05-09 08:00:00"},{"duration":"","parent":"014512","resource":"","progress":1,"id":"0302008","text":"0302008","type":"project","render":"split","open":true,"start_date":"2023-05-09 08:00:00"},{"duration":50,"parent":"0302008","progress":1,"id":"159508","text":"001001033003{2}","open":true,"start_date":"2023-05-09 08:00:00"},{"duration":75,"parent":"0302008","progress":1,"id":"159600","text":"001001076{2}","open":true,"start_date":"2023-11-23 13:30:00"},
  //                   // this.JsonResult= [{id: 11, text: "Project #1", start_date: "", duration: 0, progress: 0.6,resource: "设备1", open: true,type: gantt.config.types.project}];
  //                   this.$message.warning("读取数据完成！")
  //                   gantt.parse({data:this.JsonResult,links:[]})
  //                   // gantt.parse({data:this.resurceData,links:[]})
  //                   // gantt.$resourcesStore.parse(this.resurceData)
  //               })
  //  },
   changeTime(val){
       gantt.ext.zoom.setLevel(val)
    }
 },
        // openchildren(id){
        //   var childrenResult=this.AllJsonResult.filter(function(obj){
        //   return obj.parent=== id});
        //   this.JsonResult.add(childrenResult)
        //   gantt.parse({data:this.JsonResult,links:[]})
        // }
};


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
    margin-bottom: 50px;
  }
</style>