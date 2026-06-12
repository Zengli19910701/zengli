<template>
      <div class="app-container">
          <el-container>
                  <el-aside width="150px">
                    <el-radio-group v-model="selecteddep" class="x-fillitem el-group-list" @change="ondepSelected">        
                              <el-radio-button
                                    v-for="va in deplist"
                                    :key="va.value"
                                    :label="va.value"
                              >{{va.label}}</el-radio-button>                                              
                        </el-radio-group>
                  </el-aside>
                  <el-aside width="150px">
                    <el-radio-group v-model="selectedcalendarType" class="x-fillitem el-group-list" @change="oncalendartypeSelected">        
                              <el-radio-button
                                    v-for="dict in mes_calendar_type"
                                    :key="dict.value"
                                    :label="dict.value"
                              >{{dict.label}}</el-radio-button>                                              
                        </el-radio-group>
                  </el-aside>
                 <el-aside width="150px">
                        <el-radio-group v-model="selectedType" class="x-fillitem el-group-list" @change="onSelected">        
                              <el-radio-button
                                    v-for="item in teamList"
                                    :key="item.teamId"
                                    :label="item.teamId"
                              >{{item.teamName}}</el-radio-button>                                              
                        </el-radio-group>
                  </el-aside>
                  <el-main>
                        <el-calendar v-loading="loading" v-model="date">
                              <template slot="dateCell" slot-scope="{date, data }">
                              <div>
                                    <el-row>
                                          <el-col :span="6">
                                                <div class="solar">                    
                                                      {{ data.day.split('-')[2] }}
                                                </div>
                                          </el-col>
                                          <el-col :span="12">
                                                <div class="lunar" :class="{ festival : isFestival(date, data) }">{{ solarDate2lunar(data.day) }}</div>
                                          </el-col>
                                          <el-col :span="6">
                                                <el-tag v-if="holidayList.indexOf(data.day) ==-1" effect="dark"  @click="OnClick(data.day)">班</el-tag>
                                                <el-tag v-else effect="dark" type="success"  @click="OnClick(data.day)">休</el-tag>
                                          </el-col>
                                    </el-row>
                                    <el-row v-for="calendarDay in calendarDayList " :key="calendarDay.theDay">
                                          <el-col :span="24" v-if="calendarDay.theDay == data.day">
                                          <!-- <el-col :span="24" v-if="calendarDay.theDay == data.day && holidayList.indexOf(data.day) ==-1"> -->
                                                <!-- <div v-for="teamShift in calendarDay.teamShifts" :key="teamShift.orderNum" class="grid-content">
                                                      <el-button v-if="teamShift.orderNum == 1" type="success" icon="el-icon-sunrise" @click="resetQuery">{{ teamShift.teamName }}</el-button>
                                                      <el-button v-if="teamShift.orderNum ==2 && calendarDay.shiftType=='SHIFT_THREE'" type="warning" icon="el-icon-sunny" @click="resetQuery">{{ teamShift.teamName }}</el-button>
                                                      <el-button v-if="teamShift.orderNum ==2 && calendarDay.shiftType=='SHIFT_TWO'"   type="info"    icon="el-icon-moon" @click="resetQuery">{{ teamShift.teamName }}</el-button>
                                                      <el-button v-if="teamShift.orderNum ==3 && calendarDay.shiftType=='SHIFT_THREE'" type="info"    icon="el-icon-moon" @click="resetQuery">{{ teamShift.teamName }}</el-button>
                                                </div>  -->
                                                      <div v-for="teamShift in calendarDay.teamShifts" :key="teamShift.orderNum" class="grid-content" @contextmenu.prevent="onRightClick(teamShift.recordId)">
                                                      <el-button v-if="teamShift.orderNum == 1" type="success" icon="el-icon-sunrise" @click="resetQuery(teamShift.recordId)" 
                                                                 @click.right="onRightClick()">{{ teamShift.teamName }}</el-button>
                                                      <el-button v-if="teamShift.orderNum ==2 && calendarDay.shiftType=='SHIFT_THREE'" type="warning" icon="el-icon-sunny" 
                                                                 @click="resetQuery(teamShift.recordId)" @click.right="onRightClick(teamShift.recordId)">{{ teamShift.teamName }}</el-button>
                                                      <el-button v-if="teamShift.orderNum ==2 && calendarDay.shiftType=='SHIFT_TWO'"   type="info"    icon="el-icon-moon" 
                                                                 @click="resetQuery(teamShift.recordId)" @click.right="onRightClick(teamShift.recordId)">{{ teamShift.teamName }}</el-button>
                                                      <el-button v-if="teamShift.orderNum ==3 && calendarDay.shiftType=='SHIFT_THREE'" type="info"    icon="el-icon-moon" 
                                                                 @click="resetQuery(teamShift.recordId)" @click.right="onRightClick(teamShift.recordId)">{{ teamShift.teamName }}</el-button>
                                                      </div> 
                                          </el-col>
                                    </el-row>
                              </div>                
                              </template>
                        </el-calendar>
                  </el-main>
          </el-container>
                   <!-- 添加或修改节假日设置对话框 -->
         <el-dialog :title="title" :visible.sync="deopen" width="500px" append-to-body>
            <el-form ref="deform" :model="deform" :rules="rules" label-width="80px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="日期" prop="theDay">
                            <el-input v-model="deform.theDay" readonly="readonly"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="类型" prop="holidayType">
                            <el-radio-group v-model="deform.holidayType">
                                <el-radio label="HOLIDAY">假</el-radio>
                                <el-radio label="WORKDAY">班</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="desubmitForm">确 定</el-button>
                <el-button @click="decancel">取 消</el-button>
            </div>
        </el-dialog>
              <!-- 添加或修改排班计划对话框 -->
    <el-dialog :title="title"  :visible.sync="open" width="960px" append-to-body>
      <el-tabs type="border-card" v-if="form.planId != null">
        <el-tab-pane label="班次">
          <Shift ref="shiftTab" :planId="form.planId" :optType="optType" :teamShiftId="form.teamShiftId"></Shift>
        </el-tab-pane>
      </el-tabs>
      <div slot="footer" class="dialog-footer">
        <!-- <el-button type="primary" @click="cancel" v-if="optType =='view' || form.status !='PREPARE'">返回</el-button>
        <el-button type="primary" @click="submitForm" v-if="form.status =='PREPARE' && optType !='view' ">确 定</el-button>
        <el-button type="success" @click="handleFinish" v-if="form.status =='PREPARE' && optType !='view'  && form.planId !=null">完成</el-button> -->
        <el-button @click="cancel">返 回</el-button>
      </div>
    </el-dialog>
      <ApsShiftTempSelect ref="apsShiftTempSelect" @onSelected="onapsShiftTempSelected"></ApsShiftTempSelect>   
      </div>
</template>

<script>
import { listAllTeam  } from "@/api/mes/cal/team";
import { listCalholiday } from "@/api/mes/cal/calholiday";
import { listCalendars } from "@/api/mes/cal/calendar";
import calendar from '@/utils/calendar';
import Shift from "./shift";
import ApsShiftTempSelect from "./apsShiftTempSelect.vue"
export default {
      name: 'TeamView',     
      // dicts:['mes_calendar_type'], 
      components: {
      Shift,
      ApsShiftTempSelect
  },
      data(){
            return {
                  deopen: false,
                  // 遮罩层
                  loading: true,
                  date: new Date(),
                  teamList: [], //所有的班组
                  holidayList:[],//假日
                  workdayList:[],//工作日
                  mes_calendar_type:[],
                  deplist:[],
                   selectedcalendarType:null,
                  selectedType:null,
                  calendarDayList:[
                  ],
                  teamShiftQueryParams: {
                        queryType:'TEAM'
                  },
                  calteamqueryParams:{
                         calendarType:null,
                  },
                  queryParams: {
                        theDay: null,
                        holidayType: null,
                        startTime: null,
                        endTime: null,
                  },       
                  calteamshiftqueryParams: {
                        recordId: null,
                        planId: null,
                        attr1: null,
                        attr2: null,
                  },       
                  // 弹出层标题
                  title: "",
                  // 是否显示弹出层
                  open: false,
                  optType: undefined,
                  // 表单参数
                  form: {},
                  deform : {},    
                  teamShiftslist:[],   
                  // 表单校验
                  rules: {
                        holidayType: [
                        { required: true, message: "请选择类型", trigger: "blur" }
                        ],
                  },        
            }
      },
      watch:{
            date:{
                  handler(newVal,oldVal){
                        console.log(newVal.getFullYear()+'-'+(newVal.getMonth()+1)+'-'+newVal.getDate());
                        this.teamShiftQueryParams.date = newVal.getFullYear()+'-'+(newVal.getMonth()+1)+'-'+newVal.getDate();         
                        this.loading = true;         
                        // listCalendars(this.teamShiftQueryParams)
                        this.appHttp({
                        url: this.appHttp.adornAppUrl('/mes/cal/calendar/list'),
                        method: 'get',
                        params: this.teamShiftQueryParams
                        }).then(response =>{
                              this.calendarDayList = response.data.list;
                              this.loading = false;
                        });
                  }
            }
      },
      created() {
            //查询部门
            this.querydepList();
            //查询工作中心
            this.queryCalendarTypeList();
            this.getList();
            this.getTeams();
      },
      methods:{
      ondepSelected(depType){
                  // alert("请将信息填写完整"+depType);
                  this.loading = true;   
                  this.calteamqueryParams.calendarType = depType;
                  // let that = this;  
                   this.mes_calendar_type=[];   
                   this.teamList=[];
                  // this.teamShiftQueryParams.date = this.date;                  
                  // listCalendars(this.teamShiftQueryParams). 
                 this.appHttp({
                  url: this.appHttp.adornAppUrl('/mes/cal/shift/queryCalendarTypeListByDep'),
                  method: 'get',
                  params:this.calteamqueryParams
                  }).then(response =>{
                              response.data.list.forEach(calendarType => {
                              this.mes_calendar_type.push({value:calendarType.WCNAME,label:calendarType.WCNAME})
                        }); 
                  });
                  this.loading = false;
            },
        oncalendartypeSelected(calType){
                  // alert("请将信息填写完整"+calType);
                  this.loading = true;   
                  this.calteamqueryParams.calendarType = calType;
                  // this.teamShiftQueryParams.date = this.date;                  
                  // listCalendars(this.teamShiftQueryParams).
                 this.appHttp({
                  url: this.appHttp.adornAppUrl('/mes/cal/team/listBycalType'),
                  method: 'get',
                  params:this.calteamqueryParams
                  }).then(response =>{
                        this.teamList = response.data.list;
                  });
                  this.loading = false;
            },
            querydepList() {
                  let that = this;         
                  // listCalholiday(this.queryParams).
                  this.appHttp({
                  url: this.appHttp.adornAppUrl('/mes/cal/shift/querydepList'),
                  method: 'get',
                  }).then(response => {
                  if(response.data !=null){
                        response.data.list.forEach(calendarType => {
                              that.deplist.push({value:calendarType.CODE,label:calendarType.NAME})
                              // if(theDay.holidayType =='HOLIDAY'){
                              // that.holidayList.push(theDay.theDay);
                              // }else{
                              // that.workdayList.push(theDay.theDay);
                              // }
                        });                    
                        this.loading = false;
                  }
                  });
            },
            queryCalendarTypeList() {
                  let that = this;    
                  that.mes_calendar_type=[];     
                  // listCalholiday(this.queryParams).
                  this.appHttp({
                  url: this.appHttp.adornAppUrl('/mes/cal/shift/queryCalendarTypeList'),
                  method: 'get',
                  }).then(response => {
                  if(response.data !=null){
                        response.data.list.forEach(calendarType => {
                              that.mes_calendar_type.push({value:calendarType,label:calendarType})
                              // if(theDay.holidayType =='HOLIDAY'){
                              // that.holidayList.push(theDay.theDay);
                              // }else{
                              // that.workdayList.push(theDay.theDay);
                              // }
                        });                    
                        this.loading = false;
                  }
                  });
            },
            getTeams(){
                  // listAllTeam().
                  this.appHttp({
                  url: this.appHttp.adornAppUrl('/mes/cal/team/listAll'),
                  method: 'get',
                  // params: this.queryParams
                  }).then(response =>{
                        this.teamList = response.data.list;
                  });
            },
            /** 查询节假日设置列表 */
            getList() {
                  this.loading = true;   
                  this.holidayList =[];
                  this.workdayList =[];
                  let that = this;         
                  // listCalholiday(this.queryParams).
                  this.appHttp({
                  url: this.appHttp.adornAppUrl('/mes/cal/calholiday/list'),
                  method: 'get',
                  params: this.queryParams
                  }).then(response => {
                  if(response.data !=null){
                        response.data.list.forEach(theDay => {
                              if(theDay.holidayType =='HOLIDAY'){
                              that.holidayList.push(theDay.theDay);
                              }else{
                              that.workdayList.push(theDay.theDay);
                              }
                        });                    
                        this.loading = false;
                  }
                  });
            },
            //点击班组类型
            onSelected(teamId){
                  this.loading = true;   
                  this.teamShiftQueryParams.teamId = teamId;
                  // this.teamShiftQueryParams.date = this.date;
                  // listCalendars(this.teamShiftQueryParams)                        
                  this.appHttp({
                        url: this.appHttp.adornAppUrl('/mes/cal/calendar/list'),
                        method: 'get',
                        params: this.teamShiftQueryParams
                        }).then(response =>{
                        this.calendarDayList = response.data.list;
                        this.loading = false;
                  });
            },
            isFestival(slotDate, slotData) {
                  let solarDayArr = slotData.day.split('-');
                  let lunarDay = calendar.solar2lunar(solarDayArr[0], solarDayArr[1], solarDayArr[2])
      
                  // 公历节日\农历节日\农历节气
                  let festAndTerm = [];
                  festAndTerm.push(lunarDay.festival == null ? '' : ' ' + lunarDay.festival)
                  festAndTerm.push(lunarDay.lunarFestival == null ? '' : '' + lunarDay.lunarFestival)
                  festAndTerm.push(lunarDay.Term == null ? '' : '' + lunarDay.Term)
                  festAndTerm = festAndTerm.join('')
      
                  return festAndTerm != ''
            },
            solarDate2lunar(solarDate) {
                  var solar = solarDate.split('-')
                  var lunar = calendar.solar2lunar(solar[0], solar[1], solar[2])       
                  
                  let lunarMD = lunar.IMonthCn + lunar.IDayCn;
                  // 公历节日\农历节日\农历节气
                  let festAndTerm = [];
                  festAndTerm.push(lunar.festival == null ? '' : ' ' + lunar.festival)
                  festAndTerm.push(lunar.lunarFestival == null ? '' : '' + lunar.lunarFestival)
                  festAndTerm.push(lunar.Term == null ? '' : '' + lunar.Term)
                  festAndTerm = festAndTerm.join('')
      
                  return festAndTerm == '' ? lunarMD : festAndTerm
                  
            },
            // resetQuery() {
            //       this.messageBox && this.messageBox.close();
            //      this.messageBox = this.$message({
            //         message: '123',
            //         type: 'success',
            //         duration: 1500
            //       });
            //       // this.resetForm("queryForm");
            //       // this.handleQuery();
            //      },
               //查询出勤模板
               resetQuery(teamShiftId) {
                  this.open = true;
                  this.title = "修改排班计划";
                  this.optType = "edit";
                  this.form.planId='1694256129443864578';
                  this.form.status =='PREPARE'
                  this.form.teamShiftId=teamShiftId;
                  
            },
            onRightClick(recordId){
                  this.calteamshiftqueryParams.recordId=recordId;
                  this.$refs.apsShiftTempSelect.showFlag = true;
            },
            //修改"班" "假" 模式转换
            OnClick(val){
                  this.teamShiftslist=[]
                  this.deform.theDay=val
                  this.deopen = true;
                  let result = this.calendarDayList.filter((item) => {
                               return item.theDay == val;
                                                  });
                 result[0].teamShifts.forEach((item) => {this.teamShiftslist.push(item.recordId)});
                  // console.log(result[0].teamShifts); //[3, 4, 5, 6]
                  // this.messageBox = this.$message.error('请选择一条数据!'+result[0].teamShifts)
            },
            desubmitForm(){
            this.$refs["deform"].validate(valid => {
                  if (valid) {   
                        this.appHttp({
                        url: this.appHttp.adornAppUrl('/mes/cal/calteamholiday/updateCalTeamHoliday'),
                        method: 'post',
                        params: this.appHttp.adornParams({
                              'teamShiftslist': JSON.stringify(this.teamShiftslist),
                              'theDay': this.deform.theDay,
                              'holidayType':this.deform.holidayType,
                              'teamId':this.teamShiftQueryParams.teamId
                      })
                  }).then(response => {
                  this.messageBox && this.messageBox.close();
                  this.messageBox = this.$message({
                        message: response.data.msg,
                        type: 'success',
                        duration: 1500
                        });
                        
                        this.deopen = false;
                        this.onSelected(this.teamShiftQueryParams.teamId);
                        });
                  }
            });
            },
            reset() {
                  this.form = {
                  planId: null,
                  planCode: null,
                  planName: null,
                  calendarType:null,
                  startDate: null,
                  endDate: null,
                  shiftType: 'SHIFT_TWO',
                  shiftMethod: 'MONTH',
                  shiftCount: 1,
                  status: "PREPARE",
                  remark: null,
                  attr1: null,
                  attr2: null,
                  attr3: null,
                  attr4: null,
                  createBy: null,
                  createTime: null,
                  updateBy: null,
                  updateTime: null,
                  teamShiftId:null
                  };
                  // this.resetForm("form");
                  },

                     // 取消按钮
                     cancel() {
                  this.open = false;
                  this.reset();
            },
            decancel() {
                  this.deopen = false;
                  this.reset();
            },
            onapsShiftTempSelected(rows){
            rows.forEach(team => {
                // this.form.teamId = team.id;
                  //  this.$set(this.calteamshiftqueryParams, 'recordId', this.form.teamShiftId);
                   this.$set(this.calteamshiftqueryParams, 'attr1', team.id);
            this.appHttp({
              url: this.appHttp.adornAppUrl('/mes/cal/calplan/updateCalTeamShift'),
              method: 'put',
              params: this.appHttp.adornParams({
                  'RecordId': this.calteamshiftqueryParams.recordId,
                  'Attr1': this.calteamshiftqueryParams.attr1,
                 })
           }).then(response => {
              this.messageBox && this.messageBox.close();
                 this.messageBox = this.$message({
                    message: response.data.instance,
                    type: 'success',
                    duration: 1500
                  });
              this.$refs.apsShiftTempSelect.showFlag = false;
              this.getList();
            //   this.formLoading = false;
            },err =>{
            //   this.formLoading = false;
            });

            });

            this.messageBox && this.messageBox.close();
                 this.messageBox = this.$message({
                    message:'55666',
                    type: 'success',
                    duration: 1500
                  });
        },
      }
}
</script>
<style>
      .grid-content{
            padding: 5px 0;
      }

      .el-group-list.el-radio-group{
            display: flex;
            flex-direction: column;
            align-items:stretch;
      }

      .el-group-list.el-radio-group .el-radio-button:first-child .el-radio-button__inner,
      .el-group-list.el-radio-group .el-radio-button:last-child .el-radio-button__inner,
      .el-group-list.el-radio-group  .el-radio-button:first-child .el-radio-button__inner,
      .el-group-list.el-radio-group .el-radio-button__inner
      {
            border-radius: 0px !important;
            border: none !important;
      }

      .el-group-list.el-radio-group .el-radio-button{
            border-bottom: 1px solid #F7F7F7 !important;
      }

      .el-group-list.el-radio-group{
            border: 1px solid #dcdfe6;
      }

      .el-group-list.el-radio-group > label > span{
            width: 100%;
            text-align: left;
            padding-left: 20px;
      }
      /**本月周末设置为红色*/
      .el-calendar-table .current:nth-last-child(-n+2) .solar {
            color: red;
            font-size: small;
      }
      /**本月农历设置为灰色*/
      .el-calendar-table .current .lunar {
            color: #606266;
            font-size: small;
      }
      /**本月农历节日设置为红色*/
      .el-calendar-table .current .lunar.festival {
            color: green;
            font-size: small;
      }
      /**节假日背景设置为绿色 */
      .el-calendar-table .holiday {
            background-color: #88E325;
      }
</style>