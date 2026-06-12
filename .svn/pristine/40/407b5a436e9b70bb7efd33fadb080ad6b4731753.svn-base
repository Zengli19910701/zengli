<template>
  <el-dialog
    :title="'工装刀具'"
    @close="closeHandle"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1000px"
    append-to-body
  >
    <div>
      <div>
        <el-form :inline="true" :model="formDataList">
          &nbsp; &nbsp;
          <el-form-item label="物料条码" prop="ERPCODE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ERPCODE"
              placeholder="请输入物料条码"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-form-item label="物料名称" prop="MNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.MNAME"
              placeholder="请输入物料名称"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-form-item label="规格型号" prop="GGXH">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.GGXH"
              placeholder="请输入规格型号"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            class="button"
            @click="getDataList()"
            style="padding-top: 8px"
            >查询
          </el-button>
          &nbsp;&nbsp; &nbsp; &nbsp; &nbsp; &nbsp;

          <!-- <el-button
            slot="append"
            icon="el-icon-search"
            @click="getDataList()"
          /> -->

          <el-button type="primary" class="button2" @click="dataFormSubmit()"
            >确认</el-button
          >
        </el-form>
        <el-table
          ref="singleTable"
          @row-dblclick="handleTableRow"
          @current-change="handleCurrentChange"
          @select-all="selectAll"
          size="medium"
          border
          row-key="id"
          highlight-current-row
          :data="dataList"
          style="width: 100%; "
          v-loading="dataListLoading"
        >
          <el-table-column
            prop="mname"
            align="center"
            label="物料名称"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="erpcode"
            align="center"
            label="物料条码"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="ggxh"
            align="center"
            label="规格型号"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="psname"
            align="center"
            label="库位编码"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="qty"
            align="center"
            label="数量"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <!-- <el-table-column
            prop="devname"
            align="center"
            label="设备名称"
            :show-overflow-tooltip="true"
            disable
          >
          </el-table-column> -->
        </el-table>
        <el-pagination
          class="pagination"
          @size-change="sizeChangeHandle"
          :current-page="current"
          background
          :page-size="size"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @current-change="currentChangeHandle"
        >
        </el-pagination>
      </div>
    </div>
  </el-dialog>
</template>
​
<script>
export default {
  name: "selectERPCODE",
  data() {
    return {
      userInfo: "",
      dataList: [],
      formDataList: {
        ERPCODE: "",
        MNAME: "",
        GGXH: "",
      },
      dataListLoading: false,
      visible: false,
      currentOrgGroupId: "",
      pageIndex: 1,
      pageSize: 10,
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,

      setDeviceResult: [],
      DeviceResult: {
        mname: "",
        erpcode: "",
        ggxh: "",
        psname: "",
        qty: "",
      },
      search: "",
    };
  },
  components: {},
  created() {
    //this.getDataList();
  },
  methods: {
    open() {
      this.visible = true;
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
      this.setDeviceResult = [];
    },
    // refresh() {
    //   this.search = "";
    //   this.getDataList();
    // },

    handleCurrentChange(val) {
      this.DeviceResult.mname = val.mname;
      this.DeviceResult.erpcode = val.erpcode;
      this.DeviceResult.ggxh = val.ggxh;
      this.DeviceResult.psname = val.psname;
      this.DeviceResult.qty = val.qty;
      this.setDeviceResult.push(JSON.parse(JSON.stringify(this.DeviceResult)));
    },
    handleTableRow(val) {
      this.handleCurrentChange(val);
      this.dataFormSubmit();
    },
    selectAll(selection) {
      if (selection.length > 1) {
        selection.length = 1;
      }
    },

    dataFormSubmit() {
      this.$emit("setDeviceResult", this.setDeviceResult);
      this.visible = false;
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/kniftoolsManage/erpcode"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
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
  },
};
</script>

<style scoped>

/* el-input禁用后字体颜色不变 */
.el-input /deep/ .el-input__inner{
  color: rgb(83, 80, 80) !important;
  cursor: pointer;
}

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
  width: 80px;
}
.bac {
  background-color: white;
  margin-top: 1%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.textinput {
  width: 155px;
}
</style>
