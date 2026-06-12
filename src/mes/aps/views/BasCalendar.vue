<template>
  <el-container>
    <el-header  class="option">
      <div >



        <select    v-on:change="indexSelect01"  v-model="indexId">
          <option  v-bind:value="item.teamNo"    v-for="item in select01" :key="item.id" >{{item.teamName}}
          </option>
          <!---->
        </select>

        <!-- 二级菜单
        <select  v-on:change="indexSelect02" v-model="employeeName">
          <option value="尚未选择">选择员工名字</option>
          <option  v-bind:value="k.name"  v-for="k in select02" :key="k.id" >{{k.name}}
            </option>
            </select> -->
      </div>
    </el-header>
    <el-main>
      <el-calendar  v-model="currentDates"  id="calendar" >
        <template
          slot="dateCell"
          slot-scope="{date, data}"
          v-bind="date"
        >
          <div  class="calendar-day"  >
            {{  data.day.split('-').slice(2).join('-')  }}
            <div  v-for="item in workDeptData" :key="item.id"  >
              <div  v-if="item.workDate===(data.day)"   >
                <div v-if="date.getDay() =='06'|| date.getDay() =='0' " >
                  <div v-if="item.workAddStatus=='1' ">
                    <p class="li-01"> 加班 </p>
                  </div>
                </div>
                <div v-if="item.workAddStatus=='2' ">
                  <p class="li-01"> 休假 </p>
                </div>
              </div>
            </div>

          </div>



          <div v-for="item in festivals" :key="item.id">
            <div v-if="(item.months).indexOf(data.day.split('-').slice(1)[0])!=-1"  >

              <div v-if="(item.days).indexOf(data.day.split('-').slice(2).join('-'))!=-1">
                <div class="font-02" >{{item.name}}</div>
                <div v-if="item.workAddStatus=='2' ">
                  <p class="font-03"> 休假 </p>
                </div>
              </div>
          </div>
        </div>

        </template>
      </el-calendar>
      <relax  @onSubmit="loadCalendarData()" ref="edit">   </relax>
    </el-main>

  </el-container>
</template>

<script>


  import relax from './relax'


  export default {
    components: {relax},
    mounted () {
      this.loadData()
    this.loadCalendarData()
    //
    //
    //
    this.$nextTick(() => {
        this.addDocum()
       let NextBtn = document.querySelector('.el-calendar__button-group .el-button-group>button:nth-child(3)')
       NextBtn.addEventListener('click', () => {
           this.addDocum()
       }
      )
        let PrevBtn = document.querySelector('.el-calendar__button-group .el-button-group>button:nth-child(1)')
       PrevBtn.addEventListener('click', () => {
         this.addDocum()
       }

        )
      let NowBtn = document.querySelector('.el-calendar__button-group .el-button-group>button:nth-child(2)')
      NowBtn.addEventListener('click', () => {
          this.addDocum()
         }
    //
       )
    }
   )
   let Btn = document.querySelectorAll('.el-calendar-table  td')
    // // 为单元格添加click事件
   for (var i = 0; i < Btn.length; i++) {
       Btn[i].addEventListener('click', () => {
    //       // 添加组件
          this.$refs.edit.dialogFormVisible = true
          this.addDocum()
        // if(this.currentDates>new Date()){
      let month=this.currentDates.getMonth() + 1
     let date=this.currentDates.getDate()
  if(month<"10")
    {
     month="0"+month
     }
    if(date<"10")
     {
           date="0"+date
     }

        for (let i=0;i<this.workDeptData.length;i++) {
       if (this.workDeptData[i].workDate === this.currentDates.getFullYear()+"-"+(month)+"-"+date) {
        this.id=  this.workDeptData[i].id
        this.status= this.workDeptData[i].workAddStatus
         this.comments=this.workDeptData[i].comments
          break
     }
    else {
        this.id=""
         this.status="0"
          this.comments=''
        }

     }
       this.$refs.edit.date=  month+"月"+date+"号"
       this.$refs.edit.form = {
          id      :this.id,
          workteamNo: this.indexId,
        workAddStatus:this.status,
             workDate: this.currentDates,
         comments:this.comments
          }
     }
     )
     }
  },
    // watch: {
    // },

    methods: {
      getQueryParams() {
        //获取查询条件
        let sqp = {}
        if(this.superQueryParams){
          sqp['superQueryParams']=encodeURI(this.superQueryParams)
        }
        var param = Object.assign(sqp, this.queryParam, this.isorter ,this.filters);
        param.pageNo = this.ipagination.current;
        param.pageSize = this.ipagination.pageSize;
        return filterObj(param);
      },
      getQueryParams2( ) {
        //获取查询条件

        let No= this.indexId.toString()
        let sqp = {workteamNo:No}
        if(this.superQueryParams){
          sqp['superQueryParams']=encodeURI(this.superQueryParams)
        }
        var param = Object.assign(sqp, this.queryParam, this.isorter ,this.filters);
        param.pageNo = this.ipagination.current;
        param.pageSize = this.ipagination.pageSize;
        return filterObj(param);
      },
      loadCalendarData()
      {
      let No= this.indexId.toString();
         this.appHttp({
         url: this.appHttp.adornAppUrl('basCalendar/listByWorkTeamNo'),
           method: 'get',
           params: this.appHttp.adornParams({
             // 'current': this.current,
             sqp:No
           })
  }).then(({data}) => {
           console.log(data)
           this.workDeptData = data;
  })




      },
      loadData(arg){

        this.appHttp({
          url: this.appHttp.adornAppUrl('basCalendar/listTeam'),
          method: 'get',
        }).then(({data}) => {

          this.select01 =data
        })





      },
      indexSelect01 () {

        this.loadCalendarData()

      },
      // 增加周六周末css
      addDocum: function() {
        for (var i = 0; i <= 5; i++) {
          document.querySelectorAll('.el-calendar-table  td')[6 + 7 * i].classList.add('li-00')
          document.querySelectorAll('.el-calendar-table  td')[5 + 7 * i].classList.add('li-00')
        }
      }

    },

    data () {
      return {
        comments:'',
        test:{},
        id:"",
        param:{},
        queryParam: {},
        queryParam2: {},
        ipagination:{
          current: 1,
          pageSize: 15,
          pageSizeOptions: ['10', '20', '30'],

        },
        status:"",
        dataSource: "",
        url: {
          list: "/work/apsWorkteam/list",
          listCalendar:"/aps/basCalendar/listByWorkTeamNo"
        },
        employeeDeptName: '',
        workteamNo:"",
        select01: [], // 获取的一级数组数据
        select02: [], // 获取的二级数组数据
        select03: [], // 获取的二级数组数据
        indexId: 'P30600', // 定义分类一的默认值
        employeeName: '尚未选择',
        indexNum: 0, // 定义一级菜单的下标
        currentDates: '',
        workDeptData: [

        ],
        CalendarYear: '',

        festivals: [
          { months: ['01'], days: ['01'], name: '元旦节',workAddStatus:"2" },
          { months: ['02'], days: ['14'], name: '情人节',workAddStatus:"0" },
          { months: ['03'], days: ['12'], name: '植树节',workAddStatus:"0"},
          { months: ['04'], days: ['01'], name: '愚人节' ,workAddStatus:"0"},
          { months: ['04'], days: ['04'], name: '清明节',workAddStatus:"0" },
          { months: ['05'], days: ['01'], name: '劳动节' ,workAddStatus:"0"},
          { months: ['06'], days: ['01'], name: '儿童节' ,workAddStatus:"0"},
          { months: ['07'], days: ['01'], name: '共产党诞生日' ,workAddStatus:"0"},
          { months: ['08'], days: ['01'], name: '建军节',workAddStatus:"0"},
          { months: ['10'], days: ['01'], name: '国庆节',workAddStatus:"0" },
          { months: ['10'], days: ['05'], name: '教师节',workAddStatus:"0" },
          { months: ['10'], days: ['31'], name: '万圣节',workAddStatus:"0" },
          { months: ['12'], days: ['25'], name: '圣诞节' ,workAddStatus:"0"}

        ]

      }
    }
  }

</script>

<style>
  .option{
    /*用div的样式代替select的样式*/
    margin:0px 5px 15px 0px;
    width: 140px;
    height: 40px;
    /*border-radius: 5px;*/
    /*盒子阴影修饰作用,自己随意*/
    position: relative;
  }
  .el-calendar-table td.is-selected {
    background-color: rgb(253, 226, 226);
  }

  .li-00{
    background: rgb(12, 147, 148) !important;
    color: #000;
  }
  .li-01{
    color: rgb(119, 29, 57);
  }

  .font-01{
    color: #F8A535;
    font-size: 15px;
    margin-top: 15px;
  }
  .font-02{
    text-align: center;
    font-size: 15px;
    margin-top: 5px;
  }
  .font-03{
    color: #F8A535;
    text-align: right;
    font-size: 15px;
    margin-top: 1px;
  }
  .el-header{
    width: 35%;
  }
  .calendar-day{
    text-align: center;
    line-height: 30px;
    font-size: 12px;
  }
</style>
