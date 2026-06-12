<template>
  <div>
      <div slot="header" style="padding-top: 7px" class="plist">
      <el-form
        :inline="true"
        :model="formDataList"
        style="padding-top: 18px; padding-left: 10px"
        label-width="98px"
      >
        <el-row>
            <el-form-item label="工号名称" prop="COCODICE">
              <el-input
                class="textinput"
                clearable
                v-model="formDataList.COCODICE"
                placeholder="请输入工号名称"
                @keyup.enter.native="onPreview"
              >
              </el-input> </el-form-item
          >
            <el-form-item label="物料名称" prop="MNAME">
              <el-input
                class="textinput"
                clearable
                v-model="formDataList.MNAME"
                placeholder="请输入物料名称"
                @keyup.enter.native="onPreview"
              >
              </el-input> </el-form-item
          >
            <el-form-item label="规格型号" prop="GGXH">
              <el-input
                class="textinput"
                clearable
                v-model="formDataList.GGXH"
                placeholder="请输入规格型号"
                @keyup.enter.native="onPreview"
              >
              </el-input> </el-form-item
          >
            <el-form-item label="托盘编号" prop="TP">
              <el-input
                class="textinput"
                clearable
                v-model="formDataList.TP"
                placeholder="请输入托盘编号"
                @keyup.enter.native="onPreview"
              >
              </el-input> </el-form-item
          >
            <el-form-item label="条码/二维码" prop="ERPCODE">
              <el-input
                class="textinput"
                clearable
                v-model="formDataList.ERPCODE"
                placeholder="请输入条码/二维码"
                @keyup.enter.native="onPreview"
              >
              </el-input> </el-form-item
            >&nbsp;&nbsp;&nbsp;
            <el-button
              type="primary"
              icon="el-icon-search"
              round
              size="mini"
              class="button"
              @click="onPreview"
              style="background-color:#409Eff;color:#fff;margin-left:20px"
              >查询
            </el-button>
          </el-row
        >
      </el-form>
      <vxe-table
        style="width: 98%; margin-left: 1%"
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
        <vxe-table-column
          title="psName"
          field="psName"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="arCodice"
          field="arCodice"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="whId"
          field="whId"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="mno"
          field="mno"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column type="checkbox" width="60" />
        <vxe-table-column type="seq" title="序号" width="60"></vxe-table-column>
        <vxe-table-column
          field="erpCode"
          title="条码/二维码"
          sortable
        ></vxe-table-column>
        <vxe-table-column
          title="coCodice"
          field="coCodice"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          field="projectname"
          title="工号名称"
          sortable
        ></vxe-table-column>
        <vxe-table-column field="mname" title="物料名称"></vxe-table-column>
        <vxe-table-column field="ggxh" title="规格型号"></vxe-table-column>
        <vxe-table-column field="tp" title="托盘号"></vxe-table-column>
        <vxe-table-column
          field="lasttime"
          title="最后操作日期"
          sortable
        ></vxe-table-column>
        <vxe-table-column field="qty" title="库存数量"></vxe-table-column>
        <!-- <vxe-table-column
          title="出库数量"
          field="outqty"
          :edit-render="{}"
          :show-overflow-tooltip="true"
        >
          <template #edit="{ row }">
            <vxe-input v-model="row.outqty" type="text"></vxe-input>
          </template>
        </vxe-table-column> -->
        <!-- <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="90"
          title="操 作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="撤销"
              icon="el-icon-refresh-left"
              @click="addPre(scope.row)"
              >撤销
            </el-button>
          </template>
        </vxe-table-column> -->
      </vxe-table>
      <!-- <vxe-pager
        style="margin-right: 24px"
        slot="footer"
        perfect
        size="small"
        @page-change="currentChangeHandle"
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
      ></vxe-pager> -->
      <el-form
        :inline="true"
        :model="formDataList"
        style="padding-top: 20px; padding-left: 40px"
      >
        <el-form-item label="接收人工号/卡号" prop="FSUSER">
          <el-input
            class="textinput"
            clearable
            v-model="formDataList.FSUSER"
            placeholder="请输入接收人工/卡号"
          >
          </el-input> </el-form-item
        ><el-form-item label="业务类型" prop="dgjOutStatus">
          <el-select
            v-model="formDataList.dgjOutStatus"
            filterable
            default-first-option
            placeholder="请选择业务类型"
            size="small"
            style="width: 90%"
          >
            <el-option
              v-for="item in statusData"
              :key="item.dgjOutStatus"
              :label="item.mc"
              :value="item.dgjOutStatus"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="目的站点" prop="eagvpositionno">
          <el-select
            v-model="formDataList.eagvpositionno"
            filterable
            default-first-option
            clearable
            placeholder="请选择目的站点"
            size="small"
            style="width: 90%"
          >
            <el-option
              v-for="item in eagvpositionlist"
              :key="item.AGVPOSITIONNO"
              :label="item.AGVPOSITIONNAME"
              :value="item.AGVPOSITIONNO"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-button
        style="margin-left:40px"        
         type="primary" size="mini" class="button2" @click="ToWMSCk()"
          >WMS出库
        </el-button>
      </el-form>
    </div>
    <div class="bac" style="margin-top: 1%">
      <br />
      <div style="margin-left: 93%">
        <!-- <el-form :inline="true" :model="formDataList">
          &nbsp;<el-form-item label="起始站点" prop="sagvpositionno">
            <el-select
              v-model="formDataList.sagvpositionno"
              filterable
              default-first-option
              clearable
              placeholder="请选择起始站点"
              size="small"
              style="width: 90%"
            >
              <el-option
                v-for="item in sagvpositionlist"
                :key="item.AGVPOSITIONNO"
                :label="item.AGVPOSITIONNAME"
                :value="item.AGVPOSITIONNO"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-button
            type="primary"
            size="mini"
            class="button2"
            icon="el-icon-check"
            @click="ToWMSRk()"
            >WMS入库
          </el-button>
        </el-form> -->
        <!-- &nbsp;&nbsp; &nbsp;
        <el-button
          type="success"
          class="button3"
          size="mini"
          icon="el-icon-refresh-left"
          @click="sendJJYlps()"
          >忽略选中项
        </el-button> -->
        <el-button
          style="margin-bottom: 4%"
          type="primary"
          size="mini"
          class="button2"
          @click="ToWMSRk()"
          >WMS入库
        </el-button>
        <!-- <el-button
          style="margin-bottom: 4%"
          type="primary"
          size="mini"
          class="button2"
          @click="ToWMSRk1()"
          >入库JIEK
        </el-button> -->
      </div>
      <vxe-table
        style="width: 98%; margin-left: 1%"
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
        :edit-config="{ trigger: 'click', mode: 'row' }"
        :loading="dataListLoading1"
        :data="dataList1"
      >
        <vxe-table-column type="checkbox" width="60" />
        <vxe-table-column
          title="whId"
          field="whId"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column type="seq" title="序号" width="60"></vxe-table-column>
        <vxe-table-column
          field="erpCode"
          title="条码/二维码"
        ></vxe-table-column>
        <vxe-table-column
          field="coCodice"
          title="coCodice"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          field="projectname"
          title="工号名称"
        ></vxe-table-column>
        <vxe-table-column field="mname" title="物料名称"></vxe-table-column>
        <vxe-table-column field="ggxh" title="规格型号"></vxe-table-column>
        <vxe-table-column
          field="lasttime"
          title="最后操作日期"
        ></vxe-table-column>
        <vxe-table-column field="qty" title="库存数量"></vxe-table-column>
        <!-- <vxe-table-column
          title="回库数量"
          field="inqty"
          :edit-render="{}"
          :show-overflow-tooltip="true"
        >
          <template #edit="{ row }">
            <vxe-input v-model="row.inqty" type="text"></vxe-input>
          </template>
        </vxe-table-column> -->
        <vxe-table-column
          title="托盘号"
          field="tp"
          :edit-render="{}"
          :show-overflow-tooltip="true"
        >
          <template #edit="{ row }">
            <vxe-input v-model="row.tp" type="text"></vxe-input>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="起始站点"
          field="qszd"
          :edit-render="{}"
          :show-overflow-tooltip="true"
        >
          <template #edit="{ row }">
            <vxe-input v-model="row.qszd" type="number"></vxe-input>
          </template>
        </vxe-table-column>
        <vxe-table-column field="mdzd" title="目的站点"></vxe-table-column>
      </vxe-table>
    </div>
  </div>
</template>

<script>
export default {
  name: "intelligenceWareout",
  data() {
    return {
      //配送/删除按钮
      // buttonFlag: 0,
      formDataList: {
        COCODICE: "",
        MNAME: "",
        GGXH: "",
        ERPCODE: "",
        eagvpositionno: "",
        FSUSER: "",
        dgjOutStatus: "",
        TP: "",
      },
      statusData: [
        { dgjOutStatus: "10", mc: "发料出库" },
        { dgjOutStatus: "8", mc: "流转出库" },
        { dgjOutStatus: "11", mc: "盘点出库" },
      ],
      dataList: [],
      dataList1: [],
      eagvpositionlist: [],
      dataListLoading: false,
      dataListLoading1: false,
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
    };
  },
  // mounted() {
  //   this.laId = this.$route.query.id;
  //   this.getDataList();
  //   this.getDataList1();
  // },
  created() {
    this.getsAGVPositionData();
  },
  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.onPreview();
      console.log("22222msksksksksksksksx");
    },
    sizeChangeHandle1(val) {
      this.size1 = val;
      this.current1 = 1;
      this.getDataList1();
      //console.log("22222msksksksksksksksx");
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        console.log("12345689" + this.current);
        this.onPreview();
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

    onPreview() {
      this.dataList = [];
      this.dataListLoading = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      var json = JSON.stringify(this.formDataList);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/intelligenceWareout/insPre"),
        method: "get",
        params: this.appHttp.adornParams({
          searchModel: json,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList = data.map.pageList;
            // this.dataList1 = data.map.preList;
            console.log(
              "1111111this.dataList:" + JSON.stringify(this.dataList)
            );
          } else {
            this.dataList = [];
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },

    ToWMSCk() {
      this.dataList1 = [];
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.paramss.length == 0) {
        alert("请选择要出库的数据");
        return;
      }
      // for (var p in this.paramss) {
      //   if (
      //     this.paramss[p].qty < this.paramss[p].outqty ||
      //     this.paramss[p].outqty <= 0
      //   ) {
      //     alert("出库数量有误！");
      //     return;
      //   }
      // }
      if (
        this.formDataList.FSUSER.length == 0 ||
        this.formDataList.dgjOutStatus.length == 0 ||
        this.formDataList.eagvpositionno.length == 0
      ) {
        alert("请将数据填写完整");
        return;
      }
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/intelligenceWareout/ToWMSCk"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss: JSON.stringify(this.paramss),
          FSUSER: this.formDataList.FSUSER,
          dgjOutStatus: this.formDataList.dgjOutStatus,
          eagvpositionno: this.formDataList.eagvpositionno,
          createuserId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.maplist !== undefined) {
            this.onPreview();
            this.dataList1 = data.maplist.rkList;
            console.log(
              "222222222this.dataList1:" + JSON.stringify(this.dataList1)
            );
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: data.maplist.msg,
              type: "success",
              duration: 1500,
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
      this.dataListLoading1 = false;
    },

    ToWMSRk() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.paramss1.length == 0) {
        alert("请选择要入库的数据");
        return;
      }
      for (var p in this.paramss1) {
        // if (
        //   this.paramss1[p].qty < this.paramss1[p].inqty ||
        //   this.paramss1[p].inqty <= 0
        // ) {
        //   alert("入库数量有误！");
        //   return;
        // }
        if (
          this.paramss1[p].tp == "" ||
          this.paramss1[p].tp == null ||
          this.paramss1[p].qszd == "" ||
          this.paramss1[p].qszd == null ||
          this.paramss1[p].qszd == 0
        ) {
          alert("请将数据填写完整");
          return;
        }
      }
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/ToWMSRk"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss: JSON.stringify(this.paramss1),
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.maplist !== undefined) {
            this.onPreview();
            this.dataList1 = data.maplist.rkList;
            console.log(
              "222222222this.dataList1:" + JSON.stringify(this.dataList1)
            );
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: data.maplist.msg,
              type: "success",
              duration: 1500,
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
      this.dataListLoading1 = false;
      // {
      //     this.getDataList();
      //     this.formDataList.code = "";
      //     this.messageBox && this.messageBox.close();
      //     this.messageBox = this.$message({
      //       message: data.msg,
      //       type: "success",
      //       duration: 1500,
      //     });
      //   } else {
      //     this.messageBox && this.messageBox.close();
      //     this.messageBox = this.$message.error(data.msg);
      //   }
      // });
    },

    // ToWMSRk1() {
    //   this.appHttp({
    //     url: this.appHttp.adornAppUrl("/AGVCalling/ToWMSRk1"),
    //     method: "get",
    //     params: this.appHttp.adornParams({
    //       userId: this.userInfo.user.userName,
    //     }),
    //   }).then(({ data }) => {
    //     if (data && data.code === 40000) {
    //         this.messageBox && this.messageBox.close();
    //         this.messageBox = this.$message({
    //           message: data.maplist.msg,
    //           type: "success",
    //           duration: 1500,
    //         });
    //     } else {
    //       this.messageBox && this.messageBox.close();
    //       this.messageBox = this.$message.error(data.msg);
    //     }
    //   });
    // },

    getsAGVPositionData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/intelligenceWareout/getzPosition"),
        method: "get",
        params: this.appHttp.adornParams({
          agvposition: this.formDataList.eagvpositionno,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.eagvpositionlist = data.map.positionlist;
            console.log(
              "SSSSSSSSSSSZD:" + JSON.stringify(this.eagvpositionlist)
            );
          } else {
            this.eagvpositionlist = [];
          }
        } else {
          this.eagvpositionlist = [];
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
.button22 {
  color: #fff;
  background-color: #2d6be9;
  width: 120px;
}
.bac {
  background-color: white;
  margin-top: 1%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.button3 {
  color: black;
  border-color: rgb(197, 195, 195);
  background-color: #fff;
  width: 90px;
}
.textinput {
  width: 170px;
}
</style>