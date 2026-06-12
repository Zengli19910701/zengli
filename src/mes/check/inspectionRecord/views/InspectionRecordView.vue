<template>
  <article>
    <single-check-info ref="SingleCheckInfo"></single-check-info>
    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
       
        <!-- <vxe-toolbar custom print export> -->
          <!-- <template v-slot:buttons> -->
            <el-form
              :inline="true"
              label-width="88px">
              <div style="display: flex">
                <div style="text-align: left; flex: 1">
            
                
                <el-form-item label="工号名称:">
                  <el-input
                    clearable
                    v-model="projectname"
                    placeholder="请输入工号名称"
                  ></el-input>
                </el-form-item>
                <el-form-item label="工号编码:">
                  <el-input
                    clearable
                    v-model="projectno"
                    placeholder="请输入工号编码"
                  ></el-input>
                </el-form-item>
                <el-form-item label="零件名称:">
                  <el-input
                    clearable
                    v-model="ardesart"
                    placeholder="请输入零件名称"
                  ></el-input>
                </el-form-item>
                <el-form-item label="零件图号:">
                  <el-input
                    clearable
                    v-model="arcodice"
                    placeholder="请输入零件图号"
                  ></el-input>
                </el-form-item>
              
             
                <el-form-item label="工序名称:">
                  <el-input
                    clearable
                    v-model="processName"
                    placeholder="请输入工序名称"
                  ></el-input>
                </el-form-item>
                <el-button size="mini" type="primary" 
                style="background-color:#409Eff;color:#fff;margin-left:40px"
                round
                @click="getDataList()"
                  >查 询
                </el-button>
                <el-button 
                style="margin-bottom:10px"
                type="primary" size="mini" round plain @click="refresh()"
                  >重 置
                </el-button>
                 <!-- <div style="display:inline-block;float:right">     
      <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          
          <template v-slot:tools>
              </template>
        </vxe-toolbar></div> -->
             
                </div></div>
            </el-form>
         
      </div>
       <div slot="body">
 <vxe-toolbar
 style="padding:10px 10px 0px 0px"
  custom print export :refresh="{ query: this.getDataList }">
          
        </vxe-toolbar>
      <vxe-table
        slot="body"
        size="small"
        show-overflow
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        @cell-dblclick="dbClickHandle"
        :data="dataList">
        <vxe-table-column title="序号" type="seq" width="50px" align="center">
        </vxe-table-column>
        <vxe-table-column
          field="projectname"
          align="center"
          title="工号名称"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="projectno"
          align="center"
          title="工号编码"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="olCodice"
          align="center"
          title="批次号"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="arcodice"
          align="center"
          title="零件图号"
          min-width="6%"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="ardesart"
          align="center"
          title="零件名称"
          min-width="4%"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="laCodseq"
          align="center"
          title="工序号"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="processName"
          align="center"
          title="工序名称"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="laQntprv"
          align="center"
          title="计划数量"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="goodQty"
          align="center"
          title="合格数量"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="unlessQty"
          align="center"
          title="不合格数量"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="badQty"
          align="center"
          title="报废数量"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="checker"
          align="center"
          title="检验人"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          field="checkdate"
          align="center"
          title="检验时间"
          :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="150"
          title="操 作">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="查看"
              icon="el-icon-view"
              @click="viewDetail(scope.row)"
              >查看单件
            </el-button>
          </template>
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
import splitPane from "vue-splitpane";
import SingleCheckInfo from "../components/SingleCheckInfo";

export default {
  name: "inspectionRecordView",
  data() {
    return {
      maxHeight: document.documentElement.clientHeight - 186,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      filterText: "",
      //树状目录默认数据格式修改
      defaultProps: {
        label: "name",
        id: "id",
        children: "children",
      },
      dataList: [],
      current: 1,
      size: 10,
      total: 0,
      //	总条目数
      dataListLoading: false,
      dataListLoading1: false,
      tableData: [],
      treeData: [],
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      search: "",
      projectname: "",
      projectno: "",
      ardesart: "",
      arcodice:"",
      processName:"",
      
    };
  },
  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val);
    },
  },
  components: {
    splitPane,
    SingleCheckInfo,
  },

  created() {
    //获取产品目录
    // this.getDataList();
  },

  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
    },

    search() {
      this.current = 1;
      this.getDataList();
    },

    refresh() {
      this.search = "";
      this.projectname = "";
      this.projectno = "";
      this.ardesart = "";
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
        url: this.appHttp.adornAppUrl(
          "/inspectionSheet/queryInspectionSheetList"
        ),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          projectname: this.projectname,
          projectno: this.projectno,
          ardesart: this.ardesart,
          arcodice: this.arcodice,
          processName: this.processName,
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

    // 查看
    viewDetail(val) {
      this.$nextTick(() => {
        this.$refs.SingleCheckInfo.init(val);
      });
    },

    dbClickHandle(row) {
      this.$refs.SingleCheckInfo.init(row.row.id);
    },
  },
};
</script>
<style lang="scss" scoped>
.right-content {
  position: absolute;
  left: 0;
  width: auto;
  right: 0;
  padding: 0 5px 10px 5px;
  max-height: 100%;
  overflow-y: auto;

  .el-input-group {
    width: 260px;
  }

  .filter-btn {
    margin: 0;
  }
}

.user-left-menu {
  background-color: #fff;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 100;
  bottom: 0;
  width: 300px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2), 0 0 6px rgba(0, 0, 0, 0.08);
  border-right: 1px solid rgba(0, 0, 0, 0.2);

  .shrink-btn {
    position: absolute;
    width: 40px;
    height: 50px;
    line-height: 50px;
    text-align: center;
    z-index: 10;
    color: #fff;
    display: block;
    right: -41px;
    top: 30px;
    cursor: pointer;
    background-color: rgba(0, 0, 0, 0.6);
    border-radius: 0 4px 4px 0;
  }

  .shrink-btn:active {
    transition: opacity 0.2s linear;
    opacity: 0.5;
  }

  .el-tree {
    padding: 0;
    border-bottom: none;
    background: #fff;
    border-right: none;
    border-left: none;

    .el-tree-node {
      padding-top: 0;

      .el-tree-node__content {
        line-height: 1.5;
        padding: 10px;
        box-sizing: content-box;
      }
    }
  }

  .el-card__body {
    padding: 0;
  }

  .el-card {
    padding: 0;
  }

  .el-menu {
    border: none;

    .el-menu-item {
      padding: 0;
      margin: 0;
    }
  }

  .el-collapse-item__header {
    padding-left: 10px;

    span {
      line-height: inherit;
      margin-right: 10px;
    }
  }

  .el-collapse-item__content {
    padding-bottom: 0;
    font-size: 12px;
  }

  .el-tree-node__label {
    font-size: 12px;
  }

  .col-red {
    background-color: red;
    color: #fff;
  }
}
</style>
