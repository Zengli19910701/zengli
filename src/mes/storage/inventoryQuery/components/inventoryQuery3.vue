<template>
  <article  v-if="buttonFlag === '2'">
    <single-page>
      <div slot="header" class="plist">
        <el-form :inline="true" :model="formDataList" label-width="88px">
           <div style="display: flex">
                <div style="text-align: left; flex: 1; margin-left:20px">
          <el-form-item label="条码/二维码" prop="ERPCODE">
            <el-input
              
              clearable
              v-model="formDataList.ERPCODE"
              
              placeholder="请输入条码/二维码"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料编码" prop="WLBM">
            <el-input
              
              clearable
              v-model="formDataList.WLBM"
              
              placeholder="请输入物料编码"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料名称" prop="WLMC">
            <el-input
              
              clearable
              v-model="formDataList.WLMC"
              
              placeholder="请输入物料名称"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="回收人" prop="FSUSER" label-width="75px">
            <el-select
              clearable
              v-model="formDataList.FSUSER"
              filterable
              default-first-option
              placeholder="请选择回收人"
              size="small"
              
            >
              <el-option
                v-for="item in FSUserData"
                :key="item.FSUSER"
                :label="item.FSUSERN"
                :value="item.FSUSER"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="起始时间">
            <el-input
              style="width:162px"
              type="date"
              clearable
              v-model="formDataList.fbDateBegin"
              placeholder="起始时间"
            >
            </el-input></el-form-item>
        <el-form-item label="结束时间">
            <el-input
              style="width:162px"
              type="date"
              clearable
              v-model="formDataList.fbDateEnd"
              placeholder="结束时间"
            >
            </el-input
          ></el-form-item>

       <el-button
            type="primary"
            icon="el-icon-search"
            round
            @click="onSubmit"
            style="background-color:#409Eff;color:#fff;margin-left:40px;;margin-bottom:10px"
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
      >
        <vxe-table-column type="seq" title="序号" width="58"></vxe-table-column>
        <vxe-table-column
          title="ERP条码"
          field="erpCode"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料名称"
          field="wlmc"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料编码"
          field="wlbm"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="规格"
          field="gg"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="型号"
          field="xh"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="回收数量"
          field="sl"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计量单位"
          field="jldw"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="品牌"
          field="pp"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="回收人"
          field="hsrmc"
          :show-overflow-tooltip="true"
          min-width="5%"
          width="127"
        >
        </vxe-table-column>
        <vxe-table-column
          title="回收时间"
          field="hssj"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="备注"
          field="bz"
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
  name: "inventoryQuery3",
  data() {
    return {
      buttonFlag: "",
      FSUserData: [],
      formDataList: {
        ERPCODE: "",
        WLBM: "",
        WLMC: "",
        FSUSER: "",
        fbDateBegin: "",
        fbDateEnd: "",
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
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  methods: {
    setButtonFlag(arg) {
      this.buttonFlag = arg;
      if (arg === "2") {
        this.getFSUserData();
        // this.getDataList();
      }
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

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      var json = JSON.stringify(this.formDataList);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/inventoryQuery/gethslist"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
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

    onSubmit() {
      this.current = 1;
      this.getDataList();
    },

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.FSUserData = data.map.FSUsernlist;
          } else {
            this.FSUserData = [];
          }
        } else {
          this.FSUserData = [];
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


</style>