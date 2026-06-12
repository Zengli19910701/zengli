<template>
  <article >
    <!-- <div> -->
      <!-- <vxe-toolbar custom print export > -->
        <!-- <template v-slot:buttons> -->
          <div slot="header"  style="padding-top: 16px" class="plist">
          <el-form
            :inline="true"
            :model="formInline"
           label-width="88px"
          >
           <div style="display: flex">
                <div style="text-align: left; flex: 1">

                
            <el-form-item label="创建人:" >
              <el-input
                clearable
                v-model="formInline.username"
                placeholder="请输入创建人"
                @keyup.enter.native="onSubmit"
              ></el-input>
            </el-form-item>
            <el-form-item label="工号:">
              <el-input
                clearable
                v-model="formInline.projectname"
                placeholder="请输入工号"
                @keyup.enter.native="onSubmit"
              ></el-input>
            </el-form-item>
            <el-form-item label="批次号:">
              <el-input
                clearable
                v-model="formInline.olcodice"
                placeholder="请输入批次号"
                @keyup.enter.native="onSubmit"
              ></el-input>
            </el-form-item>
            <el-button 
            round
             size="mini" type="primary" 
             icon="el-icon-search"
            style="background-color:#409Eff;color:#fff;margin-left:40px"
            @click="onSubmit"
              >查 询</el-button
            >
            <el-button 
            plain
            round
             icon="el-icon-refresh"
            type="primary" size="mini" @click="refresh()"
              >重 置
            </el-button>
           </div></div>
          </el-form></div>
        <!-- </template> -->
      
      <!-- </vxe-toolbar> -->
    <!-- </div> -->
  
      <div slot="body">
       <vxe-toolbar custom print export >
         <template v-slot:tools>
          <vxe-button
            title="新增"
            type="submit"
            :circle="true"
            @click="addHandler()"
            style="text-align: right; margin-right: 12px;"
            icon="vxe-icon--plus"
          >
          </vxe-button>
        </template>
            </vxe-toolbar>
      <vxe-table
        border
        highlight-hover-row
        highlight-hover-column
        :print-config="{}"
        :export-config="{}"
        resizablelaStatus
        ref="table1"
        :loading="dataListLoading"
        :data="dataList"
        @checkbox-all="selectAllEvent"
        @checkbox-change="selectChangeEvent"
        @sort-change="getSortChange"
        @filter-change="filterChange"
        :filter-config="{ remote: true }"
        :sort-config="{ trigger: 'cell', orders: ['asc', 'desc', 'null'] }"
        @cell-dblclick="cellClickHandler"
      >
        <vxe-table-column
          field="checkbox"
          type="checkbox"
          width="50"
          align="center"
        >
        </vxe-table-column>
        <vxe-table-column
          field="username"
          title="申请人"
          min-width="100px"
          align="center"
        >
        </vxe-table-column>
        <vxe-table-column
          field="sqdepm"
          title="申请部门"
          min-width="100px"
          align="center"
        >
        </vxe-table-column>
        <vxe-table-column
          field="applytime"
          title="申请时间"
          width="170px"
          align="center"
          sortable
          :remote-sort="true"
        >
        </vxe-table-column>
        <vxe-table-column
          field="projectname"
          title="工号"
          min-width="100px"
          align="center"
        >
        </vxe-table-column>
        <vxe-table-column
          field="olcodice"
          title="批次号"
          min-width="100px"
          align="center"
        >
        </vxe-table-column>
        <vxe-table-column
          field="ardesart"
          title="零件名称"
          min-width="100px"
          align="center"
        >
        </vxe-table-column>
        <vxe-table-column
          field="changeformno"
          title="变更单号"
          min-width="100px"
          show-overflow
          align="center"
        >
        </vxe-table-column>
        <vxe-table-column
          field="nodeName"
          title="当前流程"
          min-width="40px"
          show-overflow
          align="center"
        >
        </vxe-table-column>
        <vxe-table-column
          field="operate"
          title="操作"
          align="center"
          min-width="50px"
        >
          <template slot-scope="scope">
            <el-button type="primary" @click="editHandler(scope.row.id)">
              查看
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
    
    <vxe-pager
      perfect
      :loading="dataListLoading"
      :current-page="pageIndex"
      :page-size="pageSize"
      :total="totalPage"
      :layouts="[
        'PrevPage',
        'JumpNumber',
        'NextPage',
        'FullJump',
        'Sizes',
        'Total',
      ]"
      @page-change="handlePageChange"
    >
    </vxe-pager>
    </div>
  </article>
</template>

<script>
import Utils from "@/utils.js";

export default {
  name: "TecTempChanged",
  inject: ["reload"],
  data() {
    return {
      formInline: {
        projectname: "",
        olcodice: "",
        username: "",
      },
      userInfo: "",
      messageBox: null,
      //表格数据
      dataList: [],
      dataListLoading: false,
      //当前页面索引
      pageIndex: 1,
      //当前页显示多少条
      pageSize: 10,
      //总页数
      totalPage: 0,
      dataListSelections: [],
    };
  },
  components: {},
  created() {
    // this.$nextTick(() => {
    //   // 手动将表格和工具栏进行关联
    //   this.$refs.table1.connect(this.$refs.tb1);
    // });
    this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    debugger;
    this.formInline.username = this.userInfo.user.realName;
    this.getDataList();
    var that = this;
    Utils.$on("fresh", function () {
      that.getDataList();
    });
  },
  mounted() {},
  destroyed() {
    Utils.$off("fresh");
  },
  methods: {
    checkColumnMethod({ column }) {
      if (column.property === "checkbox") {
        return false;
      }
      return true;
    },

    handlePageChange({ currentPage, pageSize }) {
      this.pageIndex = currentPage;
      this.pageSize = pageSize;
      this.getDataList();
    },

    onSubmit() {
      this.getDataList();
    },

    refresh() {
      this.formInline.projectname = "";
      this.formInline.olcodice = "";
      this.formInline.username = "";
      this.getDataList();
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("tecTempChanged/list/paramJson"),
        method: "post",
        data: this.appHttp.adornData({
          current: this.pageIndex,
          size: this.pageSize,
          projectname: this.formInline.projectname,
          olcodice: this.formInline.olcodice,
          username: this.formInline.username,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page.records.length > 0) {
            this.dataList = data.page.records;
            this.totalPage = data.page.total;
          } else {
            this.dataList = [];
            if (this.pageIndex > 1) {
              this.pageIndex--;
              this.getDataList();
            }
          }
          this.dataListLoading = false;
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    getSortChange({ column, property, order, $event }) {
      this.paramJson.orderField = property;
      this.paramJson.orderWay = order;
      this.getDataList();
    },

    filterChange({ column, property, values, datas, filters, $event }) {
      filters.forEach((item, index) => {
        if (item.datas.length > 0) {
          if (this.paramJson.filterInfo.length > 0) {
            let index1 = this.paramJson.filterInfo.findIndex(
              (item1) => item1.type === item.datas[0].type
            );
            // 判断paramJson是否已存在该筛选字段
            if (index1 > -1) {
              this.paramJson.filterInfo.splice(index1, 1);
            }
          }
          this.paramJson.filterInfo.push({
            type: item.datas[0].type,
            field: item.property,
            dynamicItem: item.datas[0].dynamicItem,
          });
        } else {
          // 判断是否已存在该筛选
          let index2 = this.paramJson.filterInfo.findIndex(
            (item2) => item2.field === item.property
          );
          if (index2 > -1) {
            this.paramJson.filterInfo.splice(index2, 1);
          }
        }
      });
      this.getDataList();
    },

    selectChangeEvent(a) {
      this.dataListSelections = [];
      this.dataListSelections = a.selection;
    },

    selectAllEvent(a) {
      this.dataListSelections = [];
      this.dataListSelections = a.selection;
    },

    addHandler() {
      this.$router.openTaskWindow({ flowCode: "TepTechChangeApplication" });
    },

    editHandler(id) {
      this.$router.openTaskWindow({
        formId: id,
        flowCode: "TepTechChangeApplication",
      });
    },

    cellClickHandler(data) {
      // this.$router.openTaskWindow({ formId: data.row.id, flowCode: data.row.flowCode });
      // this.$router.createDynamicRoute(
      //   {
      //     //路由名称
      //     name: data.row.id,
      //     //路由地址
      //     path: data.row.id,
      //     //引用组件地址
      //     url: "platform/common/components/processShell@v2.2.1/index.vue",
      //     //标签页 title
      //     title: "借书申请" + "-" + data.row.applytime.substring(0, 10),
      //   },
      //   { formId: data.row.id, flowCode: data.row.flowCode }
      // );
    },
  },
};
</script>

<style scoped>
</style>