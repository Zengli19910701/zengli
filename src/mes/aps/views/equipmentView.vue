<template>


  <div  :id="id"  style='width:100%; height:800px;'>
    <div class="dhx_cal_navline" >
      <div class="dhx_cal_prev_button"></div>
      <div class="dhx_cal_next_button"></div>
      <div class="dhx_cal_today_button"></div>
      <div class="dhx_cal_date"></div>
      <div class="dhx_cal_tab" name="day_tab" style="right:204px;"></div>
      <div class="dhx_cal_tab" name="week_tab" style="right:140px;"></div>
      <div class="dhx_cal_tab" name="timeline_tab" style="right:280px;"></div>
      <div class="dhx_cal_tab" name="month_tab" style="right:76px;"></div>
    </div>
    <div class="dhx_cal_header">
    </div>
    <div class="dhx_cal_data">
    </div>
<div>
</div>

  </div>











  <!--  <div></div>-->

</template>

<script>
  import '../../../../public/codebase/dhtmlxscheduler_material.css'
  import '../../../../public/codebase/dhtmlxscheduler.js'
  import '../../../../public/codebase/dhtmlxscheduler.css'
  import '../../../../public/codebase/ext/dhtmlxscheduler_timeline.js'

 // import {randomUUID} from "@/utils/util.js"
  // import * as gantt from '@tinymce/tinymce-vue/lib/cjs/ScriptLoader'

  export default {
    name: 'equipmentView',

    data() {
      return {
        indexId:"3",
        id:'',
        shipViewFlag:[],
        equipmentViewFlag:[],
        dis:false

      }
    },

    computed:{

    },
    created(){
      function randomRangeId() {
        var returnStr = "",
                charStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for(var i=0; i<10; i++){
          var index = Math.round(Math.random() * (charStr.length-1));
          returnStr += charStr.substring(index,index+1);
        }
        return returnStr;
      }

      this.id = randomRangeId()+1111
      console.log(id)
    },
    mounted: function() {

    },
    methods: {


      async sheduleInit() {
        scheduler.clearAll()
        scheduler.config.time_step = 30
        scheduler.config.multi_day = true
        scheduler.config.first_hour = 6
        scheduler.config.limit_time_select = true
        scheduler.config.details_on_dblclick = true
        scheduler.config.details_on_create = true

        // scheduler.load("../common/events.json");
        scheduler.locale.labels.timeline_tab = 'Timeline'
        scheduler.config.details_on_create = true
        scheduler.config.details_on_dblclick = true
        //===============
        //===============
        //Configuration
        //===============



     let that=this

        await this.appHttp({
          url: this.appHttp.adornAppUrl('apsResource/queryEquipmentResuorceList'),
          method: 'get',
          params: this.appHttp.adornParams({
            // 'current': this.current,
          })
        }).then(({data}) => {

          that.resurceData = data

        })



var sections= that.resurceData


        switch (this.indexId) {
          case "3":

            scheduler.createTimelineView({
              name: "timeline",
              x_unit: "minute",
              x_date: "%H:%i",
              x_step: 60,
              x_size: 24,
              x_start: 0,
              x_length: 12,
              y_unit: sections,
              y_property: "section_id",
              render: "bar"
            });

            break;
          case "2":

            scheduler.createTimelineView({
              name: "timeline",
              x_unit: "day",
              x_date: "%j %F",
              x_step: 1,
              x_size: 12,
              x_start: 0,
              x_length: 60,
              y_unit: sections,
              y_property: "section_id",
              render: "bar"
            });

            break;

          case "1":

            scheduler.createTimelineView({
              name: "timeline",
              x_unit: "month",
              x_date: "%F, %Y",
              x_step: 1,
              x_size: 12,
              x_start: 0,
              x_length: 24,
              y_unit: sections,
              y_property: "section_id",
              render: "bar"
            });

            break;

          case "0":

            scheduler.createTimelineView({
              name: "timeline",
              x_unit: "year",
              x_date: "%Y",
              x_step: 1,
              x_size: 24,
              x_start: 0,
              x_length: 20,
              y_unit: sections,
              y_property: "section_id",
              render: "bar"
            });

            break;


          default:

            scheduler.createTimelineView({
              name: "timeline",
              x_unit: "minute",
              x_date: "%H:%i",
              x_step: 30,
              x_size: 24,
              x_start: 16,
              x_length: 48,
              y_unit: sections,
              y_property: "section_id",

              render: "bar"
            });

            break;
        }

        // scheduler.createTimelineView({
        //   name: "timeline",
        //   x_unit: "minute",
        //   x_date: "%H:%i",
        //   x_step: 30,
        //   x_size: 24,
        //   x_start: 16,
        //   x_length: 48,
        //   y_unit: sections,
        //   y_property: "section_id",
        //   render: "bar"
        // });

        //===============
        //Data loading
        //===============


        scheduler.init(this.id, new Date(2020, 1, 12), "timeline");

        scheduler.parse(this.resurceData2)






      }



    }
  }
</script>
<style>
  .weekend {
    background: #F8F8FF;
  }

  .gantt_selected .weekend {
    background: #f7eb91;
  }

  .deadline {
    position: absolute;
    border-radius: 12px;
    border: 2px solid #585858;
    -moz-box-sizing: border-box;
    box-sizing: border-box;
    width: 22px;
    height: 22px;
    margin-left: -11px;
    margin-top: 6px;
    z-index: 1;
    background: url("../common/deadline_icon.png") center no-repeat;
  }

  .overdue-indicator {
    width: 24px;
    margin-top: 5px;
    height: 24px;
    -moz-box-sizing: border-box;
    box-sizing: border-box;
    border-radius: 17px;
    color: white;
    background: rgb(255, 60, 60);
    line-height: 25px;
    text-align: center;
    font-size: 24px;
  }
</style>
