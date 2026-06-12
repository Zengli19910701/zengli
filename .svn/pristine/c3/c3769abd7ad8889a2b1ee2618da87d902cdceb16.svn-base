<template>
  <div>
    <div class="bac">
      <br />
      <el-form :model="dataForm1" label-width="80px">
        <el-row>
          <el-col :span="5">
            <el-form-item label="条码" prop="ERP_Code">
              <el-input
                clearable
                v-model="dataForm1.ERP_Code"
                placeholder="请输入条码"
                @blur="blur1"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="19">
            <el-button
              style="margin-left: 82%"
              class="button2"
              round
              plain
              type="primary"
              size="mini"
              @click="askForPS"
              >呼叫配送
            </el-button>
            <el-button
              plain
              class="button2"
              type="primary"
              round
              size="mini"
              @click="getPS"
              >确认接收
            </el-button>
          </el-col>
        </el-row>
      </el-form>

      <vxe-table
        style="width: 1590px; margin-left: 1%"
        align="center"
        size="mini"
        show-overflow
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        border
        :loading="dataListLoading"
        :data="dataList"
      >
        <vxe-table-column type="seq" title="序号" width="60"></vxe-table-column>
        <vxe-table-column field="projectno" title="工号名称"></vxe-table-column>
        <vxe-table-column field="arDesart" title="零件名称"></vxe-table-column>
        <vxe-table-column field="drawno" title="零件图号"></vxe-table-column>
        <vxe-table-column field="qtyPs" title="需求数量"></vxe-table-column>
        <vxe-table-column field="qty" title="配送数量"></vxe-table-column>
        <vxe-table-column field="psman" title="配送人"></vxe-table-column>
        <vxe-table-column
          field="psdate"
          title="配送时间"
        ></vxe-table-column> </vxe-table
      ><vxe-pager
        style="margin-right: 24px"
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
      >
        ></vxe-pager
      >
    </div>
  </div>
</template>

<script>
export default {
  name: "ProblemManageJJ",
  data() {
    return {
      laId: "",
      //配送/删除按钮
      buttonFlag: 0,
      dataForm1: {
        ERP_Code: "",
      },
      dataList: [],
      dataListLoading: false,
      current: 1,
      size: 10,
      total: 0,
      current1: 1,
      size1: 10,
      total1: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsName: "",
    };
  },
  mounted() {
    this.laId = this.$route.query.id;
    this.getDataList();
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
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/getDispatchJJList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          laId: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            console.log("dataList:" + JSON.stringify(data.page.records));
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

    //扫码确认
    blur1() {
      if (
        typeof this.dataForm1.ERP_Code == "undefined" ||
        this.dataForm1.ERP_Code == ""
      ) {
        var msg = "请录入条码或扫码。";
        this.$message.warning(msg);
        return;
      }

      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/setJJOkByQrCode"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          code: this.dataForm1.ERP_Code,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
        } else {
          this.$message.error(data.msg);
        }
      });
    },

    //呼叫配送
    askForPS() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/setpstime"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          ty: "ZPLJ",
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message.success(data.msg);
        } else {
          this.$message.error(data.msg);
        }
      });
    },

    //确认配送
    getPS() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/overpstime"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          ty: "ZPLJ",
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message.success(data.msg);
        } else {
          this.$message.error(data.msg);
        }
      });
    },
  },
};
</script>