<template>
  <article >
    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        
            <el-form
              :inline="true"
              :model="formDataList"
              label-width="88px"
            >
            <div style="display: flex">
                <div style="text-align: left; flex: 1">
              <el-form-item label="工号名称" prop="coDescom">
                <el-input
                  
                  clearable
                  v-model="formDataList.coDescom"
                  @keyup.enter.native="onSubmit"
                  placeholder="请输入工号名称"
                >
                </el-input> </el-form-item
              >
              <el-form-item label="设备" prop="maDesmac">
                <el-input
                  
                  clearable
                  v-model="formDataList.maDesmac"
                  placeholder="请输入设备名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
              >
              <el-form-item label="批次号" prop="olCodice">
                <el-input
                  
                  clearable
                  v-model="formDataList.olCodice"
                  placeholder="请输入批次号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
              >
              <el-form-item label="起始时间">
                <el-input
                  style="width:120%"
                  type="date"
                  clearable
                  v-model="formDataList.fbDateBegin"
                  placeholder="起始时间"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
                </el-form-item>&nbsp; &nbsp;&nbsp;&nbsp;
              <el-form-item label="结束时间">
                <el-input
                  style="width:120%"
                  type="date"
                  clearable
                  v-model="formDataList.fbDateEnd"
                  placeholder="结束时间"
                  @keyup.enter.native="onSubmit"
                >
                </el-input
              ></el-form-item>
              &nbsp;&nbsp;&nbsp;&nbsp;
              
              <el-button
                type="primary"
                icon="el-icon-search"
                round
                size="mini"
                style="background-color:#409Eff;color:#fff;margin-left:40px;margin-bottom:10px"
                @click="onSubmit"
                
                >查 询
              </el-button>
              <!-- <div style="display:inline-block;float:right">     
      <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          
          <template v-slot:tools>
              </template>
        </vxe-toolbar></div> -->
        </div>
              </div>
            </el-form>
          
       
      </div>
      <!-- <div  slot="header">
        <el-form :inline="true" :model="formDataList" style="padding-top: 15px">
          <el-form-item label="工号：">
            <el-input
              
              clearable
              v-model="formDataList.coDescom"
              placeholder="请输入工号"
            >
            </el-input> </el-form-item
          >
          <el-form-item label="设备：">
            <el-input
              
              clearable
              v-model="formDataList.rcCodice"
              placeholder="请输入设备名称"
            >
            </el-input> </el-form-item
          >
          <el-form-item label="查询时间：">
            <el-input
              
              type="date"
              clearable
              v-model="formDataList.a"
              placeholder="起始时间"
            >
            </el-input>
            -
            <el-input
              
              type="date"
              clearable
              v-model="formDataList.b"
              placeholder="结束时间"
            >
            </el-input
          ></el-form-item>
          
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            class="button"
            @click="onSubmit"
            style="padding-top: 8px"
            >查询
          </el-button>
        </el-form>
      </div> -->
      <div slot="body">
       <vxe-toolbar
       style="margin-right: 1%;padding:10px 10px 0px 0px"
        custom print export :refresh="{ query: this.getDataList }">
      
        </vxe-toolbar>
      <vxe-table
        slot="body"
        style="margin-right: 1%"
        align="center"
        size="mini"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataList"
      >
        <vxe-table-column
          title="序号"
          type="seq"
          width="60px"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="coDescom"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="批次号"
          field="olCodice"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="rcArcodice"
          :show-overflow-tooltip="true"
          min-width="4%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="arDesart"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件数量"
          field="qty"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务名称"
          field="opDesope"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备名称"
          field="maDesmac"
          sortable
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="汇报人"
          field="diNomina"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>

        <vxe-table-column
          title="汇报工时"
          field="fbTime"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计划开始时间"
          field="laDtinprv"
          sortable
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计划结束时间"
          field="laDtfiprv"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="完工时间"
          field="FactEnd"
          sortable
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="汇报时间"
          field="fbDate"
          sortable
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否跨月"
          field="isKY"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
      </vxe-table>
      <vxe-pager
        style="margin-right: 1%"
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
        @page-change="currentChangeHandle"
      ></vxe-pager>
       </div>
    </single-page>
    <br />
    <div>
      <h3 style="margin-left: 77%">工时汇总（h）：{{ hour }}</h3>
    </div>
  </article>
</template>

<script>
//import input from "../../../platform/vendor/elementui/input/src/input.vue";
import Utils from "@/utils.js";
export default {
  name: "hourQuery",
  data() {
    return {
      hour: "",
      formDataList: {
        coDescom: "",
        maDesmac: "",
        fbDateBegin: "",
        fbDateEnd: "",
        olCodice: "",
        user: "",
      },
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  created() {
    this.getDataList();
    var that = this;
    Utils.$on("demo", function () {
      that.getDataList();
    });
  },
  mounted() {},

  destroyed() {
    Utils.$off("demo");
  },
  methods: {
    functionB() {
      //console.log("12")
      this.getDataList();
    },
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
    },

    getDataList() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.formDataList.user = this.userInfo.user.userName;
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/hourQuery"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
          //userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList = data.map.page.records;
            this.total = data.map.page.total;
            this.hour = data.map.hour;
            console.log("this.dataList:" + JSON.stringify(this.dataList));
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
  },
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}


</style>