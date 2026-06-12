<template>
  <div>
    <!-- <el-row style="height:50px;">
      <el-col :span="24"> &nbsp; </el-col>
      <el-col :span="0.5"> &nbsp; </el-col>
      <el-col :span="1.5"> &nbsp; 时间精度调整: &nbsp; &nbsp; </el-col>
      <el-col :span="2.5">
        <select v-on:change="indexSelect01" v-model="indexId">
          <option value="0">年份刻度</option>
          <option value="1">月份刻度</option>
          <option value="2">月份日期刻度</option>
          <option value="3">小时日期分钟刻度</option>
        </select>
      </el-col>
    </el-row> -->
    <el-row>
      <el-col :span="24">
        <!-- <h2 style="text-align:center;">资源甘特图</h2> -->
        <div ref="ganttContainer" style="width:100%;height:780px;"></div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
// import 'dhtmlx-gantt';
// import 'dhtmlx-gantt/codebase/dhtmlxgantt.css';
import "../../../../public/codebase/dhtmlxgantt.js";
import "../../../../public/codebase/dhtmlxgantt.css";
import "../../../../public/codebase/commom/controls_styles.css";
import "../../../../public/codebase/commom/resource_filter.js";
import { gantt } from '../../../../public/codebase/dhtmlxgantt.js';

export default {
  name: 'ZYGant',
  data(){
    return {
      indexId: "2",//时间刻度

      tasks:[
        {id:11,text:"工作中心 #1",type:"project",progress:0,open:true,start_date:"2023-08-02",duration:6,parent:0},
        {id:12,text:"加工设备1 #1",start_date:"2023-08-03 00:00",type:"project",render:"split",parent:"11",progress:0.5,open:false,duration:11},
        {id:20,text:"任务 #1",start_date:"2023-08-02 00:00",duration:1,parent:"12",progress:0,open:true},
        {id:21,text:"任务 #2",start_date:"2023-08-06 00:00",duration:2,parent:"12",progress:0,open:true},
        {id:13,text:"加工设备2 #1",start_date:"2023-08-03 00:00",type:"project",render:"split",parent:"11",progress:0.5,open:false,duration:11},
        {id:22,text:"任务 #1",start_date:"2023-08-03 00:00",duration:1,parent:"13",progress:0,open:true},
        {id:23,text:"任务 #2",start_date:"2023-08-05 00:00",duration:2,parent:"13",progress:0,open:true},
        {id:24,text:"任务 #3",start_date:"2023-08-08 00:00",duration:1,parent:"13",progress:0,open:true},
        {id:25,text:"任务 #4",start_date:"2023-08-10 00:00",duration:4,parent:"13",progress:0,open:true},
      ],
      links:[
        {id:"1",source:"20",target:"23",type:"0"},
        {id:"2",source:"21",target:"24",type:"0"},
        {id:"3",source:"23",target:"25",type:"0"},
      ],

    }
  },
  mounted(){
    this.init();
  },
  methods:{
    // 选择时间刻度
    indexSelect01() {
      
      this.$nextTick(() => {
        this.init();
      });
    },
    init(){
      //清空配置
      gantt.clearAll();

      gantt.i18n.setLocale("cn");

      gantt.plugins({ auto_scheduling: true});
      gantt.config.auto_types=true;
      gantt.config.auto_scheduling=true;
      gantt.config.auto_scheduling_compatibility=true;
      gantt.locale.labels.section_type="Display";
      gantt.config.lightbox.project_sections=[
        {name:"description",height:70,map_to:"text",type:"textarea",focus:true},
        {name:"split",type:"checkbox",map_to:"render",options:[{key:"split",label:"split Task"}]},
        {name:"time",type:"duration",readonly:true,map_to:"auto"}
      ];
      gantt.templates.task_text = function (start, end, task) {
        return "<b>Text:</b>"+task.text+",<b> a:</>"+JSON.stringify(task);
      };

      gantt.config.xml_date='%Y-%m-%d %H:%i';

      //时间精度调整
      switch (this.indexId) {
        case "0":
          gantt.config.scales = [{ unit: "year", step: 1, format: "%Y" }];
          break;
        case "1":
          gantt.config.scales = [{ unit: "month", step: 1, format: "%F, %Y" }];
          break;
        case "2":
          gantt.config.scales = [
            { unit: "month", step: 1, format: "%F, %Y" },
            { unit: "day", step: 1, format: "%d %M" },
          ];
          break;
        case "3":
          gantt.config.scales = [
            { unit: "hour", step: 1, format: "%g %a" },
            { unit: "day", step: 1, format: "%j %F, %l" },
            { unit: "minute", step: 15, format: "%i" },
          ];
          break;
        default:
          gantt.config.scales = [
            { unit: "month", step: 1, format: "%F, %Y" },
            { unit: "day", step: 1, format: "%d %M" },
          ];
          break;
      }
      
      gantt.init(this.$refs.ganttContainer);
      gantt.parse({ data:this.tasks,links:this.links});
    },
  }
}

</script>