<template>
  <article v-if="buttonFlag === '1'">
    <single-page>
      <!-- <div slot="header">
        <vxe-toolbar
          style="height: 35px"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
        </vxe-toolbar>
      </div> -->
      <div slot="header" style="padding-top: 7px" class="plist">
        <el-form  :inline="true" :model="formDataList" label-width="88px">
              <div style="display: flex">
                <div style="text-align: left; flex: 1">
              <el-form-item label="状态" prop="status">
                <el-select
                  v-model="formDataList.status"
                  filterable
                  clearable
                  default-first-option
                  placeholder="请选择状态"
                  size="small"
                  style="width: 169px"
                >
                  <el-option label="呼叫预览" value="0"></el-option>
                  <el-option label="呼叫发送" value="1"></el-option>
                  <el-option label="呼叫结束" value="2"></el-option>
                </el-select>
              </el-form-item>
            <!-- </el-col>
            <el-col :span="4"> -->
              <el-form-item label="发起人员" prop="name">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.name"
                  style="width: 169px"
                  placeholder="请输入发起人员"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
            <!-- </el-col>
            <el-col :span="4"> -->
              <el-form-item label="托盘规格" prop="agvsize">
                <el-input
                  class="input"
                  clearable
                  style="width: 169px"
                  placeholder="请输入托盘规格"
                  v-model="formDataList.agvsize"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item>
                <!-- </el-col>
            <el-col :span="4"> -->
              <el-form-item label="托盘条码" prop="stockBarcode">
                <el-input
                  class="input"
                  clearable
                  style="width: 169px"
                  placeholder="请输入托盘条码"
                  v-model="formDataList.stockBarcode"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item>
                <!-- </el-col>
            <el-col :span="8"> -->
              <el-form-item label="发起时间">
                <el-input
                style="margin-right:-20px"
                  class="textinput"
                  type="date"
                  clearable
                  v-model="formDataList.screateDate"
                  placeholder="起始时间"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
                -
                <el-input
                  class="textinput"
                  type="date"
                  clearable
                  v-model="formDataList.ecreateDate"
                  placeholder="结束时间"
                  @keyup.enter.native="onSubmit"
                >
                </el-input></el-form-item>
                <!-- </el-col>
          </el-row> -->
          <!-- <el-row>
            <el-col :span="4"> -->
              <el-form-item label="起始区域" prop="sagvposition">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.sagvposition"
                  placeholder="请输入起始区域"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
            <!-- </el-col>
            <el-col :span="4"> -->
              <el-form-item label="目的区域" prop="eagvposition">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.eagvposition"
                  placeholder="请输入目的区域"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
            <!-- </el-col>
            <el-col :span="4"> -->
              <el-form-item label="起始站点" prop="sagvpositionname">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.sagvpositionname"
                  placeholder="请输入起始站点"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
            <!-- </el-col>
            <el-col :span="4"> -->
              <el-form-item label="目的站点" prop="eagvpositionname">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.eagvpositionname"
                  placeholder="请输入目的站点"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
            <!-- </el-col>
            <el-col :span="4"> -->
              <el-form-item label="物料条码" prop="goodsCode">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.goodsCode"
                  placeholder="请输入物料条码"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
            <!-- </el-col> -->
            <!-- <el-col :span="4"> -->
              <el-button
                type="primary"
                icon="el-icon-search"
                round
                size="mini"
                @click="onSubmit"
                style="background-color:#409Eff;color:#fff;margin-left:40px"
                >查 询
              </el-button>
              <!-- </el-col> -->
          <!-- </el-row> -->
                </div>
              </div>
        </el-form>
      </div>

    <div slot="body">
      <vxe-toolbar
      style="padding:10px 10px 0px 0px"
       custom print export :refresh="{ query: this.getDataList }">
        </vxe-toolbar>
      <vxe-table
        slot="body"
        align="center"
        size="small"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataList"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
      >
        <vxe-table-column type="seq" title="序号" width="60"></vxe-table-column>
        <vxe-table-column
          title="状态"
          field="status"
          align="center"
          min-width="5%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status === '0'" effect="dark"
              >呼叫预览</el-tag
            >
            <el-tag v-if="scope.row.status === '1'" type="success" effect="dark"
              >呼叫发送</el-tag
            >
            <el-tag v-if="scope.row.status === '2'" effect="dark" type="info"
              >呼叫结束</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="呼叫人"
          field="name"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="取货区域"
          field="sagvposition"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="取货站点"
          field="sagvpositionname"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="送货区域"
          field="eagvposition"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="送货站点"
          field="eagvpositionname"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="托盘规格"
          field="agvsize"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="托盘条码"
          field="stockBarcode"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="呼叫时间"
          field="createDate"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料条码"
          field="goodsCode"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="领料数量"
          field="quantity"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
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
        @page-change="currentChangeHandle"
      ></vxe-pager>
    </div>
    </single-page>
  </article>
</template>

<script>
export default {
  name: "AGVCallquery",
  data() {
    return {
      buttonFlag: "",
      maCodiceData: [],
      formDataList: {
        status: "",
        name: "",
        agvsize: "",
        stockBarcode: "",
        screateDate: "",
        ecreateDate: "",
        sagvposition: "",
        eagvposition: "",
        sagvpositionname: "",
        eagvpositionname: "",
        goodsCode: "",
      },
      activeName: ["model"],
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
  methods: {
    setButtonFlag(arg) {
      this.buttonFlag = arg;
      if (arg === "1") {
        //this.getDataList();
      }
    },

    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
      this.getDataList1();
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
        this.getDataList1();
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
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/queryList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          searchModel: JSON.stringify(this.formDataList),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          // console.log(data);
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            console.log(
              "1111111this.dataList:" + JSON.stringify(this.dataList)
            );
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

.el-button--mini,
.el-button--mini.is-round {
  padding: 7px 1px;
}
/* .button {
  color: #2d6be9;
  background-color: #eaf0fc;
  border-color: #eaf0fc;
  width: 80px;
} */
/* .button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 90px;
} */
.bac {
  background-color: white;
  margin-left: 0%;
  margin-top: 0%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.textinput {
  width: 170px;
}
</style>