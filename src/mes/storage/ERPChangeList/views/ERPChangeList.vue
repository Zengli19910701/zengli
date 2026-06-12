<template>
  <article>
    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" :model="formDataList" label-width="88px">
           <div style="display: flex">
                <div style="text-align: left; flex: 1">
          <el-form-item label="工号名称" prop="PROJECTNAME">
            <el-input
              
              clearable
              v-model="formDataList.PROJECTNAME"
              placeholder="请输入工号名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="订单号" prop="SCNUM">
            <el-input
              
              clearable
              v-model="formDataList.SCNUM"
              placeholder="请输入订单号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>

          <el-form-item label="零件名称" prop="ARDESART">
            <el-input
              
              clearable
              v-model="formDataList.ARDESART"
              placeholder="请输入零件名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>

          <el-form-item label="物料编码" prop="HIDEFLAG">
            <el-input
              
              clearable
              v-model="formDataList.HIDEFLAG"
              placeholder="请输入物料编码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料名称" prop="REMARK">
            <el-input
              
              clearable
              v-model="formDataList.REMARK"
              placeholder="请输入物料名称"
              @keyup.enter.native="onSubmit"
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
        :cell-style="cellStyle"
        :loading="dataListLoading"
        :data="dataList"
      >
        <vxe-table-column
          title="状态"
          field="pstatus"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="projectname"
          :show-overflow-tooltip="true"
          min-width="5%"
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
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零部件图号"
          field="arcodice"
          :show-overflow-tooltip="true"
          min-width="13%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="变更前数量"
          field="qty"
          :show-overflow-tooltip="true"
          width="85px"
        >
        </vxe-table-column>
        <vxe-table-column
          title="变更后数量"
          field="dbqtanec"
          :show-overflow-tooltip="true"
          width="85px"
        >
        </vxe-table-column>
        <vxe-table-column
          title="变更类型"
          field="cqty"
          :show-overflow-tooltip="true"
          width="74px"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="ardesart"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件编码"
          field="arudm"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料编码"
          field="hideflag"
          :show-overflow-tooltip="true"
          min-width="5%"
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
          title="工序号"
          field="lacodseq"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序名称"
          field="fname"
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
  name: "ERPChangeList",
  data() {
    return {
      formDataList: {
        PROJECTNAME: "",
        SCNUM: "",
        ARDESART: "",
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
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  methods: {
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
        url: this.appHttp.adornAppUrl("/ERPbacking/ChangeList"),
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

    cellStyle({ row, rowIndex, column, columnIndex }) {
      if (columnIndex === 0) {
        if (row.pstatus === "部分审核") {
          return {
            color: "Gold",
          };
        }
        if (row.pstatus === "预览") {
          return {
            color: "Plum",
          };
        }
        if (row.pstatus === "提交") {
          return {
            color: "Snow3",
          };
        }
        if (row.pstatus === "通过") {
          return {
            color: "green",
          };
        }
        if (row.pstatus === "不通过") {
          return {
            color: "Purple",
          };
        }
        if (row.pstatus === "退料") {
          return {
            color: "ForesGreen",
          };
        }
      }
      if (columnIndex === 7) {
        if (row.cqty === "减少") {
          return {
            color: "red",
          };
        }
        if (row.cqty === "增加") {
          return {
            color: "green",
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


</style>