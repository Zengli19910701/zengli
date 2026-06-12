<template>
  <div>
    <div class="bac">
      <!-- 弹窗，新增/修改-->
      <add-or-update
        ref="addOrUpdate"
        @refreshDataList="getDataList"
      ></add-or-update>
      <br />
      <el-button
        plain
        type="primary"
        round
        size="mini"
        @click="zbHandle()"
        style="margin-left: 80%"
        icon="el-icon-plus"
        >新 增 </el-button
      >&nbsp;&nbsp;
      <el-button
        plain
        type="primary"
        round
        size="mini"
        :disabled="this.buttonFlag == 0"
        @click="askForPS"
        >呼叫配送 </el-button
      >&nbsp;&nbsp;
      <el-button
        plain
        type="primary"
        round
        size="mini"
        :disabled="this.buttonFlag == 0"
        @click="getPS"
        >确认接收
      </el-button>
      <br /><br />
      <vxe-table
        align="center"
        size="mini"
        show-overflow
        highlight-current-row
        highlight-current-column
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
        resizable
        row-key
        border
        :loading="dataListLoading"
        :data="dataList"
      >
        <vxe-table-column type="checkbox" width="60" />
        <vxe-table-column field="toolid" title="刀工具编码"></vxe-table-column>
        <vxe-table-column field="toolname" title="名称"></vxe-table-column>
        <vxe-table-column field="toolpp" title="品牌"></vxe-table-column>
        <vxe-table-column field="toolgg" title="规格型号"></vxe-table-column>
        <vxe-table-column field="toolxh" title="规格型号"></vxe-table-column>
        <vxe-table-column field="toolth" title="零件图号"></vxe-table-column>
        <vxe-table-column
          field="qty"
          title="数量"
        ></vxe-table-column> </vxe-table
      ><vxe-pager
        style="margin-right: 12px"
        slot="footer"
        perfect
        size="small"
        @page-change="currentChangeHandle"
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
      ></vxe-pager>
      <br />
      <div class="bac1"><br /><br /></div>
    </div>
  </div>
</template>

<script>
import addOrUpdate from "../components/ProblemManageDGJwin";

export default {
  name: "ProblemManageDGJ",
  data() {
    return {
      //配送/删除按钮
      laId: "",
      buttonFlag: 1,
      dataList: [],
      dataList1: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 18,
      total: 0,
      current1: 1,
      size1: 18,
      total1: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      //勾选传到后台的数据
      paramss: [],
      paramss1: [],
    };
  },
  components: {
    addOrUpdate,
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
      //console.log("22222msksksksksksksksx");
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

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramss.push(val.records[i]);
      }
    },

    //刀工具新增
    zbHandle() {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.onQue(this.laId);
      });
      //this.getDataList();
    },

    //刀工具清单
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/processTools"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          smid: this.laId,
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

    //呼叫配送
    askForPS() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/setpstime"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.id,
          ty: "ZPDGJ",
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
          ty: "ZPDGJ",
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