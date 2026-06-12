<template>
  
    <!-- <div id="building1" style="width: 1840px; height: 1080px"> -->
    <div id="building424">

       <!-- 界面最顶部名称显示  -->
      <div id="head424a">
      </div>

       <!-- 界面第二层船舶信息显示  -->
      <div id="head424b">
        <span style="color: white;font-size: 24px;position: relative; left: 18%;top: 20%;font-weight:normal">
          船舶名称：宁化424
        </span>
        <span style="color: white;font-size: 24px;position: relative; left: 28%;top: 20%;font-weight:normal">
          MMSI:413358930
        </span>
        <span style="color: white;font-size: 24px;position: relative; left: 38%;top: 20%;font-weight:normal">
          船  长:105m
        </span>
        <span style="color: white;font-size: 24px;position: relative; left: 48%;top: 20%;font-weight:normal">
          船  宽：17m 
        </span>
      </div>

      <!-- 界面货舱状态点位名称及点位实时数据显示  -->
     <div id="containHCKJ424">
        <!-- COT1P高位/高高位报警状态 -->
        <div id="COT1PH" :style="{background:'url('+url1PH+')no-repeat center/contain'}">      
        </div>
        <div id="COT1PHH" :style="{background:'url('+url1PHH+')no-repeat center/contain'}">      
        </div>
        <!-- COT2P高位/高高位报警状态 -->
        <div id="COT2PH" :style="{background:'url('+url2PH+')no-repeat center/contain'}">      
        </div>
        <div id="COT2PHH" :style="{background:'url('+url2PHH+')no-repeat center/contain'}">      
        </div>
        <!-- COT3P高位/高高位报警状态 -->
        <div id="COT3PH" :style="{background:'url('+url3PH+')no-repeat center/contain'}">      
        </div>
        <div id="COT3PHH" :style="{background:'url('+url3PHH+')no-repeat center/contain'}">      
        </div>
        <!-- COT4P高位/高高位报警状态 -->
        <div id="COT4PH" :style="{background:'url('+url4PH+')no-repeat center/contain'}">      
        </div>
        <div id="COT4PHH" :style="{background:'url('+url4PHH+')no-repeat center/contain'}">      
        </div>
        <!-- COT5P高位/高高位报警状态 -->
        <div id="COT5PH" :style="{background:'url('+url5PH+')no-repeat center/contain'}">      
        </div>
        <div id="COT5PHH" :style="{background:'url('+url5PHH+')no-repeat center/contain'}">      
        </div>
        <!-- SLOPP高位/高高位报警状态 -->
        <div id="SLOPPH" :style="{background:'url('+urlSLOPPH+')no-repeat center/contain'}">      
        </div>
        <div id="SLOPPHH" :style="{background:'url('+urlSLOPPHH+')no-repeat center/contain'}">      
        </div>
        <!-- COT1S高位/高高位报警状态 -->
        <div id="COT1SH" :style="{background:'url('+url1SH+')no-repeat center/contain'}">      
        </div>
        <div id="COT1SHH" :style="{background:'url('+url1SHH+')no-repeat center/contain'}">      
        </div>
        <!-- COT2S高位/高高位报警状态 -->
        <div id="COT2SH" :style="{background:'url('+url2SH+')no-repeat center/contain'}">      
        </div>
        <div id="COT2SHH" :style="{background:'url('+url2SHH+')no-repeat center/contain'}">      
        </div>
        <!-- COT3S高位/高高位报警状态 -->
        <div id="COT3SH" :style="{background:'url('+url3SH+')no-repeat center/contain'}">      
        </div>
        <div id="COT3SHH" :style="{background:'url('+url3SHH+')no-repeat center/contain'}">      
        </div>
        <!-- COT4S高位/高高位报警状态 -->
        <div id="COT4SH" :style="{background:'url('+url4SH+')no-repeat center/contain'}">      
        </div>
        <div id="COT4SHH" :style="{background:'url('+url4SHH+')no-repeat center/contain'}">      
        </div>
        <!-- COT5S高位/高高位报警状态 -->
        <div id="COT5SH" :style="{background:'url('+url5SH+')no-repeat center/contain'}">      
        </div>
        <div id="COT5SHH" :style="{background:'url('+url5SHH+')no-repeat center/contain'}">      
        </div>
        <!-- SLOPS高位/高高位报警状态 -->
        <div id="SLOPSH" :style="{background:'url('+urlSLOPSH+')no-repeat center/contain'}">      
        </div>
        <div id="SLOPSHH" :style="{background:'url('+urlSLOPSHH+')no-repeat center/contain'}">      
        </div>
        <h2 style="color: white;font-size: 24px;position: relative; left: 1390px;top: -535px;"> {{dataForm.COT1PLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1390px;top: -515px;"> {{dataForm.COT1PTempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1390px;top: -490px;"> {{dataForm.COT1PTempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1390px;top: -470px;"> {{dataForm.COT1PPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 1140px;top: -645px;"> {{dataForm.COT2PLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1140px;top: -625px;"> {{dataForm.COT2PTempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1140px;top: -600px;"> {{dataForm.COT2PTempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1140px;top: -580px;"> {{dataForm.COT2PPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 890px;top: -760px;"> {{dataForm.COT3PLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 890px;top: -740px;"> {{dataForm.COT3PTempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 890px;top: -715px;"> {{dataForm.COT3PTempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 890px;top: -692px;"> {{dataForm.COT3PPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 640px;top: -870px;"> {{dataForm.COT4PLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 640px;top: -850px;"> {{dataForm.COT4PTempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 640px;top: -825px;"> {{dataForm.COT4PTempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 640px;top: -802px;"> {{dataForm.COT4PPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 390px;top: -980px;"> {{dataForm.COT5PLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 390px;top: -960px;"> {{dataForm.COT5PTempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 390px;top: -935px;"> {{dataForm.COT5PTempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 390px;top: -915px;"> {{dataForm.COT5PPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 140px;top: -1090px;"> {{dataForm.SLOPPLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 140px;top: -1070px;"> {{dataForm.SLOPPTempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 140px;top: -1050px;"> {{dataForm.SLOPPTempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 140px;top: -1030px;"> {{dataForm.SLOPPPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 1390px;top: -840px;"> {{dataForm.COT1SLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1390px;top: -815px;"> {{dataForm.COT1STempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1390px;top: -795px;"> {{dataForm.COT1STempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1390px;top: -770px;"> {{dataForm.COT1SPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 1140px;top: -950px;"> {{dataForm.COT2SLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1140px;top: -925px;"> {{dataForm.COT2STempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1140px;top: -905px;"> {{dataForm.COT2STempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 1140px;top: -880px;"> {{dataForm.COT2SPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 890px;top: -1060px;"> {{dataForm.COT3SLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 890px;top: -1040px;"> {{dataForm.COT3STempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 890px;top: -1020px;"> {{dataForm.COT3STempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 890px;top: -995px;"> {{dataForm.COT3SPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 640px;top: -1170px;"> {{dataForm.COT4SLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 640px;top: -1150px;"> {{dataForm.COT4STempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 640px;top: -1130px;"> {{dataForm.COT4STempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 640px;top: -1105px;"> {{dataForm.COT4SPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 390px;top: -1285px;"> {{dataForm.COT5SLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 390px;top: -1263px;"> {{dataForm.COT5STempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 390px;top: -1240px;"> {{dataForm.COT5STempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 390px;top: -1218px;"> {{dataForm.COT5SPress}}</h2> 

        <h2 style="color: white;font-size: 24px;position: relative; left: 140px;top: -1395px;"> {{dataForm.SLOPSLevel}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 140px;top: -1375px;"> {{dataForm.SLOPSTempM}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 140px;top: -1355px;"> {{dataForm.SLOPSTempL}}</h2> 
        <h2 style="color: white;font-size: 24px;position: relative; left: 140px;top: -1330px;"> {{dataForm.SLOPSPress}}</h2> 



     </div>
     <div id="btm424">
        <!-- <img  :src="AlarmInfoCheckImg" id="btnBJCX424" title="报警信息查询" v-on:click ="BJCXClick" />
        <img  :src="HistoryDataCheckImg" id="btnLSCX424" title="历史数据查询" v-on:click = "LSCXClick"/> -->
       <div id="btm424-1">
        <el-button  style="color: black;font-size: 16px;width: 130px;height: 35px;background-color: lightskyblue;" round @click="handle()">历史数据查询</el-button>
        <el-button  style="color: black;font-size: 16px;width: 130px;height: 35px;background-color: lightskyblue;" round @click="handle1()">报警信息查询</el-button>
       </div>
       
      </div>

    </div>
  </template>
  
  <script>
  import HUnAlarm from '@/img/GreenLight.png';
  import HAlarm from '@/img/RedLight.png';
  
  export default {
  
    name: 'yhTBMS424',
    // props:{
     
    //   todos: Array,
    // },
    data() {
      return {
        url1PH: this.h1p ==true?HAlarm:HUnAlarm,//COT1P高位报警
        // url1PH: this.h1p,
        url1PHH: HUnAlarm,//COT1P高位报警
        url2PH: HUnAlarm,//COT2P高位报警
        url2PHH: HUnAlarm,//COT2P高位报警
        url3PH: HUnAlarm,//COT3P高位报警
        url3PHH: HUnAlarm,//COT3P高位报警
        url4PH: HUnAlarm,//COT4P高位报警
        url4PHH: HUnAlarm,//COT4P高位报警
        url5PH: HUnAlarm,//COT5P高位报警
        url5PHH: HUnAlarm,//COT5P高位报警
        urlSLOPPH: HUnAlarm,//SLOPP高位报警
        urlSLOPPHH: this.hhslopp == true?HAlarm:HUnAlarm,//SLOPP高位报警
        // url1PH: this.h1p==true?HAlarm:HUnAlarm,
        url1SH: HUnAlarm,//COT1S高位报警
        url1SHH: HUnAlarm,//COT1S高位报警
        url2SH: HUnAlarm,//COT2S高位报警
        url2SHH: HUnAlarm,//COT2S高位报警
        url3SH: HUnAlarm,//COT3S高位报警
        url3SHH: HUnAlarm,//COT3S高位报警
        url4SH: HUnAlarm,//COT4S高位报警
        url4SHH: HUnAlarm,//COT4S高位报警
        url5SH: HUnAlarm,//COT5S高位报警
        url5SHH: HUnAlarm,//COT5S高位报警
        urlSLOPSH: HUnAlarm,//SLOPS高位报警
        urlSLOPSHH: HUnAlarm,//SLOPS高位报警
        AlarmInfoCheckImg: require('../../../img/AlarmInfoCheck.png'), 
        HistoryDataCheckImg: require('../../../img/HistoryDataCheck.png'), 
        dataListLoading: true,
        current: 1,
        size: 18,
        total: 0,
        // message实例容器  用于关闭上一个message
        messageBox: null,
        search: '',
        dataListSelectionsId: '',
        dataListSelectionsName: '',
        isAloneDelete: '',
        dataForm:
       {
         COT1PLevel: 1,
         COT1PTempM: 63.5,
         COT1PTempL: 41,
         COT1PPress: 2.2,
         COT2PLevel: 2,
         COT2PTempM: 63.5,
         COT2PTempL: 42,
         COT2PPress: 1.3,
         COT3PLevel: 3,
         COT3PTempM: 63.5,
         COT3PTempL: 43,
         COT3PPress: 2.1,
         COT4PLevel: 3,
         COT4PTempM: 63.5,
         COT4PTempL: 44,
         COT4PPress: 2,
         COT5PLevel: 3,
         COT5PTempM: 63.5,
         COT5PTempL: 45,
         COT5PPress: 3,
         SLOPPLevel: 3,
         SLOPPTempM: 63.5,
         SLOPPTempL: 46,
         SLOPPPress: 1,
         COT1SLevel: 3,
         COT1STempM: 63.5,
         COT1STempL: 21,
         COT1SPress: 1,
         COT2SLevel: 3,
         COT2STempM: 63.5,
         COT2STempL: 22,
         COT2SPress: 2,
         COT3SLevel: 3,
         COT3STempM: 63.5,
         COT3STempL: 23,
         COT3SPress: 3,
         COT4SLevel: 3,
         COT4STempM: 63.5,
         COT4STempL: 24,
         COT4SPress: 4,
         COT5SLevel: 3,
         COT5STempM: 63.5,
         COT5STempL: 25,
         COT5SPress: 5,
         SLOPSLevel: 3,
         SLOPSTempM: 63.5,
         SLOPSTempL: 26,
         SLOPSPress: 2,

         h1p: false,
         hh1p: false,
         h2p: false,
         hh2p: false,
         h3p: false,
         hh3p: false,
         h4p: false,
         hh4p: false,
         h5p: false,
         hh5p: false,
         hslopp: false,
         hhslopp: false,
         h1s: false,
         hh1s: false,
         h2s: false,
         hh2s: false,
         h3s: false,
         hh3s: false,
         h4s: false,
         hh4s: false,
         h5s: false,
         hh5s: false,
         hslops: false,
         hhslops: false,


       },
        intervalId: null,
        // videoId: null,
        // r_sp: true,
        // r_sz: true,
        // r_ls: true,

        // timer: 0,
      }
    },
    components: {
      // echarts
    },
  
    computed: {
      yxxl() {
        // console.log('this.dataForm.ljyxsj:' + this.dataForm.ljyxsj);
        // console.log('this.yxxl:' + (this.dataForm.ljyxsj / 50000).toFixed(2) * 100);
        return (this.dataForm.ljyxsj / 5000).toFixed(2) * 100
      }
    },
  
    created() {
      this.dataRefresh();
    },
    mounted() {
 
    },
    methods: {
      handle(){
        this.$router.push({
          path : '/mes/dataAnalysis/components/NH424HistoryDataCheckRouter'
          }
          
        )
      },
        handle1(){
        this.$router.push({
          path : '/mes/dataAnalysis/components/NH424AlarmDataCheckRouter'
          }
          
        )
      },
      refresh() {
        this.search = ''
        this.getDataList()
      },
  
      dataRefresh() {
        // 计时器正在进行中，退出函数
        if (this.intervalId != null) {
          return;
        }
        // 计时器为空，操作
        this.intervalId = setInterval(() => {
          console.log("刷新" + new Date());
          this.getDataList();

        }, 2000);
 
      }, 
  
      getDataList() {
        this.dataListLoading = true
        this.appHttp({
          url: this.appHttp.adornAppUrl('NH424/rtdata'),
          method: 'get',
          params: this.appHttp.adornParams({
            'current': this.current,
            'size': this.size
          })
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            console.log("data:" + JSON.stringify(data))
            // this.timer = this.timer + 1;
            this.dataForm.h1p = data.COT1PHAlarm;
            this.dataForm.hh1p = data.COT1PHHAlarm;
            this.dataForm.h2p = data.COT2PHAlarm;
            this.dataForm.hh2p = data.COT2PHHAlarm;
            this.dataForm.h3p = data.COT3PHAlarm;
            this.dataForm.hh3p = data.COT3PHHAlarm;
            this.dataForm.h4p = data.COT4PHAlarm;
            this.dataForm.hh4p = data.COT4PHHAlarm;
            this.dataForm.h5p = data.COT5PHAlarm;
            this.dataForm.hh5p = data.COT5PHHAlarm;
            this.dataForm.hslopp = data.COT6PHAlarm;
            this.dataForm.hhslopp = data.COT6PHHAlarm;
            this.dataForm.h1s = data.COT1SHAlarm;
            this.dataForm.hh1s = data.COT1SHHAlarm;
            this.dataForm.h2s = data.COT2SHAlarm;
            this.dataForm.hh2s = data.COT2SHHAlarm;
            this.dataForm.h3s = data.COT3SHAlarm;
            this.dataForm.hh3s = data.COT3SHHAlarm;
            this.dataForm.h4s = data.COT4SHAlarm;
            this.dataForm.hh4s = data.COT4SHHAlarm;
            this.dataForm.h5s = data.COT5SHAlarm;
            this.dataForm.hh5s = data.COT5SHHAlarm;
            this.dataForm.hslops = data.COT6SHAlarm;
            this.dataForm.hhslops = data.COT6SHHAlarm;

            this.dataForm.COT1PLevel = data.COT1PLevel;
            this.dataForm.COT1PTempM = data.COT1PTempM;
            this.dataForm.COT1PTempL = data.COT1PTempL;
            this.dataForm.COT1PPress = data.COT1PPress;
            this.dataForm.COT2PLevel = data.COT2PLevel;
            this.dataForm.COT2PTempM = data.COT2PTempM;
            this.dataForm.COT2PTempL = data.COT2PTempL;
            this.dataForm.COT2PPress = data.COT2PPress;
            this.dataForm.COT3PLevel = data.COT3PLevel;
            this.dataForm.COT3PTempM = data.COT3PTempM;
            this.dataForm.COT3PTempL = data.COT3PTempL;
            this.dataForm.COT3PPress = data.COT3PPress;
            this.dataForm.COT4PLevel = data.COT4PLevel;
            this.dataForm.COT4PTempM = data.COT4PTempM;
            this.dataForm.COT4PTempL = data.COT4PTempL;
            this.dataForm.COT4PPress = data.COT4PPress;
            this.dataForm.COT5PLevel = data.COT5PLevel;
            this.dataForm.COT5PTempM = data.COT5PTempM;
            this.dataForm.COT5PTempL = data.COT5PTempL;
            this.dataForm.COT5PPress = data.COT5PPress;
            this.dataForm.SLOPPLevel = data.SLOPPLevel;
            this.dataForm.SLOPPTempM = data.SLOPPTempM;
            this.dataForm.SLOPPTempL = data.SLOPPTempL;
            this.dataForm.SLOPPPress = data.SLOPPPress;

            this.dataForm.COT1SLevel = data.COT1SLevel;
            this.dataForm.COT1STempM = data.COT1STempM;
            this.dataForm.COT1STempL = data.COT1STempL;
            this.dataForm.COT1SPress = data.COT1SPress;
            this.dataForm.COT2SLevel = data.COT2SLevel;
            this.dataForm.COT2STempM = data.COT2STempM;
            this.dataForm.COT2STempL = data.COT2STempL;
            this.dataForm.COT2SPress = data.COT2SPress;
            this.dataForm.COT3SLevel = data.COT3SLevel;
            this.dataForm.COT3STempM = data.COT3STempM;
            this.dataForm.COT3STempL = data.COT3STempL;
            this.dataForm.COT3SPress = data.COT3SPress;
            this.dataForm.COT4SLevel = data.COT4SLevel;
            this.dataForm.COT4STempM = data.COT4STempM;
            this.dataForm.COT4STempL = data.COT4STempL;
            this.dataForm.COT4SPress = data.COT4SPress;
            this.dataForm.COT5SLevel = data.COT5SLevel;
            this.dataForm.COT5STempM = data.COT5STempM;
            this.dataForm.COT5STempL = data.COT5STempL;
            this.dataForm.COT5SPress = data.COT5SPress;
            this.dataForm.SLOPSLevel = data.SLOPSLevel;
            this.dataForm.SLOPSTempM = data.SLOPSTempM;
            this.dataForm.SLOPSTempL = data.SLOPSTempL;
            this.dataForm.SLOPSPress = data.SLOPSPress;

            // 更新图表
            this.$nextTick(() => {
              this.drawYXSJ();
              this.drawXNCS('myChartLLZ', 'm³/h', this.dataForm.ll);
              this.drawXNCS('myChartYCZ', 'm', this.dataForm.yc);
              this.drawXNCS('myChartSRGLZ', 'kW', this.dataForm.srgl);
              this.drawXNCS('myChartZGLZ', 'kW', this.dataForm.zgl);
              this.drawXNCS('myChartBXLZ', '%', this.dataForm.bxl);
              this.drawXNQX();
              //COT1P高位高高位逻辑判断
              if (this.dataForm.h1p === true)
              {
                this.url1PH = HAlarm;
              }
              else
              {
                this.url1PH = HUnAlarm;
              }
 
              if (this.dataForm.hh1p === true)
              {
                this.url1PHH = HAlarm;
              }
              else
              {
                this.url1PHH = HUnAlarm;
              }             
              //COT2P高位高高位逻辑判断  
              if (this.dataForm.h2p === true)
              {
                this.url2PH = HAlarm;
              }
              else
              {
                this.url2PH = HUnAlarm;
              }

              if (this.dataForm.hh2p === true)
              {
                this.url2PHH = HAlarm;
              }
              else
              {
                this.url2PHH = HUnAlarm;
              }        
              //COT3P高位高高位逻辑判断  
              if (this.dataForm.h3p === true)
              {
                this.url3PH = HAlarm;
              }
              else
              {
                this.url3PH = HUnAlarm;
              }

              if (this.dataForm.hh3p === true)
              {
                this.url3PHH = HAlarm;
              }
              else
              {
                this.url3PHH = HUnAlarm;
              }        
              //COT4P高位高高位逻辑判断  
              if (this.dataForm.h4p === true)
              {
                this.url4PH = HAlarm;
              }
              else
              {
                this.url4PH = HUnAlarm;
              }

              if (this.dataForm.hh4p === true)
              {
                this.url4PHH = HAlarm;
              }
              else
              {
                this.url4PHH = HUnAlarm;
              }     
              //COT5P高位高高位逻辑判断  
              if (this.dataForm.h5p === true)
              {
                this.url5PH = HAlarm;
              }
              else
              {
                this.url5PH = HUnAlarm;
              }

              if (this.dataForm.hh5p === true)
              {
                this.url5PHH = HAlarm;
              }
              else
              {
                this.url5PHH = HUnAlarm;
              }     
              //SLOPP高位高高位逻辑判断  
              if (this.dataForm.hslopp === true)
              {
                this.urlSLOPPH = HAlarm;
              }
              else
              {
                this.urlSLOPPH = HUnAlarm;
              }

              if (this.dataForm.hhslopp === true)
              {
                this.urlSLOPPHH = HAlarm;
              }
              else
              {
                this.urlSLOPPHH = HUnAlarm;
              }     
              //COT1S高位高高位逻辑判断
              if (this.dataForm.h1s === true)
              {
                this.url1SH = HAlarm;
              }
              else
              {
                this.url1SH = HUnAlarm;
              }
 
              if (this.dataForm.hh1s === true)
              {
                this.url1SHH = HAlarm;
              }
              else
              {
                this.url1SHH = HUnAlarm;
              }             
              //COT2S高位高高位逻辑判断  
              if (this.dataForm.h2s === true)
              {
                this.url2SH = HAlarm;
              }
              else
              {
                this.url2SH = HUnAlarm;
              }

              if (this.dataForm.hh2s === true)
              {
                this.url2SHH = HAlarm;
              }
              else
              {
                this.url2SHH = HUnAlarm;
              }        
              //COT3S高位高高位逻辑判断  
              if (this.dataForm.h3s === true)
              {
                this.url3SH = HAlarm;
              }
              else
              {
                this.url3SH = HUnAlarm;
              }

              if (this.dataForm.hh3s === true)
              {
                this.url3SHH = HAlarm;
              }
              else
              {
                this.url3SHH = HUnAlarm;
              }        
              //COT4S高位高高位逻辑判断  
              if (this.dataForm.h4s === true)
              {
                this.url4SH = HAlarm;
              }
              else
              {
                this.url4SH = HUnAlarm;
              }

              if (this.dataForm.hh4s === true)
              {
                this.url4SHH = HAlarm;
              }
              else
              {
                this.url4SHH = HUnAlarm;
              }     
              //COT5S高位高高位逻辑判断  
              if (this.dataForm.h5s === true)
              {
                this.url5SH = HAlarm;
              }
              else
              {
                this.url5SH = HUnAlarm;
              }

              if (this.dataForm.hh5s === true)
              {
                this.url5SHH = HAlarm;
              }
              else
              {
                this.url5SHH = HUnAlarm;
              }     
              //SLOPS高位高高位逻辑判断  
              if (this.dataForm.hslops === true)
              {
                this.urlSLOPSH = HAlarm;
              }
              else
              {
                this.urlSLOPSH = HUnAlarm;
              }

              if (this.dataForm.hhslops === true)
              {
                this.urlSLOPSHH = HAlarm;
              }
              else
              {
                this.urlSLOPSHH = HUnAlarm;
              }  
             }
            );
  
          } else {
            this.dataForm = []
          }
          this.dataListLoading = false
        })
      },
      
      csClick()
      {
        this.r_sp=false;
      },
  
      szClick()
      {
        this.r_sp=true;
      },
  
      lsClick()
      {
        this.r_sp=false;
      },
  
      destroyed() {
        console.log("关闭了！！！！")
        clearInterval(this.intervalId); //清除计时器
        this.intervalId = null; //设置为null
  
        //clearInterval(this.videoId); //清除计时器
        //this.videoId = null; //设置为null
      },
  
   }
  }
  </script>
  
  <style>
  #building424{
  background:url("~@/img/bg.png");
  width:100%;
  height:100%;
  position:fixed;
  background-size:100% 100%;
  }

   /* 界面最顶部名称显示 */
  #head424a{
   background:url("~@/img/HCSSZTJK.png");
   width:1890px;
   height:50px;
   position:absolute;
   background-size:100% 100%; 
  }
  
   /* 界面第二行船舶信息显示 */
  #head424b{
   background:url("~@/img/head2.png");
   width:1890px;
   height:50px;
   position:relative;
   top:7%;
   background-size:100% 100%; 
  }

   /* 界面中货舱点位名称信息显示（图片） */
  #containHCKJ424{
   background:url("~@/img/ztkj1.png"); 
   width:1650px;
   height:750px;
   position:relative;
   top:8%;
   left: 110px;
   background-size:100% 100%; 
  }

  #COT1PH{  
    width:30px;
   height:30px;
   position:relative;
   top:80px;
   left:1450px;
  
  }
  #COT1PHH{  
    width:30px;
   height:30px;
   position:relative;
   top:100px;
   left:1450px;
  
  }

  #COT2PH{  
    width:30px;
   height:30px;
   position:relative;
   top:20px;
   left:1200px;
  
  }
  #COT2PHH{  
    width:30px;
   height:30px;
   position:relative;
   top:40px;
   left:1200px;
  
  }

  #COT3PH{  
    width:30px;
   height:30px;
   position:relative;
   top:-40px;
   left:950px;
  
  }
  #COT3PHH{  
    width:30px;
   height:30px;
   position:relative;
   top:-20px;
   left:950px;
  
  }

  #COT4PH{  
    width:30px;
   height:30px;
   position:relative;
   top:-100px;
   left:700px;
  
  }
  #COT4PHH{  
    width:30px;
   height:30px;
   position:relative;
   top:-80px;
   left:700px;
  
  }


  #COT5PH{  
    width:30px;
   height:30px;
   position:relative;
   top:-160px;
   left:450px;
  
  }
  #COT5PHH{  
    width:30px;
   height:30px;
   position:relative;
   top:-140px;
   left:450px;
  
  }

  #SLOPPH{  
    width:30px;
   height:30px;
   position:relative;
   top:-220px;
   left:200px;
  
  }
  #SLOPPHH{  
    width:30px;
   height:30px;
   position:relative;
   top:-200px;
   left:200px;
  
  }

  #COT1SH{  
    width:30px;
   height:30px;
   position:relative;
   top:90px;
   left:1450px;
  
  }
  #COT1SHH{  
    width:30px;
   height:30px;
   position:relative;
   top:110px;
   left:1450px;
  
  }
  #COT2SH{  
    width:30px;
   height:30px;
   position:relative;
   top:30px;
   left:1200px;
  
  }
  #COT2SHH{  
    width:30px;
   height:30px;
   position:relative;
   top:50px;
   left:1200px;
  
  }
  #COT3SH{  
    width:30px;
   height:30px;
   position:relative;
   top:-30px;
   left:950px;
  
  }
  #COT3SHH{  
    width:30px;
   height:30px;
   position:relative;
   top:-10px;
   left:950px;
  
  }
  #COT4SH{  
    width:30px;
   height:30px;
   position:relative;
   top:-90px;
   left:700px;
  
  }
  #COT4SHH{  
    width:30px;
   height:30px;
   position:relative;
   top:-70px;
   left:700px;
  
  }
  #COT5SH{  
    width:30px;
   height:30px;
   position:relative;
   top:-150px;
   left:450px;
  
  }
  #COT5SHH{  
    width:30px;
   height:30px;
   position:relative;
   top:-130px;
   left:450px;
  
  }
  #SLOPSH{  
    width:30px;
   height:30px;
   position:relative;
   top:-210px;
   left:200px;
  
  }
  #SLOPSHH{  
    width:30px;
   height:30px;
   position:relative;
   top:-190px;
   left:200px;
  
  }
#btm424{
  width:1890px;
  height:100px;
  position:relative;
  bottom: 2%;
  left: 20px;
}

#btm424-1{
  width:450px;
  height:40px;
  position:relative;
  /* bottom: 2%; */
  margin: 10px 10px;
  top: -770px;
  left: 70%;
}
#btnBJCX424{
  width:100px;
  height:35px;
  position:relative;
  top: -770px;
  left: 50%;
}

#btnLSCX424{
  width:100px;
  height:35px;
  position:relative;
  top: -765px;
  left: 78%;
}

/* #btnlsZ{
  width:50px;
  height:45px;
  position:relative;
  top: -770px;
  left: 80%;
} */
  
  </style>
   