<template>
    <article v-if="level==1">
        <single-page>
            <div slot="header">
                <vxe-toolbar custom print export :refresh="{query:this.getDataList1}">
                    <template v-slot:buttons>
                        <el-row>
                            <el-col :span="12">
                                <el-input
                                        placeholder="请输入工号名称/BOM序号/物料编码进行搜索"
                                        size="small"
                                        v-model.trim="search"
                                        clearable
                                        style="margin-right: 10px;width: 80%;">
                                    <el-button slot="append"
                                               icon="el-icon-search" @click="getDataList1"/>
                                </el-input>
                                <el-button-group>
                                    <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                                        <el-button class="reset-btn"
                                                   type="media"
                                                   size="small"
                                                   icon="el-icon-refresh"
                                                   @click="refresh1()">
                                        </el-button>
                                    </el-tooltip>
                                </el-button-group>
                            </el-col>
                        </el-row>
                    </template>
                </vxe-toolbar>
            </div>
            <div slot="body">
                <div class="bac">
                    <br />
                    &nbsp;&nbsp; &nbsp;
                    <el-button
                        type="primary"
                        round
                        size="mini"
                        class="button2"
                        @click="onPreview()"
                        >领料单预览
                    </el-button>
                    <br /><br />
                    <vxe-table
                        style="width: 98%; margin: 1%"
                        align="center"
                        size="mini"
                        show-overflow
                        export-config
                        highlight-current-row
                        highlight-current-column
                        @checkbox-change="selectionChangeHandle"
                        @checkbox-all="selectionChangeHandle"
                        resizable
                        row-key
                        border
                        :loading="dataListLoading"
                        :edit-config="{ trigger: 'click', mode: 'row' }"
                        :data="dataList"
                    >
                        <vxe-table-column type="checkbox" width="60" />
                        <vxe-table-column field="arDesart" title="序号"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="订单号"></vxe-table-column>
                        <vxe-table-column field="drawno" title="工号"></vxe-table-column>
                        <vxe-table-column field="materialSpec" title="BOM序号"></vxe-table-column>
                        <vxe-table-column field="bomCLPH" title="自制件编码"></vxe-table-column>
                        <vxe-table-column field="dbQtanec" title="零件图号"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="零件名称"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="物料编码"></vxe-table-column>
                        <vxe-table-column field="drawno" title="物料名称"></vxe-table-column>
                        <vxe-table-column field="materialSpec" title="规格型号"></vxe-table-column>
                        <vxe-table-column field="bomCLPH" title="材料牌号"></vxe-table-column>
                        <vxe-table-column field="dbQtanec" title="数量"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="备注"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="计量单位"></vxe-table-column>
                        <vxe-table-column field="drawno" title="下料尺寸"></vxe-table-column>
                        <vxe-table-column field="materialSpec" title="下料数量"></vxe-table-column>
                        <vxe-table-column field="bomCLPH" title="是否通用"></vxe-table-column>
                        <vxe-table-column field="dbQtanec" title="是否虚拟库"></vxe-table-column>

                        <!-- <vxe-table-column title="配送数量" field="qtyPs" :edit-render="{}" :show-overflow-tooltip="true">
                            <template #edit="{ row }">
                                <vxe-input v-model="row.qtyPs" type="text"></vxe-input>
                            </template>
                        </vxe-table-column>  -->
                    </vxe-table>
                    <vxe-pager
                        slot="footer"
                        perfect
                        size="small"
                        :current-page="current"
                        :page-size="size"
                        :total="total"
                        :layouts="[
                        'PrevPage',
                        'JumpNumber',
                        'NextPage',
                        'FullJump',
                        'Sizes',
                        'Total',
                        ]"
                        @page-change="currentChangeHandle">
                    </vxe-pager>
                </div>
                <div class="bac" style="margin-top: 1%">
                    <br />
                    &nbsp;&nbsp; &nbsp;
                    <el-button
                        type="success"
                        class="button2"
                        size="mini"
                        :disabled="this.buttonFlag == 0"
                        @click="sendJJYlps()">
                        配送</el-button>
                    &nbsp;&nbsp;
                    <el-button
                        type="success"
                        class="button3"
                        size="mini"
                        :disabled="this.buttonFlag == 0"
                        @click="deleteJJYlsc()">
                        删除</el-button>
                    <br /><br />
                    <vxe-table
                        style="width: 98%; margin: 1%"
                        align="center"
                        size="mini"
                        show-overflow
                        export-config
                        highlight-current-row
                        highlight-current-column
                        resizable
                        row-key
                        border
                        @checkbox-change="selectionChangeHandle1"
                        @checkbox-all="selectionChangeHandle1"
                        :loading="dataListLoading"
                        :data="dataList1"
                    >
                        <vxe-table-column type="checkbox" checked width="60" />
                        <vxe-table-column field="arDesart" title="序号"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="订单号"></vxe-table-column>
                        <vxe-table-column field="drawno" title="工号"></vxe-table-column>
                        <vxe-table-column field="materialSpec" title="BOM序号"></vxe-table-column>
                        <vxe-table-column field="bomCLPH" title="自制件编码"></vxe-table-column>
                        <vxe-table-column field="dbQtanec" title="零件图号"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="零件名称"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="物料编码"></vxe-table-column>
                        <vxe-table-column field="drawno" title="物料名称"></vxe-table-column>
                        <vxe-table-column field="materialSpec" title="规格型号"></vxe-table-column>
                        <vxe-table-column field="bomCLPH" title="材料牌号"></vxe-table-column>
                        <vxe-table-column field="dbQtanec" title="数量"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="备注"></vxe-table-column>
                        <vxe-table-column field="arDesart" title="计量单位"></vxe-table-column>
                        <vxe-table-column field="drawno" title="下料尺寸"></vxe-table-column>
                        <vxe-table-column field="materialSpec" title="下料数量"></vxe-table-column>
                        <vxe-table-column field="bomCLPH" title="是否通用"></vxe-table-column>
                        <vxe-table-column field="dbQtanec" title="是否虚拟库"></vxe-table-column>
                    </vxe-table>
                    <vxe-pager
                        style="margin-right: 24px"
                        slot="footer"
                        perfect
                        size="small"
                        :current-page="current1"
                        :page-size="size1"
                        :total="total1"
                        :layouts="[
                        'PrevPage',
                        'JumpNumber',
                        'NextPage',
                        'FullJump',
                        'Sizes',
                        'Total',
                        ]"
                        @page-change="currentChangeHandle1">
                    </vxe-pager>
                </div>
            </div>
        </single-page>
    </article>

    <!-- 领料单预览 -->
    <article v-else-if="level==2">
        <single-page>
            <div slot="header">
                <vxe-toolbar custom print export :refresh="{query:this.getDataList2}">
                    <template v-slot:buttons>
                        <el-row>
                            <el-col :span="14">
                                <el-input
                                    placeholder="请输入工号/BOM序号/物料编码/物料名称进行搜索"
                                    size="small"
                                    v-model.trim="search"
                                    clearable
                                    style="margin-right: 10px;width: 80%;">
                                <el-button slot="append"
                                            icon="el-icon-search" @click="getDataList2"></el-button>
                                </el-input>
                                <el-button-group>
                                    <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                                        <el-button class="reset-btn"
                                                type="media"
                                                size="small"
                                                icon="el-icon-refresh"
                                                @click="refresh2()">
                                        </el-button>
                                    </el-tooltip>
                                </el-button-group>
                            </el-col>
                        </el-row>
                    </template>
                    <template v-slot:tools>
                        <el-button style="margin-right: 10px;"
                                    type="primary"
                                    round
                                    size="mini"
                                    class="button2"
                                    @click="backHandle"
                                    >返回
                        </el-button>
                    </template>
                </vxe-toolbar>
            </div>
            <vxe-table
                slot="body"
                align="center"
                size="small"
                show-overflow
                :print-config={}
                :export-config={}
                highlight-current-row
                highlight-current-column
                resizable
                row-key
                :loading="dataListLoading"
                :data="dataList"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
            >
                <vxe-table-column
                    type="checkbox"
                    field="checkbox"
                    width="50"
                    fixed="left"
                ></vxe-table-column>        
                <vxe-table-column title="领料单状态" field="projectNo" :show-overflow-tooltip="true" min-width="5%">
                    <template slot-scope="scope">
                        <p v-if="scope.row.projectState === '0'">待审核</p>
                        <p v-if="scope.row.projectState === '1'">通过</p>
                    </template>
                </vxe-table-column>
                <vxe-table-column title="状态" field="projectName" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>
                <vxe-table-column title="领料单号" field="projectState" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>
                <vxe-table-column title="工号编码" field="createTime" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>      
                <vxe-table-column title="工号名称" field="qwjfq" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column> 
                <vxe-table-column title="订单号" field="protype" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>   
                <vxe-table-column title="BOM序号" field="productNo" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>     
                <vxe-table-column title="零件图号" field="productName" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>
                <vxe-table-column title="零件名称" field="shipNo" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>
                <vxe-table-column title="物料编码" field="shipOwner" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>
                <vxe-table-column title="物料名称" field="timeLimit" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>
                <vxe-table-column title="规格型号" field="mainDept" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>
                <vxe-table-column title="材料牌号" field="isOnMes" :show-overflow-tooltip="true" min-width="5%">
                </vxe-table-column>
            </vxe-table>
            <vxe-pager
                slot="footer"
                perfect
                size="small"
                :current-page="current"
                :page-size="size"
                :total="total"
                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                @page-change="currentChangeHandle"
            ></vxe-pager>
        </single-page>
    </article>
</template>

<script>
export default {
  name: "PickingList",
  data() {
    return {
      laId: "",
      //配送/删除按钮
      buttonFlag: 0,
      dataList: [],
      dataList1: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      current1: 1,
      size1: 10,
      total1: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      //勾选传到后台的数据
      paramss: [],
      paramss1: [],
      //paramsarUdm2: [],
      // paramslaId: [],
        level: '1',

    };
  },
  mounted() {
    this.laId = this.$route.query.id;
  },
  // created() {
  //   this.getDataList1();
  // },
  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList1();
    },
    sizeChangeHandle1(val) {
      this.size1 = val;
      this.current1 = 1;
      this.getDataList1();
      console.log("22222msksksksksksksksx");
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList1();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },
    currentChangeHandle1({ type, currentPage, pageSize }) {
      if (type === "current1") {
        this.current1 = currentPage;
        this.getDataList1();
      } else {
        this.sizeChangeHandle1(pageSize);
      }
    },
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramss.push(val.records[i]);
      }
    },
    selectionChangeHandle1(val) {
      this.paramss1 = [];
      //paramsarUdm2 = [];
      // paramslaId = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramss1.push(val.records[i]);
        //this.paramsarUdm2.push(val.records[i].arUdm2);
        // this.paramslaId.push(val.records[i].laId);
      }
    },
    refresh1() {
        this.search = '';
        this.getDataList1();
    },
    refresh2() {
        this.search = '';
        this.getDataList2();
    },
    backHandle() {
        this.level = '1'
    },

    getDataList1() {
      console.log("22222222222222" + this.laId);
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/dispatchJjInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          laId: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            console.log("dataList:" + JSON.stringify(data.page.records));
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },
    getDataList2() {
      // console.log("333333333333" + this.laId);
      this.dataList1 = [];

      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/dispatchJjInfopre"),
        method: "get",
        params: this.appHttp.adornParams({
          current1: this.current,
          size1: this.size,
          laId: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList1 = data.map.pageList1;
            this.total1 = data.map.total1;
            this.buttonFlag = data.map.buttonFlag;
            console.log("dataList1:" + JSON.stringify(data.map.pageList1));
            // console.log("dataList1this.dataList1:" + this.dataList1);
            // console.log("dataList1-this.total1:" + this.total1);
          } else {
            this.dataList1 = [];
            this.total1 = 0;
            console.log(
              "dataList1000000:" + JSON.stringify(data.map.pageList1)
            );
          }
        } else {
          this.dataList1 = [];
        }
        this.dataListLoading = false;
      });
    },

    onPreview() {
        this.level = '2'

      //console.log("123456paramss" + JSON.stringify(this.paramss));
      // console.log("123456length" + this.paramss.length);
      
    //   this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    //   if (this.paramss.length == 0) {
    //     alert("请选择要预览的记录");
    //     return;
    //   }
    //   console.log("123456paramss" + JSON.stringify(this.paramss));
    //   for (var p in this.paramss) {
    //     if (
    //       this.paramss[p].qtyPs === "" ||
    //       this.paramss[p].qtyPs === null ||
    //       this.paramss[p].qtyPs === "0"
    //     ) {
    //       console.log("111");
    //       alert("请填写配送数量！");
    //       return;
    //     }
    //   }
    //   this.appHttp({
    //     url: this.appHttp.adornAppUrl("/OperatorProblem/JJPreview"),
    //     method: "get",
    //     params: this.appHttp.adornParams({
    //       paramss: JSON.stringify(this.paramss),
    //       laId: this.laId,
    //       userName: this.userInfo.user.userName,
    //     }),
    //   }).then(({ data }) => {
    //     if (data && data.code === 40000) {
    //       this.getDataList1();
    //       alert(data.info);
    //     }
    //   });
    },

    sendJJYlps() {
      //alert("配送");
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/JJPreviewPs"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList1();
          alert(data.info);
        }
      });
    },

    deleteJJYlsc() {
      //  alert("删除");
      // console.log("123456paramss" + JSON.stringify(this.paramss1));
      // console.log("123456length" + this.paramss1.length);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.paramss1.length == 0) {
        alert("请选择要删除的记录");
        return;
      }
      console.log("123456删除paramss" + JSON.stringify(this.paramss1));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/JJPreviewdel"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss1: JSON.stringify(this.paramss1),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList1();

          alert(data.info);
        }
      });
    },
  },
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

.el-button--mini,
.el-button--mini.is-round {
  padding: 7px 1px;
}
.button {
  color: #2d6be9;
  background-color: #eaf0fc;
  border-color: #eaf0fc;
  width: 80px;
}
.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 90px;
}

.button3 {
  color:black;
  border-color:rgb(197, 195, 195);
  background-color: #fff;
  width: 90px;
}
.bac {
  background-color: white;
  /* margin-top: 1%; */
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.textinput {
  width: 170px;
}
</style>