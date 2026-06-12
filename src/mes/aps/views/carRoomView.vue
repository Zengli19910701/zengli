<template>


  <div  :id="id"  style='width:100%; height:800px;'>
    <div  >
      <div class="dhx_cal_prev_button">&nbsp;</div>
      <div class="dhx_cal_next_button">&nbsp;</div>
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
  </div>











  <!--  <div></div>-->

</template>

<script>

  import '../../../../public/codebase/dhtmlxscheduler_material.css'
  import '../../../../public/codebase/dhtmlxscheduler.js'
  import '../../../../public/codebase/dhtmlxscheduler.css'
  import'../../../../public/codebase/locale/locale_cn'
  import '../../../../public/codebase/ext/dhtmlxscheduler_timeline.js'

  //import {randomUUID} from "@/utils/util.js"
  // import * as gantt from '@tinymce/tinymce-vue/lib/cjs/ScriptLoader'

  export default {
    name: 'classRoomView',

    data() {
      return {
        id:'',
        shipViewFlag:[],
        equipmentViewFlag:[],
        dis:false

      }
    },

    computed:{

    },
    created(){

      function randomRangeId(){
        var returnStr = "",
                charStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for(var i=0; i<10; i++){
          var index = Math.round(Math.random() * (charStr.length-1));
          returnStr += charStr.substring(index,index+1);
        }
        return returnStr;
      }
      this.id = randomRangeId()
      console.log(id)
    },
    mounted: function() {
    },
    methods: {

      sheduleInit() {
        scheduler.clearAll()
        scheduler.init(this.id,new Date(2018,0,1),"week");
        // scheduler.load("../common/events.json");
        scheduler.locale.labels.timeline_tab = "Timeline";
        scheduler.locale.labels.section_custom = "Section";
        scheduler.config.details_on_create = true;
        scheduler.config.details_on_dblclick = true;
        //===============
        //Configuration
        //===============
        var sections = [{"label":"料场","key":"1298796684160487426"},{"label":"预处理厂房","key":"1298796684160487427"},{"label":"理料间","key":"1298796684160487428"},{"label":"加工厂房","key":"1298796684160487429"},{"label":"加工厂房","key":"1298796684160487430"},{"label":"加工厂房","key":"1298796684160487431"},{"label":"加工厂房","key":"1298796684168876034"},{"label":"加工厂房","key":"1298796684168876035"},{"label":"加工厂房","key":"1298796684168876036"},{"label":"加工厂房","key":"1298796684168876037"},{"label":"加工厂房","key":"1298796684168876038"},{"label":"加工厂房","key":"1298796684168876039"},{"label":"其他","key":"1298796684168876040"}]

        switch(this.indexId) {
          case "3":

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


        //===============
        //Data loading
        //===============
        scheduler.config.lightbox.sections = [
          { name: "description", height: 50, map_to: "text", type: "textarea", focus: true },
          { name: "custom", height: 30, type: "select", options: sections, map_to: "section_id" },
          { name: "time", height: 72, type: "time", map_to: "auto" }
        ];

        scheduler.init(this.id, new Date(2020, 7, 29), "timeline");
        scheduler.parse([{"duration":"3","end_date":"2020-08-28T07:38:54.000Z","WORKTEAMID":"1298806526740746241","parent":"4559dcb6-3bba-4e19-81d6-93cf5233e8b8","section_id":"1298796684160487426","WORKEQUIPMENTID":"1296335941859221506","WORKSHOPID":"1298796684160487426","idflag":"GX007","id":"ec48de0c-3006-4ad4-a208-1eeeff40762b","text":"2002001切割","order":"2002001","start_date":"2020-08-27T07:38:47.000Z","_timed":false,"_inner":false,"_sorder":1,"_count":2},{"duration":"10","end_date":"2020-08-28T07:38:54.000Z","WORKTEAMID":"1298806526740746241","section_id":"1298796684160487426","WORKEQUIPMENTID":"1296335941859221506","WORKSHOPID":"1298796684160487426","idflag":"GX006","id":"4559dcb6-3bba-4e19-81d6-93cf5233e8b8","text":"2002001切割","order":"2002001","start_date":"2020-08-27T07:38:47.000Z","_timed":false,"_inner":true,"_sorder":0,"_count":2},{"duration":"4","end_date":"2020-08-29T08:53:48.000Z","WORKTEAMID":"1298806869373440001","parent":"4559dcb6-3bba-4e19-81d6-93cf5233e8b8","section_id":"1298796684160487427","WORKEQUIPMENTID":"1296335941875998722","WORKSHOPID":"1298796684160487427","idflag":"GX008","id":"f9cf66b6-cf97-45f9-bb64-3c5d80a7e080","text":"2002000整型","order":"2002000","start_date":"2020-08-28T07:38:54.000Z","_timed":false},{"duration":"4","end_date":"2020-08-29T08:53:48.000Z","WORKTEAMID":"1298806869373440001","parent":"4559dcb6-3bba-4e19-81d6-93cf5233e8b8","section_id":"1298796684160487427","WORKEQUIPMENTID":"1296335941875998722","WORKSHOPID":"1298796684160487427","idflag":"GX009","id":"f9cf66b6-cf97-45f9-bb64-3c5d80a7e080","text":"2002000整型","order":"2002000","start_date":"2020-08-28T07:38:54.000Z","_timed":false,"_inner":false,"_sorder":0,"_count":1}])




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
