<template>
  <article>
    <single-page >
      <!-- <div slot="header">
        <vxe-toolbar
          style="height: 35px; margin-right: 1%"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
        </vxe-toolbar>
      </div> -->
      <div slot="header" style="padding-top: 16px;margin-left:14px" class="plist">
        <el-form :inline="true" :model="formDataList" label-width="88px">
          <el-form-item label="工号名称" prop="PROJECTNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.PROJECTNAME"
              placeholder="请输入工号名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料编码" prop="HIDEFLAG">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.HIDEFLAG"
              placeholder="请输入物料编码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料名称" prop="REMARK">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.REMARK"
              placeholder="请输入物料名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="ERP条码" prop="ERPCODE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ERPCODE"
              placeholder="请输入ERP条码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="零件名称" prop="ARDESART">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ARDESART"
              placeholder="请输入零件名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="库位名称" prop="PSNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.PSNAME"
              placeholder="请输入库位名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          &nbsp;&nbsp;&nbsp;&nbsp;<el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            class="button"
            @click="onSubmit"
            style="background-color:#409Eff;color:#fff;margin-left:20px;margin-bottom:10px"
            >查 询
          </el-button>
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
        <vxe-table-column
          title="工号名称"
          field="codescom"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="ERP条码"
          field="erpcode"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零部件图号"
          field="arcodice"
          :show-overflow-tooltip="true"
          min-width="12%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="partname"
          :show-overflow-tooltip="true"
          min-width="12%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料名称"
          field="mname"
          :show-overflow-tooltip="true"
          width="85px"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料编码"
          field="mnum"
          :show-overflow-tooltip="true"
          width="85px"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="规格型号"
          field="ggxh"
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
          title="数量"
          field="qty"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="总价格"
          field="jg"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="库位名称"
          field="psdesc"
          :show-overflow-tooltip="true"
          min-width="5%"
          sortable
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
          title="保质期到期时间"
          field="bzqdqsj"
          :show-overflow-tooltip="true"
          min-width="6%"
          sortable
        >
        </vxe-table-column>
      </vxe-table>
      </div>
      <!-- <vxe-pager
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
      ></vxe-pager> -->
    </single-page>
  </article>
</template>

<script>
export default {
  name: "bjList",
  data() {
    return {
      formDataList: {
        PROJECTNAME: "",
        ERPCODE: "",
        ARDESART: "",
        HIDEFLAG: "",
        REMARK: "",
        PSNAME: "",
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
        url: this.appHttp.adornAppUrl("/materialOut/bpbjList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          userId: this.userInfo.user.userName,
          fsearchModel: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList = data.map.pageList;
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

    onSubmit() {
      this.getDataList();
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
.bac {
  background-color: white;
  margin-left: 1%;
  margin-top: 1%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.textinput {
  width: 170px;
}
</style>