<template>
  <article v-if="buttonFlag === '1'">
    <single-page>

      <div slot="header" class="plist">
        <el-form :inline="true" :model="formDataList" label-width="88px">
          <div style="display: flex">
                <div style="text-align: left; flex: 1">
         
              <el-form-item label="工号名称" prop="PROJECTNAME" >
                <el-input
                  
                  clearable
                  v-model="formDataList.PROJECTNAME"
                  placeholder="请输入工号名称"
                >
                </el-input> </el-form-item
            >
           
              <el-form-item label="订单号" prop="SCNUM">
                <el-input
                  
                  clearable
                  v-model="formDataList.SCNUM"
                  placeholder="请输入订单号"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="BOM序号" prop="BOMORDER">
                <el-input
                  
                  clearable
                  v-model="formDataList.BOMORDER"
                  placeholder="请输入BOM序号"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="零件图号" prop="ARCODICE">
                <el-input
                  
                  clearable
                  v-model="formDataList.ARCODICE"
                  placeholder="请输入零件图号"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="零件名称" prop="ARDESART">
                <el-input
                  
                  clearable
                  v-model="formDataList.ARDESART"
                  placeholder="请输入零件名称"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="退料单号" prop="BACKINGNO">
                <el-input
                  
                  clearable
                  v-model="formDataList.BACKINGNO"
                  placeholder="请输入退料单号"
                >
                </el-input> </el-form-item
            >
          
              <el-form-item label="创建人" prop="FSUSER">
                <el-select
                  clearable
                  v-model="formDataList.FSUSER"
                  filterable
                  default-first-option
                  placeholder="请选择创建人"
                  size="small"
                  
                >
                  <el-option
                    v-for="item in FSUserData"
                    :key="item.FSUSER"
                    :label="item.FSUSERN"
                    :value="item.FSUSER"
                  >
                  </el-option>
                </el-select> </el-form-item
            >
              <el-form-item label="部门" prop="NAME" >
                <el-input
                  
                  clearable
                  v-model="formDataList.NAME"
                  placeholder="请输入部门"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="物料编码" prop="HIDEFLAG" >
                <el-input
                  
                  clearable
                  v-model="formDataList.HIDEFLAG"
                  placeholder="请输入物料编码"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="物料名称" prop="REMARK">
                <el-input
                  
                  clearable
                  v-model="formDataList.REMARK"
                  placeholder="请输入物料名称"
                >
                </el-input>
              </el-form-item>
              &nbsp;&nbsp;&nbsp;&nbsp;<el-button
                type="primary"
                icon="el-icon-search"
                round
                @click="onSubmit"
                style="background-color:#409Eff;color:#fff;margin-left:20px;margin-bottom:10px"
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
        :cell-style="cellStyle"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
      >
        <vxe-table-column
          title="退料单状态"
          field="bstatus"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="退料单号"
          field="backingno"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="需求量"
          field="dbqtanec"
          :show-overflow-tooltip="true"
          width="65px"
        >
        </vxe-table-column>
        <vxe-table-column
          title="退库数"
          field="qty"
          :show-overflow-tooltip="true"
          width="65px"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="projectname"
          :show-overflow-tooltip="true"
          min-width="7%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="订单号"
          field="scnum"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="BOM序号"
          field="bomorder"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          :show-overflow-tooltip="true"
          min-width="12%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="ardesart"
          :show-overflow-tooltip="true"
          min-width="12%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料编码"
          field="hideflag"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料名称"
          field="remark"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="产品子项"
          field="arfiglio"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="规格型号"
          field="tecversionid"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单位"
          field="arudm"
          :show-overflow-tooltip="true"
          width="65px"
        >
        </vxe-table-column>
        <vxe-table-column
          title="虚拟库物料"
          field="isvirtual"
          :show-overflow-tooltip="true"
          min-width="5%"
          width="94"
        >
        </vxe-table-column>
        <vxe-table-column
          title="创建人"
          field="name"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="创建日期"
          field="createdate"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="库位"
          field="erpwar"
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
  name: "backingQuery",
  data() {
    return {
      buttonFlag: "",
      FSUserData: [],
      formDataList: {
        FSUSER: "",
        PROJECTNAME: "",
        SCNUM: "",
        BOMORDER: "",
        ARCODICE: "",
        ARDESART: "",
        BACKINGNO: "",
        NAME: "",
        HIDEFLAG: "",
        REMARK: "",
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
      if (arg === "1") {
        this.getFSUserData();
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
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPbacking/backingListInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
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
          this.total = 0;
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
        url: this.appHttp.adornAppUrl("/ERPbacking/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.FSUserData = data.map.FSUsernlist;
            console.log("44444444444:" + JSON.stringify(this.FSUserData));
          } else {
            this.FSUserData = [];
          }
        } else {
          this.FSUserData = [];
        }
      });
    },

    cellStyle({ row, rowIndex, column, columnIndex }) {
      if (columnIndex === 0) {
        if (row.bstatus === "预览") {
          return {
            color: "Plum",
          };
        }
        if (row.bstatus === "通过") {
          return {
            color: "green",
          };
        }
        if (row.bstatus === "不通过") {
          return {
            color: "Gold",
          };
        }
        if (row.bstatus === "待审核") {
          return {
            color: "Purple",
          };
        }
      }
    },
  },
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

.bac {
  background-color: white;
  margin-left: 0%;
  margin-top: 0%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}

</style>