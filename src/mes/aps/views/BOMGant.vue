<template>
  <div style="width: 100%; height: 800px">
    <div class="gantt_control">
      <el-row>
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
        <el-col :span="6"> &nbsp; </el-col>
        <el-col :span="3">
          <el-input
            placeholder="通过订单号检索"
            prefix-icon="el-icon-search"
            size="small"
            v-show="!this.$route.params.flag"
            v-model="keywords"
          ></el-input>
        </el-col>
        <el-col :span="2.5">
          <el-button
            size="small"
            v-show="!this.$route.params.flag"
            type="primary"
            icon="el-icon-search"
            @click="searchClick"
            >搜索</el-button
          >
        </el-col>
      </el-row>
    </div>

    <div id="gantt_here" style="height: 800px"></div>
  </div>
</template>


<script>
import "../../../../public/codebase/dhtmlxgantt.js";
import "../../../../public/codebase/dhtmlxgantt.css";
import "../../../../public/codebase/commom/controls_styles.css";
import "../../../../public/codebase/commom/resource_filter.js";
import { gantt } from '../../../../public/codebase/dhtmlxgantt.js';

export default {
  name: "BOMGant",

  data() {
    return {
      resurceData: [],
      resurceData2: [],
      resurceData2Memory: "",
      indexId: "2",
      keywords: "",
      dis: false,
      viewFlag: false,
      objData: {
        objDl: {},
        objInsert: {},
        objUp: {},
      },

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


      wocks:[
        {key:'1',label:'调试一组',backgroundColor:'#BD3124',textColor:'#FFF'},
        {key:'2',label:'调试二组',backgroundColor:'#BD3124',textColor:'#FFF'},
        {key:'3',label:'测试一组',backgroundColor:'#81B336',textColor:'#FFF'},
      ],

      //甘特图事件
      ganttEvent:[]
    };
  },
  methods: {
    geThis() {
      return this;
    },
    //提交甘特图数据
    async InsertGantt() {
      if (this.viewflag == false) {
        console.log("111");
        console.log(this.objData.objUp);
        this.objData.objUp = {};
        this.objData.objUp[0] = this.resurceData2;
      }
      // console.log(this.objData)

      await this.appHttp({
        url: this.appHttp.adornAppUrl("apsResource/InsertShipJson"),
        method: "post",
        data: this.appHttp.adornParams({
          // 'current': this.current,
          objData: this.objData,
        }),
      }).then(({ data }) => {
        this.resurceData = data;
        this.$message.warning("存取数据完成！");
      });
    },
    // 选择时间刻度
    indexSelect01() {
      this.$nextTick(() => {
        gantt.clearAll();
        this.gantInit();
      });
    },
    // 刷新
    reset2() {
      console.log(this.resurceData2Memory);
      gantt.clearAll();
      this.resurceData2 = this.resurceData2Memory;
      this.gantInit();
    },
    // 搜索
    searchClick() {
      let orderId = this.keywords.replace(/|s+/g, "");
      //数组过滤

      let map = new Map(Object.entries(this.resurceData2));
      let arr = Array.from(map.get("data"));
      //

      arr = arr.filter((e) => {
        return e.orderNo === orderId;
      });

      map.set("data", arr);

      let obj = Object.create(null);
      for (let [k, v] of map) {
        obj[k] = v;
      }

      gantt.clearAll();
      this.resurceData2 = obj;
      this.gantInit();
      //
      // console.log( obj);
    },
    // 更新甘特图
    async updateGantt() {
      await this.appHttp({
        url: this.appHttp.adornAppUrl("apsResource/saveJson2"),
        method: "post",
        data: this.appHttp.adornParams({
          // 'current': this.current,
          objData: this.objData,
        }),
      }).then(({ data }) => {
        this.$message.warning("更新完成！");
        // this.$router.go(0);
        this.objData.objDl = {};
        this.objData.objUp = {};
        this.objData.objInsert = {};
      });

      // gantt.exportToJSON({
      //   name:"gantt.json"
      // });
    },

    //甘特图初始化
    async gantInit() {
      gantt.clearAll();

      let _that = this;
      gantt.i18n.setLocale("cn");
      gantt.plugins({
        grouping: true,//分组
        auto_scheduling: true,//自动调度
        quick_info:true,//快速信息
        tooltip:true,//工具提示
      });
// console.log("任务甘特图:",gantt);
    
//gantt.config:日期、比例、控件等的配置选项
//gantt.templates:甘特图中使用的日期和标签的格式模板
   
      // 任务 弹窗设置
      gantt.locale.labels.section_description =  "1.任务名"
      gantt.locale.labels.section_time = "3.时间调整";
      gantt.config.lightbox.sections = [
        {
          name: "description",
          // label: "任务名",
          height: 38,
          map_to: "text",
          type: "textarea",
          focus: true,
        },
        { name: "time", type: "duration", label: "时间调整", map_to: "auto" },
      ];
      gantt.config.resource_render_empty_cells = true;
      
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

      gantt.config.auto_scheduling = true;
      gantt.config.auto_scheduling_strict = true;
      gantt.config.work_time = true;
      // 上方任务视图配置
      gantt.config.columns = [
        { name: "text", label: "任务111", tree: true, width: 200, resize: true },
        {
          name: "start_date",
          label: "开始时间111",
          align: "center",
          width: 80,
          resize: true,
        },
        {
          name: "end_date",
          label: "结束时间",
          align: "center",
          width: 80,
          resize: true,
        },
        {
          name: "duration",
          label: "任务周期",
          width: 60,
          align: "center",
          resize: true,
        },
        { name: "add", width: 44 },
      ];
      //视图配置
      gantt.config.resource_store = "resource";
      gantt.config.order_branch = true;
      gantt.config.open_tree_initially = true;
      gantt.config.scale_height = 50;
      gantt.config.layout = {
        css: "gantt_container",
        rows: [
          //第一行：任务字段名
          {
            gravity: 2,
            cols: [
              { view: "grid", group: "grids", scrollX:"scrollHor", scrollY: "scrollVer" },
              { resizer: true, width: 1 },
              { view: "timeline", scrollX: "scrollHor", scrollY: "scrollVer" },
              { view: "scrollbar", id: "scrollVer", group: "vertical" },
            ],
          },
        ],
      };

      gantt.init("gantt_here");
      gantt.parse({ data:this.tasks,links:this.links});
    },
    //甘特图交互事件注册
    ganttChangeEvent(){
      //修改默认弹窗
      gantt.attachEvent("onBeforeLightbox",(id) => {
        var task = gantt.getTask(id);
        console.log(id,"id",task);
        // task.pro
        return true;
      });

      

    },
    //项目编辑
    setBOM(type,data){
      let param = {};
      if(type != 'add'){
        param.tid = data.id;
        param.title = data.text;
        // param
      }
      switch (type) {
          case "create":
            workData.push(data);
            createIndex = workData.length - 1;
            break;
          case "update":
            var itemIndex = workData.findIndex(function (entry, index) {
              console.log(entry.id, "entry.id");
              console.log(rowId, "rowId");
              if (entry.id == rowId) {
                console.log(updateIndex, "rrrrrrrrrrrrrrrrrrrr");
                updateIndex = index;
                return true;
              }
            });
            // let map =new Map()
            workData[itemIndex] = data;
            // map = data
            // console.log(data.idflag)
            console.log(workData[updateIndex], "--up");
            break;
            break;

          case "delete":
            var itemIndex = workData.findIndex(function (entry, index) {
              if (entry.id == rowId) {
                updateIndex = undefined;
                deleteIndex = index;
                return true;
              }
            });
            // workData.splice(itemIndex, 1)
            break;
        }
    }
  },
  computed: {},

  afterPc: function (res) {
    gantt.clearAll();
    alert("运算完成！");

    gantt.parse(res);
  },
};
</script>