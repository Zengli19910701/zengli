<template>
  <article >
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <!-- <SelectGroup ref="SelectGroup" @refreshDataList="getDataList"></SelectGroup> -->

    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" :model="formDataList"  label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
          <el-form-item label="工号名称">
            <el-input
              
              clearable
              v-model="formDataList.coDescom"
              placeholder="请输入工号名称"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-form-item label="订单号">
            <el-input
              
              clearable
              v-model="formDataList.rcCodice"
              placeholder="请输入订单号"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-form-item label="零件图号">
            <el-input
              
              clearable
              v-model="formDataList.arCodice"
              placeholder="请输入零件图号"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-form-item label="零件名称">
            <el-input
              
              clearable
              v-model="formDataList.arDesart"
              placeholder="请输入零件名称"
            >
            </el-input> </el-form-item
          >&nbsp;&nbsp;
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            class="button"
            @click="onSubmit"
            style="background-color:#409Eff;color:#fff;margin-left:2%;margin-bottom:10px"
            >查 询
          </el-button>
          <!-- <el-button style="weigth" size="small"  type="primary" @click="onSubmit"
            >查询</el-button
          > -->
          </div>
            
          </div>
        </el-form>
      </div>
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
        :cell-style="cellStyle"
        :loading="dataListLoading"
        :data="dataList"
      >
        <vxe-table-column
          fixed="left"
          header-align="center"
          align="center"
          title="操作"
          width="110px"
        >
          <template slot-scope="scope">
            <el-button size="mini" type="primary" @click="zbHandle(scope.row)"
              >钳工分派</el-button
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="任务状态"
          field="laStatus"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="coDescom"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="工作订单"
          field="olCodice"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="arCodice"
          :show-overflow-tooltip="true"
          min-width="4%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="arDesart"
          :show-overflow-tooltip="true"
          min-width="4%"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序名称"
          field="opDesope"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序属性"
          field="cpAttribute"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="数量"
          field="laQntprv"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="定额工时"
          field="cpRaTime"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计划开始时间"
          field="laDtinprv"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="计划结束时间"
          field="laDtfiprv"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>

        <vxe-table-column
          title="任务ID"
          field="laId"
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
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../components/FitterDispatchPopWindow";
import Utils from "@/utils.js";

export default {
  name: "FitterDispatch",
  data() {
    return {
      formDataList: {
        coDescom: "",
        rcCodice: "",
        arCodice: "",
        arDesart: "",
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
  components: {
    addOrUpdate,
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
      this.formDataList.coDescom = this.formDataList.coDescom.replace(
        /\s*/g,
        ""
      );
      this.formDataList.rcCodice = this.formDataList.rcCodice.replace(
        /\s*/g,
        ""
      );
      this.formDataList.arCodice = this.formDataList.arCodice.replace(
        /\s*/g,
        ""
      );
      this.formDataList.arDesart = this.formDataList.arDesart.replace(
        /\s*/g,
        ""
      );
      var json = JSON.stringify(this.formDataList);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/FitterDispatch"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
          //userId: this.userInfo.user.userName,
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
        }
        this.dataListLoading = false;
      });
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
    },

    zbHandle(row) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(row.laId);
      });
      this.getDataList();
    },

    cellStyle({ row, rowIndex, column, columnIndex }) {
      if (columnIndex === 1) {
        if (row.laStatus === "加工开始") {
          return {
            color: "Gold",
          };
        }
        if (row.laStatus === "已派工") {
          return {
            color: "green",
          };
        }
        if (row.laStatus === "已领取") {
          return {
            color: "Plum",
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

.bac {
  background-color: white;
  margin-top: 1%;
  width: 100%;
}
.textinput {
  width: 170px;
}
</style>