<template>

    <div style='width:100%; height:800px;'>
        <div class="gantt_control">
<!--            <input type='button' id='default' @click="toggleGroups" v-model="valuebu">-->
          <el-row>
            <el-col :span="0.5">
              &nbsp;
            </el-col>
            <el-col :span="1.5">
              &nbsp; 时间精度调整: &nbsp; &nbsp;
            </el-col>
            <el-col :span="2.5">
            <select v-on:change="indexSelect01" v-model="indexId">
                <option value="0">年份刻度</option>
                <option value="1">月份刻度</option>
                <option value="2">月份日期刻度</option>
                <option value="3">小时日期分钟刻度</option>
                <!---->
            </select>
            </el-col>
            <el-col :span="6">
              &nbsp;
            </el-col>
            <el-col :span="3">
          <el-input placeholder="通过订单号检索"
                    prefix-icon="el-icon-search"
                    size="small"
                    v-show="!this.$route.params.flag"
                    v-model="keywords"
          ></el-input>

            </el-col>
            <el-col :span="2.5">

            <el-button size="small"
                       v-show="!this.$route.params.flag"
                       type="primary" icon="el-icon-search" @click="searchClick">搜索</el-button>
            </el-col>


          </el-row>
        </div>










        <div id="gantt_here" style="height: 800px;"></div>
    </div>
    <!--  <div></div>-->

</template>


<script>
    import '../../../../public/codebase/dhtmlxgantt.js'
    import '../../../../public/codebase/dhtmlxgantt.css'
    import '../../../../public/codebase/commom/controls_styles.css'
    import '../../../../public/codebase/commom/resource_filter.js'

    // import * as gantt from '@tinymce/tinymce-vue/lib/cjs/ScriptLoader'

    export default {
        name: 'shipView',

        data() {
            return {
                resurceData: '',
                resurceData2: '6666',
              resurceData2Memory:'',
                indexId: "2",
                valuebu: "展示资源视角",
               keywords:"",
                dis: false,
               viewFlag: false,
                objData: {
                    objDl: {},
                    objInsert:{},
                    objUp: {}
                }
            }
        },
        methods: {

geThis(){

return this
},


          async InsertGantt() {
                if(this.viewflag==false){
                  console.log("111")
                  console.log(this.objData.objUp)
                    this.objData.objUp={}
                    this.objData.objUp[0]=this.resurceData2
                }
                // console.log(this.objData)

                await this.appHttp({
                    url: this.appHttp.adornAppUrl('apsResource/InsertShipJson'),
                    method: 'post',
                    data: this.appHttp.adornParams({
                        // 'current': this.current,
                        objData:this.objData
                    })
                }).then(({data}) => {

                    this.resurceData = data
                    this.$message.warning("存取数据完成！")
                    gantt.$resourcesStore.parse(this.resurceData)
                })




            },
            indexSelect01() {
                this.$nextTick(() => {
                    gantt.clearAll();
                    this.gantInit();
                })
            },

          reset2() {

            console.log(this.resurceData2Memory)
            gantt.clearAll();
            this.resurceData2=this.resurceData2Memory;
            this.gantInit();

          },


          searchClick(){
let orderId=this.keywords.replace(/|s+/g,"");
            //数组过滤

           let map = new Map(Object.entries(this.resurceData2));
            let arr = Array.from(map.get("data"));
//

            arr =  arr
                .filter((e) => {
                  return e.orderNo===orderId;
                })



            map.set("data",arr);


            let obj= Object.create(null);
            for (let[k,v] of  map) {
              obj[k] = v;
            }

            gantt.clearAll();
           this.resurceData2=obj;
           this.gantInit();
            //
            // console.log( obj);
          },

          async updateGantt() {




            await this.appHttp({
              url: this.appHttp.adornAppUrl('apsResource/saveJson2'),
              method: 'post',
              data: this.appHttp.adornParams({
                // 'current': this.current,
                objData:this.objData
              })
            }).then(({data}) => {

              this.$message.warning("更新完成！")
              // this.$router.go(0);
              this.objData.objDl = {}
              this.objData.objUp = {}
              this.objData.objInsert = {}
            })



            // gantt.exportToJSON({
            //   name:"gantt.json"
            // });
          },

            toggleGroups(input) {
                gantt.$groupMode = !gantt.$groupMode;
                if (gantt.$groupMode) {
                    this.valuebu = "展示BOM视角";

                    var groups = gantt.$resourcesStore.getItems().map(function (item) {
                        var group = gantt.copy(item);
                        group.group_id = group.id;
                        group.id = gantt.uid();
                        return group;
                    });

                    gantt.groupBy({
                        groups: groups,
                        relation_property: gantt.config.resource_property,
                        group_id: "group_id",
                        group_text: "text",
                        delimiter: ", ",
                        default_group_label: "Not Assigned",
                        set_relation_value: function (groupIds) {
                            if (groupIds) {
                                var resources = [];
                                groupIds.map(function (id) {
                                    var WORK_DAY = 8;
                                    resources.push({resource_id: id, value: WORK_DAY});
                                });
                                return resources;
                            }
                        }
                    });
                } else {
                    this.valuebu = "展示资源视角";
                    gantt.groupBy(false);
                }
            },
            async gantInit() {
              let   _that=this
              gantt.i18n.setLocale("cn");
              gantt.plugins({
                grouping: true,
                auto_scheduling: true
              });

              var UNASSIGNED_ID = 5;
              var WORK_DAY = 8;
              function shouldHighlightTask(task) {
                var store = gantt.$resourcesStore;
                var taskResource = task[gantt.config.resource_property],
                    selectedResource = store.getSelectedId();
                if (taskResource == selectedResource || store.isChildOf(taskResource, selectedResource)) {
                  return true;
                }
              }

              gantt.templates.grid_row_class = function(start, end, task) {
                var css = [];
                if (gantt.hasChild(task.id)) {
                  css.push("folder_row");
                }

                if (task.$virtual) {
                  css.push("group_row")
                }

                if (shouldHighlightTask(task)) {
                  css.push("highlighted_resource");
                }

                return css.join(" ");
              };

              gantt.templates.task_row_class = function(start, end, task) {
                if (shouldHighlightTask(task)) {
                  return "highlighted_resource";
                }
                return "";
              };

              gantt.templates.timeline_cell_class = function(task, date) {
                if (!gantt.isWorkTime({date: date, task: task}))
                  return "week_end";
                return "";
              };



              function getAllocatedValue(tasks, resource) {
                var result = 0;
                tasks.forEach(function(item) {
                  var assignments = gantt.getResourceAssignments(resource.id, item.id);
                  assignments.forEach(function(assignment){
                    result += WORK_DAY * assignment.value / 100;
                  });
                });
                return result;
              }
              var cap = {};

              function getCapacity(date, resource) {
                /* it is sample function your could to define your own function for get Capability of resources in day */
                if (gantt.$resourcesStore.hasChild(resource.id)) {
                  return -1;
                }

                var val = date.valueOf();
                if (!cap[val + resource.id]) {
                  cap[val + resource.id] = [0, 1, 2, 3][Math.floor(Math.random() * 100) % 4];
                }
                return cap[val + resource.id] * WORK_DAY;
              }

              gantt.templates.histogram_cell_class = function(start_date, end_date, resource, tasks) {
                if (getAllocatedValue(tasks, resource) > getCapacity(start_date, resource)) {
                  return "column_overload"
                }
              };

              gantt.templates.histogram_cell_label = function(start_date, end_date, resource, tasks) {
                if (tasks.length && !gantt.$resourcesStore.hasChild(resource.id)) {
                  return getAllocatedValue(tasks, resource) + "/" + getCapacity(start_date, resource);
                } else {
                  if (!gantt.$resourcesStore.hasChild(resource.id)) {
                    return '&ndash;';
                  }
                  return '';
                }
              };
              gantt.templates.histogram_cell_allocated = function(start_date, end_date, resource, tasks) {
                return getAllocatedValue(tasks, resource);
              };

              gantt.templates.histogram_cell_capacity = function(start_date, end_date, resource, tasks) {
                if (!gantt.isWorkTime(start_date)) {
                  return 0;
                }
                return getCapacity(start_date, resource);
              };

              function shouldHighlightResource(resource) {
                var selectedTaskId = gantt.getState().selected_task;
                if (gantt.isTaskExists(selectedTaskId)) {
                  var selectedTask = gantt.getTask(selectedTaskId),
                      selectedResource = selectedTask[gantt.config.resource_property];

                  if (resource.id == selectedResource) {
                    return true;
                  } else if (gantt.$resourcesStore.isChildOf(selectedResource, resource.id)) {
                    return true;
                  }
                }
                return false;
              }

              var resourceTemplates = {
                grid_row_class: function(start, end, resource) {
                  var css = [];
                  if (gantt.$resourcesStore.hasChild(resource.id)) {
                    css.push("folder_row");
                    css.push("group_row");
                  }
                  if (shouldHighlightResource(resource)) {
                    css.push("highlighted_resource");
                  }
                  return css.join(" ");
                },
                task_row_class: function(start, end, resource) {
                  var css = [];
                  if (shouldHighlightResource(resource)) {
                    css.push("highlighted_resource");
                  }
                  if (gantt.$resourcesStore.hasChild(resource.id)) {
                    css.push("group_row");
                  }

                  return css.join(" ");
                }
              };

              gantt.locale.labels.section_owner = "占用班组";
              gantt.config.lightbox.sections = [
                { name: "description",label:'任务名', height: 38, map_to: "text", type: "textarea", focus: true },
                { name: "owner", type: "resources",label:'占用班组', map_to: "owner", options: gantt.serverList("people"), default_value:100, unassigned_value: UNASSIGNED_ID},
                { name: "time", type: "duration",label:'时间调整', map_to: "auto" }
              ];
              gantt.config.resource_render_empty_cells = true;

              function getResourceAssignments(resourceId) {
                var assignments;
                var store = gantt.getDatastore(gantt.config.resource_store);
                if (store.hasChild(resourceId)) {
                  assignments = [];
                  store.getChildren(resourceId).forEach(function(childId){
                    assignments = assignments.concat(gantt.getResourceAssignments(childId));
                  });
                } else {
                  assignments = gantt.getResourceAssignments(resourceId);
                }
                return assignments;
              }

              var resourceConfig = {
                scale_height: 30,
                row_height: 45,
                scales: [
                  {unit: "day", step: 1, date: "%d %M"}
                ],
                columns: [
                  {
                    name: "name", label: "班组视图", tree:true, width:200, template: function(resource) {
                      return resource.text;
                    }, resize: true
                  },

                  {
                    name: "workload", label: "工作负载", align:"center", template: function(resource) {
                      var totalDuration = 0;
                      var assignments = getResourceAssignments(resource.id);
                      assignments.forEach(function(assignment){
                        var task = gantt.getTask(assignment.task_id);
                        totalDuration += (assignment.value / 100) * task.duration;
                      });
                      return (totalDuration || 0) * WORK_DAY + "h";
                    }, resize: true
                  },

                  {
                    name: "capacity", label: "任务总量", align:"center", template: function(resource) {
                      var store = gantt.getDatastore(gantt.config.resource_store);
                      var n = store.hasChild(resource.id) ? store.getChildren(resource.id).length : 1;

                      var state = gantt.getState();

                      return gantt.calculateDuration(state.min_date, state.max_date) * n * WORK_DAY + "h";
                    }
                  }

                ]
              };


              switch (this.indexId) {
                case "0":
                  gantt.config.scales = [

                    {unit: "year", step: 1, format: "%Y"},

                  ];
                  break;
                case "1":
                  gantt.config.scales = [

                    {unit: "month", step: 1, format: "%F, %Y"},

                  ];
                  break;
                case "2":
                  gantt.config.scales = [

                    {unit: "month", step: 1, format: "%F, %Y"},
                    {unit: "day", step: 1, format: "%d %M"}

                  ];
                  break;
                case "3":
                  gantt.config.scales = [

                    {unit: "hour", step: 1, format: "%g %a"},
                    {unit: "day", step: 1, format: "%j %F, %l"},
                    {unit: "minute", step: 15, format: "%i"}

                  ];
                  break;
                default:
                  gantt.config.scales = [

                    {unit: "month", step: 1, format: "%F, %Y"},
                    {unit: "day", step: 1, format: "%d %M"}

                  ];
                  break;
              }



              gantt.config.auto_scheduling = true;
              gantt.config.auto_scheduling_strict = true;
              gantt.config.work_time = true;
              gantt.config.columns = [
                {name: "text",label:"任务", tree: true, width: 200, resize: true},
                {name: "start_date", label:"开始时间",align: "center", width: 80, resize: true},
                {name: "end_date", label:"结束时间",align: "center", width: 80, resize: true},
                {name: "owner", align: "center", width: 80, label: "占用班组", template: function(task) {
                    if (task.type == gantt.config.types.project) {
                      return "";
                    }

                    var store = gantt.getDatastore("resource");
                    var assignments = task[gantt.config.resource_property];

                    if (!assignments || !assignments.length) {
                      return "Unassigned";
                    }

                    if(assignments.length == 1){
                      return store.getItem(assignments[0].resource_id).text;
                    }

                    var result = "";
                    assignments.forEach(function(assignment) {
                      var owner = store.getItem(assignment.resource_id);
                      if (!owner)
                        return;
                      result += "<div class='owner-label' title='" + owner.text + "'>" + owner.text.substr(0, 1) + "</div>";

                    });

                    return result;
                  }, resize: true},
                {name: "duration",label:'任务周期', width: 60, align: "center", resize: true},
                {name: "add", width: 44}
              ];

              gantt.config.resource_store = "resource";
              gantt.config.resource_property = "owner";
              gantt.config.order_branch = true;
              gantt.config.open_tree_initially = true;
              gantt.config.scale_height = 50;
              gantt.config.layout = {
                css: "gantt_container",
                rows: [
                  {
                    gravity: 2,
                    cols: [
                      {view: "grid", group:"grids", scrollY: "scrollVer"},
                      {resizer: true, width: 1},
                      {view: "timeline", scrollX: "scrollHor", scrollY: "scrollVer"},
                      {view: "scrollbar", id: "scrollVer", group:"vertical"}
                    ]
                  },
                  { resizer: true, width: 1, next: "resources"},
                  {
                    height: 35,
                    cols: [
                      { html: "<label>Resource<select class='resource-select'></select>", css :"resource-select-panel", group: "grids"},
                      { resizer: true, width: 1},
                      { html: ""}
                    ]
                  },

                  {
                    gravity:1,
                    id: "resources",
                    config: resourceConfig,
                    templates: resourceTemplates,
                    cols: [
                      { view: "resourceGrid", group:"grids", scrollY: "resourceVScroll" },
                      { resizer: true, width: 1 },
                      { view: "resourceHistogram", capacity:24, scrollX: "scrollHor", scrollY: "resourceVScroll" },
                      { view: "scrollbar", id: "resourceVScroll", group: "vertical" }
                    ]
                  },
                  { view: "scrollbar", id: "scrollHor" }
                ]
              };

              gantt.$resourcesStore = gantt.createDatastore({
                name: gantt.config.resource_store,
                type: "treeDatastore",
                initItem: function(item) {
                  item.parent = item.parent || gantt.config.root_id;
                  item[gantt.config.resource_property] = item.parent;
                  item.open = true;
                  return item;
                }
              });

              gantt.$resourcesStore.attachEvent("onAfterSelect", function(id) {
                gantt.refreshData();
              });

              gantt.init("gantt_here");

              gantt.attachEvent("onTaskLoading", function(task) {
                var ownerValue = task[gantt.config.resource_property];

                if(!task.$virtual && (!ownerValue || !Array.isArray(ownerValue) || !ownerValue.length)) {
                  task[gantt.config.resource_property] = [{resource_id: 5, value:0}];//'Unassigned' group
                }
                return true;
              });

              function toggleGroups(input) {
                gantt.$groupMode = !gantt.$groupMode;
                if (gantt.$groupMode) {
                  input.value = "show gantt view";

                  var groups = gantt.$resourcesStore.getItems().map(function(item) {
                    var group = gantt.copy(item);
                    group.group_id = group.id;
                    group.id = gantt.uid();
                    return group;
                  });

                  gantt.groupBy({
                    groups: groups,
                    relation_property: gantt.config.resource_property,
                    group_id: "group_id",
                    group_text: "text",
                    delimiter: ", ",
                    default_group_label: "Not Assigned"
                  });
                } else {
                  input.value = "show resource view";
                  gantt.groupBy(false);
                }
              }

              gantt.$resourcesStore.attachEvent("onParse", function() {
                var people = [];

                gantt.$resourcesStore.eachItem(function(res) {
                  if (!gantt.$resourcesStore.hasChild(res.id)) {
                    var copy = gantt.copy(res);
                    copy.key = res.id;
                    copy.label = res.text;
                    copy.unit = "%";
                    people.push(copy);
                  }
                });
                gantt.updateCollection("people", people);
              });

                let params = null


            await this.appHttp({
                    url: this.appHttp.adornAppUrl('apsResource/queryResuorceList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        // 'current': this.current,
                    })
                }).then(({data}) => {


                    this.resurceData = data
                 gantt.$resourcesStore.parse(this.resurceData)
              gantt.parse(
                  this.resurceData2
              )

            })


              var initialData = this.resurceData2
              var createIndex;
              var updateIndex;
              var deleteIndex;

              var dp = gantt.createDataProcessor(function(mode, taskState, data, rowId) {
                var workData = []
                // if (this.resurceData2) {
                if (initialData.data.length > 0) {
                  // workData = JSON.parse(localStorage[mode]);
                  workData = initialData.data
                  console.log(workData, '-www')
                }
                switch (taskState) {
                  case 'create':
                    workData.push(data)
                    createIndex = workData.length - 1
                    break
                  case 'update':
                    var itemIndex = workData.findIndex(function (entry, index) {
                      console.log(entry.id, "entry.id")
                      console.log(rowId, "rowId")
                      if (entry.id == rowId) {
                        console.log(updateIndex, 'rrrrrrrrrrrrrrrrrrrr')
                        updateIndex = index
                        return true
                      }
                    })
                    // let map =new Map()
                    workData[itemIndex] = data
                    // map = data
                    // console.log(data.idflag)
                    console.log(workData[updateIndex], '--up')
                    break
                    break

                  case 'delete':
                    var itemIndex = workData.findIndex(function (entry, index) {
                      if (entry.id == rowId) {
                        updateIndex = undefined
                        deleteIndex = index
                        return true
                      }
                    })
                    // workData.splice(itemIndex, 1)
                    break
                }
                console.log(createIndex, updateIndex, deleteIndex, "--Index")
                _that.objData.objUp[updateIndex] = workData[updateIndex]
                _that.objData.objInsert[createIndex] = workData[createIndex]
                _that.objData.objDl[deleteIndex] = workData[deleteIndex]
                for (let key in _that.objData.objDl) {
                  delete _that.objData.objUp[key]
                  delete _that.objData.objInsert[key]
                }
                console.log( _that.objData.objUp[updateIndex], "_that.objData");
                var MessageList = JSON.stringify(_that.objData);
                console.log(MessageList)
              })



            }


        },
        computed: {},

        afterPc: function (res) {
            gantt.clearAll();
            alert("运算完成！")

            gantt.parse(res)
        },


    }
</script>
<style>
    、html, body {
        padding: 0px;
        margin: 0px;
        height: 100%;
    }

    #gantt_here {
        width: 100%;
        height: 800px;
        height: calc(100vh - 52px);
    }

    .gantt_grid_scale .gantt_grid_head_cell,
    .gantt_task .gantt_task_scale .gantt_scale_cell {
        font-weight: bold;
        font-size: 14px;
        color: rgba(0, 0, 0, 0.7);
    }

    .folder_row {
        font-weight: bold;
    }

    .highlighted_resource,
    .highlighted_resource.odd {
        background-color: rgba(255, 251, 224, 0.6);
    }

    .gantt_task_cell.week_end {
        background-color: #e8e8e87d;
    }

    .gantt_task_row.gantt_selected .gantt_task_cell.week_end {
        background-color: #e8e8e87d !important;
    }


    .group_row,
    .group_row.odd,
    .gantt_task_row.group_row {
        background-color: rgba(232, 232, 232, 0.6);
    }

    .owner-label {
        width: 20px;
        height: 20px;
        line-height: 20px;
        font-size: 12px;
        display: inline-block;
        border: 1px solid #cccccc;
        border-radius: 25px;
        background: #e6e6e6;
        color: #6f6f6f;
        margin: 0 3px;
        font-weight: bold;
    }


    .resource-select-panel .gantt_layout_content {
        line-height: 35px;
        text-align: right;
        padding-right: 15px;
        overflow: hidden !important;
    }

    .resource-select {
        padding: 3px;
        margin-left: 13px;
    }

    .column_overload .gantt_histogram_fill {
        background-color: #ffa9a9;
    }

    .resource_task_cell .gantt_histogram_label {
        font-weight: normal;
    }

</style>

