<template>
  <article  v-if="buttonFlag === '1'">
    <single-page>
      <div slot="header" class="plist">
      
        <el-form :inline="true" :model="formDataList" label-width="88px">
           <div style="display: flex">
                <div style="text-align: left; flex: 1">
              <el-form-item
                label="工号名称"
                prop="PROJECTNAME"
                
              >
                <el-input
                  
                  clearable
                  v-model="formDataList.PROJECTNAME"
                  placeholder="请输入工号名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="订单号" prop="SCNUM">
                <el-input
                  
                  clearable
                  v-model="formDataList.SCNUM"
                  placeholder="请输入订单号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="BOM序号" prop="BOMORDER">
                <el-input
                  
                  clearable
                  v-model="formDataList.BOMORDER"
                  placeholder="请输入BOM序号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="零件图号" prop="ARCODICE">
                <el-input
                  clearable
                  v-model="formDataList.ARCODICE"
                  placeholder="请输入零件图号"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="零件名称" prop="ARDESART">
                <el-input
                  
                  clearable
                  v-model="formDataList.ARDESART"
                  placeholder="请输入零件名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
          
            
              <el-form-item label="领料单号" prop="PICKINGNO">
                <el-input
                  
                  clearable
                  v-model="formDataList.PICKINGNO"
                  placeholder="请输入领料单号"
                  @keyup.enter.native="onSubmit"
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
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="物料编码" prop="HIDEFLAG" >
                <el-input
                  
                  clearable
                  v-model="formDataList.HIDEFLAG"
                  placeholder="请输入物料编码"
                  @keyup.enter.native="onSubmit"
                >
                </el-input> </el-form-item
            >
              <el-form-item label="物料名称" prop="REMARK">
                <el-input
                  
                  clearable
                  v-model="formDataList.REMARK"
                  placeholder="请输入物料名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
           
          
            
              <el-form-item label="材料牌号" prop="CLPH">
                <el-input
                  
                  clearable
                  v-model="formDataList.CLPH"
                  placeholder="请输入物料名称"
                  @keyup.enter.native="onSubmit"
                >
                </el-input>
              </el-form-item>
          
              <el-form-item label="领料单状态" prop="LLSTATUS">
                <el-select
                  clearable
                  v-model="formDataList.LLSTATUS"
                  filterable
                  default-first-option
                  placeholder="选择状态"
                 
                >
                  <el-option label="已预览" value="0"></el-option>
                  <el-option label="已提交" value="5"></el-option>
                  <el-option label="审核通过" value="10"></el-option>
                  <el-option label="审核不通过" value="15"></el-option>
                  <el-option label="已退料" value="20"></el-option>
                </el-select>
              </el-form-item>
              <el-button
                type="primary"
                icon="el-icon-search"
                round
                
                @click="onSubmit"
                style="background-color:#409Eff;color:#fff;margin-left:40px;margin-bottom:10px"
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
        <!-- <vxe-table-column
          title="领料单状态"
          field="projectNo"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
          <template slot-scope="scope">
            <p v-if="scope.row.projectState === '0'">待审核</p>
            <p v-if="scope.row.projectState === '1'">通过</p>
          </template>
        </vxe-table-column> -->
        <vxe-table-column
          title="订单状态"
          field="status"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="领料单状态"
          field="pstatus"
          :show-overflow-tooltip="true"
          min-width="5%"
          width="92"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.pstatus === '部分审核通过'"
              >部分审核通过</el-tag
            >
            <el-tag v-if="scope.row.pstatus === '已预览'" effect="dark"
              >已预览</el-tag
            >
            <el-tag
              v-if="scope.row.pstatus === '已提交'"
              effect="dark"
              class="stat-15"
              >已提交</el-tag
            >
            <el-tag
              v-if="scope.row.pstatus === '审核不通过'"
              effect="dark"
              type="warning"
              >审核不通过</el-tag
            >
            <el-tag
              v-if="scope.row.pstatus === '已退料'"
              effect="dark"
              type="danger"
              >已退料</el-tag
            >
             <el-tag
              v-if="scope.row.pstatus === '未提领料单'"
              effect="dark"
              class="stat-48"
              >未提领料单</el-tag
            >
            <el-tag
              v-if="scope.row.pstatus === '审核通过'"
              effect="dark"
              type="success"
              >审核通过</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="领料单号"
          field="pickingno"
          :show-overflow-tooltip="true"
          min-width="5%"
          width="127"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="projectname"
          :show-overflow-tooltip="true"
          min-width="6%"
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
          title="零件图号"
          field="arcodice"
          :show-overflow-tooltip="true"
          min-width="10%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="ardesart"
          :show-overflow-tooltip="true"
          min-width="9%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料编码"
          field="hideflag"
          :show-overflow-tooltip="true"
          min-width="5%"
          width="127"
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
          title="下料件数"
          field="materialqty"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="下料尺寸"
          field="materialsize"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="需求数量"
          field="xhsl"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="提交数量"
          field="qty"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="已审核数量"
          field="argeeqty"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单位"
          field="arudm"
          :show-overflow-tooltip="true"
          min-width="5%"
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
          title="规格型号"
          field="tecversionid"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="材料牌号"
          field="clph"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="BOM序号"
          field="bomorder"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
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
          title="部门"
          field="departmentNo"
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
        <vxe-table-column
          title="通用件"
          field="isGeneral"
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
  name: "pickingQuery",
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
        PICKINGNO: "",
        NAME: "",
        HIDEFLAG: "",
        REMARK: "",
        LLSTATUS: "",
        CLPH: "",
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
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/pickingListInfo"),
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
            // this.dataList1 = data.map.preList;
            // console.log(
            //   "1111111this.dataList:" + JSON.stringify(this.dataList)
            // );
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
        url: this.appHttp.adornAppUrl("/ERPPicking/getFSUserData"),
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
  },
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

.stat-15 {
  background: #4aa02c;
}
.stat-48 {
  background: #a9adaf;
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