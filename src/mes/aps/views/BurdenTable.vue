<template>
  <article>
    <add-or-update ref="addOrUpdate"></add-or-update>
      <div style=" margin-top: 0px;height: 500px;">
          <el-row class="header">
              <div style="margin-top: 5px;margin-bottom: 10px">
                  <el-col :span="22">
                      <el-input
                              placeholder="输入部门名称"
                              size="small"
                              v-model.trim="sesrchParas.dep"
                              clearable
                              style="margin-right: 10px;width: 300px;"/>
                      </el-input>
                      <el-input
                              placeholder="输入工作中心名称"
                              size="small"
                              v-model.trim="sesrchParas.wco"
                              clearable
                              style="margin-right: 10px;width: 300px;">
                      </el-input>
                      <el-input
                              placeholder="输入设备名称"
                              size="small"
                              v-model.trim="sesrchParas.devname"
                              clearable
                              style="margin-right: 10px;width: 300px;">
                          <el-button slot="append" icon="el-icon-search" @click="getDataList()"/>
                      </el-input>
                      <el-button-group>
                          <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                              <el-button class="reset-btn"
                                          type="primary"
                                          size="small"
                                          icon="el-icon-refresh"
                                          @click="refresh()">
                              </el-button>
                          </el-tooltip>
                      </el-button-group>
                  </el-col>
              </div>
          </el-row>
          <el-table
                  ref="singleTable"
                  @row-dblclick="handleTableRow"
                  size="medium"
                  border
                  row-key="id"
                  highlight-current-row
                  :data="dataList"
                  style="width: 100%;margin-top: 20px;height:750"
                  :max-height="750"
                  v-loading="dataListLoading">
              <el-table-column
                      prop="DEP"
                      align="center"
                      label="部门名称">
              </el-table-column>
              <el-table-column
                      prop="WCO"
                      align="center"
                      label="工作中心"
                      :show-overflow-tooltip="true"
                      disable>
              </el-table-column>
              <el-table-column
                      prop="NAME"
                      align="center"
                      label="设备名称">
              </el-table-column>
              <el-table-column
                      prop="CODE"
                      align="center"
                      label="设备编码"
                      :show-overflow-tooltip="true"
                      disable>
              </el-table-column>
              <el-table-column v-for="MONTH in months" :key="MONTH" :prop="MONTH" :label="MONTH" align="center">
                <el-table-column align="center" label="负荷" :prop="MONTH">
                    <template slot-scope="{row}">
                        <span>
                          {{getLoad(row.CODE,MONTH)}}
                        </span>
                    </template>
                </el-table-column>
                <el-table-column align="center" label="能力" :prop="MONTH">
                    <template slot-scope="{row}">
                        <span>
                          {{getCapacity(row.CODE,MONTH)}}
                        </span>
                    </template>
                </el-table-column>
                <el-table-column align="center" label="负荷率(%)" :prop="MONTH">
                    <template slot-scope="{row}">
                                         <span :class="{'red':isOverload(row.CODE,MONTH)}">    
                        <!-- <span :class="{'red':isOverload(row.CODE,MONTH),'yellow':isUnderload(row.CODE,MONTH)}"> -->
                          {{getLoadRate(row.CODE,MONTH)}}
                        </span>
                    </template>
                </el-table-column>
              </el-table-column>
          </el-table>
          <div style="text-align: center">
              <el-pagination  class="pagination"          
                      @size-change="sizeChangeHandle"
                      :current-page="current"
                      background
                      :page-size="size"
                      :total="total"
                      layout="total, sizes, prev, pager, next, jumper"
                      @current-change="currentChangeHandle">
              </el-pagination>
          </div>
      </div>
        </article>
</template>
​
<script>
  import addOrUpdate from '../components/BurdenTasks'
  export default {
      name: "DeviceTask",
      data() {
          return {
            sesrchParas: {
              dep: "",
              wco: "",
              devnane: "",
            },
            dataList:[{DEP:'部门1',WCO:'工作中心1',NAME:'设备1',CODE:'E001'},
                      {DEP:'部门1',WCO:'工作中心1',NAME:'设备2',CODE:'E002'},
                      {DEP:'部门1',WCO:'工作中心1',NAME:'设备3',CODE:'E003'}],
            loads:[{CODE:'E001',MONTH:'2023年1月',VALUE1:20,VALUE2:30},
                   {CODE:'E001',MONTH:'2023年2月',VALUE1:20,VALUE2:40},
                   {CODE:'E001',MONTH:'2023年3月',VALUE1:20,VALUE2:50},
                   {CODE:'E002',MONTH:'2023年1月',VALUE1:20,VALUE2:50},
                   {CODE:'E002',MONTH:'2023年2月',VALUE1:20,VALUE2:40},
                   {CODE:'E002',MONTH:'2023年3月',VALUE1:20,VALUE2:30},
                   {CODE:'E003',MONTH:'2023年1月',VALUE1:20,VALUE2:50},
                   {CODE:'E003',MONTH:'2023年2月',VALUE1:20,VALUE2:20},
                   {CODE:'E003',MONTH:'2023年3月',VALUE1:20,VALUE2:10}
                   ],
              dataListLoading: false,
              visible: false,
              currentOrgGroupId: '',
              pageIndex:1,
              pageSize:10,
              current: 1,
              size: 50,
              total: 0,
              //message实例容器  用于关闭上一个message
              messageBox: null,
              choseData:'',
              selectProject:'',
              DeviceResult:{
                  maDesmac:'',
                  maCodice:'' ,
              },
              search: '',
          }
      },
      components: {
          addOrUpdate,
      },
      computed:{
          months() {
                    return [...new Set([...this.loads].map((item)=>item.MONTH))];
                  },
          getLoad() {
                    return (CODE,MONTH)=>{
                      const load =this.loads.find((item)=>item.CODE===CODE&&item.MONTH===MONTH);
                      return load?load.VALUE2:'-'
                    };
                    },
          getCapacity() {
                    return (CODE,MONTH)=>{
                      const load =this.loads.find((item)=>item.CODE===CODE&&item.MONTH===MONTH);
                      return load?load.VALUE1:'-'
                    };
                    },
          getLoadRate() {
                    return (CODE,MONTH)=>{
                      const load =this.loads.find((item)=>item.CODE===CODE&&item.MONTH===MONTH);
                      // const capacity =this.capacities.find((item)=>item.CODE===CODE&&item.MONTH===MONTH);
                      if(load){
                        return ((load.VALUE2/load.VALUE1)*100).toFixed(1);
                      }
                    };
                    },
          // getCapacity() {
          //           return (CODE,MONTH)=>{
          //             const capacity =this.capacities.find((item)=>item.CODE===CODE&&item.MONTH===MONTH);
          //             return capacity?capacity.value:'-'
          //           };
          //           },
          // getLoadRate() {
          //           return (CODE,MONTH)=>{
          //             const load =this.loads.find((item)=>item.CODE===CODE&&item.MONTH===MONTH);
          //             const capacity =this.capacities.find((item)=>item.CODE===CODE&&item.MONTH===MONTH);
          //             if(load&&capacity){
          //               return ((load.value/capacity.value)*100).toFixed(1);
          //             }else{
          //             return capacity?capacity.value:'-'
          //             }
          //           };
          //           },
      },
      created() {
          this.getDataList();
      },
      methods: {

          open() {
              this.visible = true;
              this.getDataList();
          },
          // 每页数
          sizeChangeHandle(val) {
              this.size = val;
              this.current = 1;
              this.getDataList();
          },
          // 当前页
          currentChangeHandle(type, currentPage, pageSize) {
              this.current = type;
              this.getDataList();
             
          },
          closeHandle() {
              this.selectProject = [];
          },
          refresh() {
              this.search = '';
              this.getDataList()
          }, 
          // handleTableRow(val){
          //     this.choseData = val;
          //     this.$emit('selectProjectbg',this.choseData);
          //     this.visible = false;
          // },
          
          getDataList() {
              this.dataList = [];
              this.sesrchParas.dep = this.sesrchParas.dep.replace(/\s*/g, "");
              this.sesrchParas.wco = this.sesrchParas.wco.replace(/\s*/g, "");
              this.sesrchParas.devnane = this.sesrchParas.devnane.replace(/\s*/g, "");
              var searchjson = JSON.stringify(this.sesrchParas);
              this.dataListLoading = true;
              this.appHttp({
                  url: this.appHttp.adornAppUrl('/ApsBom/queryMonthBurden'),
                  method: 'get',
                  params: this.appHttp.adornParams({
                      'current': this.current,
                      'size': this.size,
                      'search': searchjson,
                  })
              }).then(({data}) => {
                  if (data && data.code === 40000) {
                      if (data.page !== undefined) {
                          debugger;
                          this.loads = data.page.records;
                          var codeList=[];
                          for (var i = 0; i < data.page.records.length; i++) {
                              if (codeList.indexOf(data.page.records[i].CODE)==-1) {
                               this.dataList.push(data.page.records[i]);
                               codeList.push(data.page.records[i].CODE);
                            }
                          }
                          this.total = data.page.total
                      } else {
                          this.loads = [];
                          this.total = 0
                      }
                  } else {
                      this.dataList = [];
                  }
                  this.dataListLoading = false;
              })
          },
          isOverload(CODE,MONTH){
            const loadRate=parseFloat(this.getLoadRate(CODE,MONTH));
            return loadRate>100;
          },
          isUnderload(CODE,MONTH){
            const loadRate=parseFloat(this.getLoadRate(CODE,MONTH));
            return loadRate<30;
          },
          handleTableRow(row,column){
          this.openInfo(row,column);
            // const prop=column.property;
            // if(prop=='NAME'||prop=='CODE'||prop=='CODE'||prop=='DEP'){
            //   console.log('设备编码：',row.CODE);
            //   this.openInfo(row);
            // }
          },
         openInfo(row,column) {
            const prop=column.property;
            if(prop=='NAME'||prop=='CODE'||prop=='WCO'||prop=='DEP'){
            this.$nextTick(() => {
              this.$refs.addOrUpdate.init(row.CODE,'');
            });
              // console.log('设备编码：',row.CODE);
              // this.openInfo(row);
            }else{
              this.$nextTick(() => {
              this.$refs.addOrUpdate.init(row.CODE,column.property);
            }); 
            }
    },
  }
  }
</script>
<style>
.red{
  background-color: rgb(250, 14, 14);
}
.yellow{
background-color: yellow;
}
</style>
