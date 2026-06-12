<template>

    <div>
        <div class="gantt_control">
            <!--      <a-checkbox  @change="ganttReadOnly" :disabled="disabled">锁定</a-checkbox>-->
            <el-row>
<!--                <el-col :span="2">-->
<!--                    <el-switch v-model="value" @change="ganttReadOnly" active-text="解除" inactive-text="锁定" />-->
<!--                </el-col>-->
                <el-col :span="2"  >
                    <select v-if="gantViewFlag"   v-on:change="indexSelect01"   v-model="indexId">
                        <option value="0"  >年份刻度</option>
                        <option  value="1" >月份刻度</option>
                        <option  value="2" >月份日期刻度</option>
                        <option   value="3" >小时日期分钟刻度</option>
                    </select>
                </el-col>
                <el-col :span="18">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button  @click="equipmentView" type="primary" > 设备视图</el-button>
               </el-col>
               <el-col :span="0.5">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button @click="classView" type="primary" >班组视图</el-button>
               </el-col>
               <el-col :span="0.5">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button @click="carRoomView" type="primary" >车间视图</el-button>
               </el-col>
               <el-col :span="0.5">&nbsp </el-col>
               <el-col :span="1.5">
                   <el-button @click="shipView" type="primary">BOM视图</el-button>
               </el-col>
                <el-col :span="0.5">&nbsp</el-col>
              <el-col :span="1.5">
                <el-button v-show="this.$route.params.flag" @click="saveJson" type="primary">视图数据保存</el-button>
              </el-col>
                <resource-modal ref="modalForm" />
            </el-row>

        </div>
        <div>
               <ResourceModal  ref="ResourceModal"></ResourceModal>
        </div>
        <div style='width:100%; height:800px;'>
            <carRoomView v-if="carViewFlag" ref="carRoomView" ></carRoomView>
            <shipView  v-if="shipViewFlag" ref="shipView"></shipView>
            <equipmentView v-if="equipmentViewFlag" ref="equipmentView"></equipmentView>
            <classView v-if="classViewFlag"  ref="classView" ></classView>
        </div>
    </div>







    <!--  <div></div>-->

</template>

<script>
    // import { postAction,getAction } from '../../../api/manage'
    import '../../../../public/codebase/dhtmlxgantt.css'
    import '../../../../public/codebase/dhtmlxscheduler_material.css'
    import '../../../../public/codebase/dhtmlxscheduler.js'
    import '../../../../public/codebase/dhtmlxscheduler.css'
    import ResourceModal from '../components/ResourceModal'
    import shipView from '../views/shipView'
    import equipmentView from '../views/equipmentView'
    import carRoomView from '../views/carRoomView'
    import '../../../../public/codebase/ext/dhtmlxscheduler_timeline.js'
    import classView from '../views/classView'


    // import * as gantt from '@tinymce/tinymce-vue/lib/cjs/ScriptLoader'

    export default {
        name: 'dhtGant',

        data() {
            return {
                resurceData2:"",
                gantViewFlag:"true",
                indexId:"3",
                carViewFlag:false,
                classViewFlag:false,
                shipViewFlag:true,
                equipmentViewFlag:false,
                dis:true,
                value:false
            }
        },
        components: {
            ResourceModal,
            shipView,
            equipmentView,
            classView,
            carRoomView
        },
        computed:{

        },

        mounted(){

            this.dataResource = this.$route.params.obj
            this.saveFlg=this.$route.params.flag
            this.BomId=this.$route.params.BomId
            this.orderid=this.$route.params.orderid
            this.select=this.$route.params.select
            if (this.dataResource == undefined) {


              console.log(this.$route.params.flag)
              let editFlag =0
              if(this.$route.params.flag){

                editFlag=1

              }
                this.viewFlag = false
                this.$nextTick(async () => {
                    let  that=this
                    this.appHttp({
                      url: this.appHttp.adornAppUrl('productionordermodel/listgant'),
                        // url: this.appHttp.adornAppUrl('apsResource/SaveShowList'),
                        method: 'get',
                       params: this.appHttp.adornParams({
                        'pcStateFlag':  editFlag
                      })

                    }).then(({data}) => {
                        // that.resurceData2 =data

                 if (this.$route.params.orderNo!= undefined)
//筛选orderno
                 {
                   let orderId=this.$route.params.orderNo;

                   let map = new Map(Object.entries(data));
                   let arr = Array.from(map.get("data"));

                        arr =  arr
                            .filter((e) => {
                              return e.orderNo===orderId;
                            })

                        map.set("data",arr);
                        let obj= Object.create(null);
                        for (let[k,v] of  map) {
                          obj[k] = v;
                        }
                        this.resurceData2=obj;

                 }

                   else{  // IF ==UNDEFINDED

                        that.resurceData2 =data


                      }

                        this.shipView()
                    })

                })

//  TODO:this.shipViewData1= res.data


            }



        },
//












        methods:{


            async saveJson() {
                if (this.viewFlag == false) {

                  this.$refs.shipView.viewflag = false
                  this.$refs.shipView.updateGantt()

                  // this.$refs.shipView.UpData(this.BomId, this.orderid, this.select)

                }

            },
            resource() {
                this.$refs.ResourceModal.open()
            },
            indexSelect01(){
                if (this.carViewFlag)
                {
                    scheduler.clearAll()
                    this.$refs. carRoomView.indexId=this.indexId
                    this.$refs.carRoomView.sheduleInit();
                }
                else  if (this.classViewFlag)
                {
                    scheduler.clearAll()
                    this.$refs. classView.indexId=this.indexId
                    this.$refs.classView.sheduleInit();
                }
                else if (this.equipmentViewFlag)
                {
                    scheduler.clearAll()
                    this.$refs. equipmentView.indexId=this.indexId
                    this.$refs. equipmentView.sheduleInit();
                }
            },
            carRoomView(){
                scheduler.clearAll()
                this.gantViewFlag=true
                this.classViewFlag=false
                this.shipViewFlag=false
                this.equipmentViewFlag=false
                this.carViewFlag=true
                this.$nextTick(()=>{
                    this.$refs.carRoomView.sheduleInit()
                })
                //this.$refs.carRoomView.sheduleInit()
            } ,
            testJson(){
                let form =
                    [
                        { start_date: "2017-06-30 09:00", end_date: "2017-06-30 12:00", text: "Task A-12458", section_id: 1 },
                        { start_date: "2017-06-30 10:00", end_date: "2017-06-30 16:00", text: "Task A-89411", section_id: 1 },
                        { start_date: "2017-06-30 10:00", end_date: "2017-06-30 14:00", text: "Task A-64168", section_id: 1 },
                        { start_date: "2017-06-30 16:00", end_date: "2017-06-30 17:00", text: "Task A-46598", section_id: 1 },

                        { start_date: "2017-06-30 12:00", end_date: "2017-06-30 20:00", text: "Task B-48865", section_id: 2 },
                        { start_date: "2017-06-30 14:00", end_date: "2017-06-30 16:00", text: "Task B-44864", section_id: 2 },
                        { start_date: "2017-06-30 16:30", end_date: "2017-06-30 18:00", text: "Task B-46558", section_id: 2 },
                        { start_date: "2017-06-30 18:30", end_date: "2017-06-30 20:00", text: "Task B-45564", section_id: 2 },

                        { start_date: "2017-06-30 08:00", end_date: "2017-06-30 12:00", text: "Task C-32421", section_id: 3 },
                        { start_date: "2017-06-30 14:30", end_date: "2017-06-30 16:45", text: "Task C-14244", section_id: 3 },

                        { start_date: "2017-06-30 09:20", end_date: "2017-06-30 12:20", text: "Task D-52688", section_id: 4 },
                        { start_date: "2017-06-30 11:40", end_date: "2017-06-30 16:30", text: "Task D-46588", section_id: 4 },
                        { start_date: "2017-06-30 12:00", end_date: "2017-06-30 18:00", text: "Task D-12458", section_id: 4 }
                    ]
                // postAction('/aps/apsResource/testJson', form).then((res) => {
                // })
            },
            classView(){
                scheduler.clearAll()
                this.gantViewFlag=true
                this.carViewFlag=false
                this.classViewFlag=true
                this.shipViewFlag=false
                this.equipmentViewFlag=false
                let that=this;
                if (this.viewFlag == true) {

                    this.appHttp({
                        url: this.appHttp.adornAppUrl('apsResource/queryClassResuorceList2'),
                        method: 'post',
                        data:  that.appHttp.adornParams({
                            dataResource: that.dataResource
                        })
                    }).then(({data}) => {
                        this.$refs.classView.resurceData2 = data
                        this.$nextTick(() => {
                            this.$refs.classView.sheduleInit()
                        })

                    })


                }

            },
            shipView(){
                gantt.clearAll()
                this.gantViewFlag=false
                this.carViewFlag=false
                this.classViewFlag=false
            this.equipmentViewFlag=false
            this.shipViewFlag=true
            this.$nextTick(()=> {
                this.$refs.shipView.shipViewFlag=true
                this.$refs.shipView.resurceData2 = this.resurceData2

              this.$refs.shipView.resurceData2Memory=this.resurceData2
                this.$refs.shipView.gantInit()
            })
        },
            async equipmentView() {
                scheduler.clearAll();
                this.gantViewFlag = true
                this.carViewFlag = false
                this.shipViewFlag = false
                this.classViewFlag = false
                this.equipmentViewFlag = true

let that=this;
                if (this.viewFlag == true) {

                    this.appHttp({
                        url: this.appHttp.adornAppUrl('apsResource/queryEquipmentResuorceList2'),
                        method: 'post',
                        data:  that.appHttp.adornParams({
                            dataResource: that.dataResource
                        })
                    }).then(({data}) => {
                        this.$refs.equipmentView.resurceData2 = data
                        this.$nextTick(() => {
                            this.$refs.equipmentView.sheduleInit()
                        })

                    })







                } else if (this.viewFlag == false) {

                    let param = {viewFlg: '1'}



                    await getAction('/aps/apsResource/PJViewsfData', param).then((res) => {
                        this.$nextTick(() => {

                            this.$refs.equipmentView.resurceData2 = res
                            this.$refs.equipmentView.sheduleInit()
                        })
                    })


                }
            },

                afterPc: function (res) {
                    gantt.clearAll();
                    alert("运算完成！")

                    gantt.parse(res)
                }
            ,
                //结果锁定
                ganttReadOnly(e)
                {
                    this.dis = !this.dis
                    console.log(this.dis)
                    if (this.dis === true) {
                        gantt.config.readonly = true
                    } else {
                        gantt.config.readonly = false
                    }
                }
            },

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
