<!-- <template>
 <a-modal
   :title="title"
   :width="width"
   :visible="visible"
   :confirmLoading="confirmLoading"
   @ok="handleOk"
   @cancel="handleCancel"
   cancelText="关闭">
   <a-spin :spinning="confirmLoading">
     <a-form :form="form">

       <a-form-item label="选择分段" :labelCol="labelCol" :wrapperCol="wrapperCol">
         <a-select v-model="select" style="width: 100%;">
           <div slot="dropdownRender" >
             <a-table
               ref="table"
               size="small"
               bordered
               rowKey="id"
               :loading="loading"
               :scroll="tableScroll"
               :columns="columns"
               :dataSource="treeData"
               :pagination="true"
               :rowSelection="{selectedRowKeys: selectedRowKeys, onChange: onSelectChange,type:type,columnWidth:columnWidth}"
               :customRow="clickThenCheck"
               @change="handleTableChange">
             </a-table>
           </div>
         </a-select>
       </a-form-item>
       <a-form-item label="选择动态规则" :labelCol="labelCol" :wrapperCol="wrapperCol">
          <a-select v-model="select1"  mode="multiple" :value="Data1" defaultValue="" style="width: 100%" >
           <a-select-option  v-for="item in DataName"    :key="item.id" :value="item" >
             {{ item}}
          </a-select-option>
         </a-select>
       </a-form-item>
       <a-form-item label="选择算法" :labelCol="labelCol" :wrapperCol="wrapperCol">
         <a-select v-model="select2"
                   style="width: 100%"
                   @change="handleChange">
           <a-select-option  value="1">
             最少等待时间{{select2}}
           </a-select-option>
           <a-select-option  value="2">
             最少超期
           </a-select-option>
           <a-select-option  value="3">
             优先级优先
           </a-select-option>
         </a-select>
       </a-form-item>
     </a-form>
   </a-spin>
 </a-modal>
</template>

<script>
  import { JeecgListMixin } from '@/mixins/JeecgListMixin'
  import { httpAction } from '@/api/manage'
  import pick from 'lodash.pick'
  import { validateDuplicateValue } from '@/utils/util'
  import JDate from '@/components/jeecg/JDate'
  // import { postAction,getAction } from '../../../api/manage'

  export default {
    // mixins:[JeecgListMixin],

    name: "ResourcePcModal",
    components: {
    //   JDate,
    },
    data () {
      return {
        DataName:[],
        select:'',
        select1:'',
        select2:'',
        select5:'',
        selectionRows1:[],
        selectedRowKeys1:[],
        orderId:'',
        type:'radio',
        columnWidth:'1.5%',

        treeData:[],
        reslist:[],
        Data1:[],
//
        Data2:[],
        Data3:[],
        Data4:[],
        Data5:[],
        Data7:[],
        employeeIds:[],
        workIds:[],
        form: this.$form.createForm(this),
        title:"算法操作",
        width:800,
        visible: false,
        model: {},

        columns:[
          {
            title:'分段名称',
            dataIndex: 'combin',
            key:'combine',
            width: '12%',
          }
        ],
        tableScroll:{
          x :200
        },
        url: {
          list: '/technology/bomManagement/queryProductionBomTreeList',
          list1:'/work/apsRuler/list',
          list2:'/work/apsRulerModel/listIdbyRulername',
          list3:'/aps/apsResource/MakeSpan',
          list4:'/aps/apsResource/queryBomIds',
          list5:'/aps/apsResource/RunOutTime',
          list6:'/aps/apsResource/RunPriority'
        },
        labelCol: {
          xs: { span: 24 },
          sm: { span: 5 },
        },
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 16 },
        },
        confirmLoading: false,

        }

    },
    mounted() {
        getAction(this.url.list1).then((res)=>{
            if(res.success){
             // console.log(res)
              this.DataName = res.result
              console.log(111111111111111111,this.DataName)
               // console.log( this.DataName[0].rulerName)
            }
        })
    },
    computed:{

    },
    created () {
    },
    methods: {
      open() {
        this.visible = true
        this.loadTree()
        //this.loadRuler()
      },

      close () {
        // this.$emit('close');
        this.visible = false;
      },

      onSelectChange(selectedRowKeys, selectionRows)
      {
        this.selectedRowKeys = selectedRowKeys
        this.selectionRows = selectionRows
        //alert(this.selectedRowKeys[0])
         this.select5 = selectedRowKeys[0]
        this.select = selectionRows[0].combin
        alert( this.select5)
      },


      loadTree()
      {
        var that = this
        that.treeData = []
        getAction(this.url.list).then((res) => {
          if (res.success) {
            for (let i = 0; i < res.result.length; i++) {
              let temp = res.result[i]
              that.treeData.push(temp)
            }
            this.loading = false
          }
        })
      },
      loadRuler(Data1){
        this.Data1 = Data1
      },

      psJson(){

        this.Data2=    [
          {
            "machineId": "1277422523228311555",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276720037890",
              "1281380276728426498",
              "1281380276736815105"
            ]
          },
          {
            "machineId": "1281377389721874433",
            "workingTimePerDay": 8,
            "beginDate":"08-07-2020",
            "duration":5,
            "manipulatorsId":[
              "1281380276720037889",
              "1281380276728426497",
              "1281380276728426501",
              "1281380276736815108"
            ]
          },
          {
            "machineId": "1281377389738651649",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276736815106",
              "1281380276728426501",
              "1281380276728426497"
            ]
          },
          {
            "machineId": "1281377389738651650",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration" : 5,
            "manipulatorsId":[
              "1281380276728426500",
              "1281380276736815109"
            ]
          },
          {
            "machineId": "1281377389747040258",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276720037889",
              "1281380276728426497",
              "1281380276728426499"
            ]
          },
          {
            "machineId": "1281377389747040259",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276728426498",
              "1281380276736815105",
              "1281380276736815109"
            ]
          },
          {
            "machineId": "1281377389747040260",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276728426501",
              "1281380276736815106",
              "1281380276736815108"
            ]
          },
          {
            "machineId": "1281377389747040261",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276736815107",
              "1281380276728426500",
              "1281380276720037890"
            ]
          },
          {
            "machineId": "1281377389747040262",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276720037889",
              "1281380276728426499",
              "1281380276736815106"
            ]
          },
          {
            "machineId": "1281377389747040263",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276728426500",
              "1281380276736815107",
              "1281380276736815105"
            ]
          },
          {
            "machineId": "1281377389755428866",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276728426497",
              "1281380276736815108",
              "1281380276728426501",
              "1281380276720037889"
            ]
          },
          {
            "machineId": "1281377389755428867",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276720037890",
              "1281380276728426500",
              "1281380276736815109"
            ]
          },
          {
            "machineId": "1281377389755428868",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276720037889",
              "1281380276728426501"
            ]
          },
          {
            "machineId": "1281377389763817473",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276736815105",
              "1281380276736815107",
              "1281380276736815109"
            ]
          },
          {
            "machineId": "1281377389763817474",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276736815108",
              "1281380276728426501"
            ]
          },
          {
            "machineId": "1281377389763817475",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5,
            "manipulatorsId":[
              "1281380276736815107",
              "1281380276736815105",
              "1281380276728426498"
            ]
          }
        ]
        this.Data4=    [
          {
            "facultyId": "1281380276720037889",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276720037890",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276728426497",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276728426498",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276728426499",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276728426500",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276728426501",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276736815105",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276736815106",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276736815107",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276736815108",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          },
          {
            "facultyId": "1281380276736815109",
            "workingTimePerDay": 8,
            "beginDate" : "08-07-2020",
            "duration"	: 5
          }]

      let map =new Map()
        map.set("bomId","$"+this.select5+"#")
      map.set('facultiesInfo', this.Data4)
        map.set('machinesInfo', this.Data2)
        map.set('totalWorks', this.Data7);
        let obj= Object.create(null);
        for (let[k,v] of map) {
          obj[k] = v;
        }
        var MessageList=JSON.stringify(obj);
         let values=  this.select2.toString()
        if(values == 1) {
          postAction(this.url.list3, obj).then((res) => {
            this.$parent.afterPc(res)
          })
        }else if (values == 2){
          postAction(this.url.list5, obj).then((res) => {;
            this.$parent.afterPc(res)
          })
        }else {
          postAction(this.url.list6, obj).then((res) => {
            this.$parent.afterPc(res)
          })
       }

       this.select5=[]
       this.Data2=[]
       this.Data4=[]


     },




     handleOk () {

       this.psJson()
       this.$parent.$refs.ResourceModal.close()

     },
     handleCancel () {
       this.close()
     },
     clickThenCheck(record) {
       return {
         on: {
           click: () => {
             this.onSelectChange(record.id.split(','), [record])
           let bomId= record.id.split(',')
             // alert(bomId)
             bomId=bomId.toString()
           let param={bomId:bomId}
             getAction(this.url.list4,param).then((res)=>{
               if(res.success){
                 // console.log(res)
   this.Data7 =res.result
                 // console.log( this.DataName[0].rulerName)
               }
             })
           }
         }
       }
     },
     clickThenCheck1(record) {
       return {
         on: {
           click: () => {
             this.onSelectWorkShop(record.id.split(","), [record]);
           }
         }
       };
     },
     handleChange(value){
       // postAction(this.url.list5,value).then((res)=>{
       //   this.$parent.afterPc(res)
        // })
      }
    }
 }
 Array.prototype.deleteEle=function(){
   var newArr = this;
   for (var i=newArr.length-1; i>=0;)
   {
     var targetNode = newArr[i];
     for (var j=0; j<i; j++)
     {
       if(targetNode == newArr[j]){
         newArr.splice(i,1);
         break;
       }
     }
   }
   return newArr;
 }
 var arr = ["a","b","c","c","ab","d","ab","d","c"];
 console.log(arr.deleteEle());


</script>
 -->
