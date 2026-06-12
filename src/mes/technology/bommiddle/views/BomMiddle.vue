<template >
  <article>
    <bom-Infos ref="bomInfos"></bom-Infos>
    <process-Infos ref="processInfos"></process-Infos>
    <select-project
      ref="selectProject"
      @selectProject="setProjectName"
    ></select-project>
    <split-complex-page>
      <div slot="leftContent" >
        <div>
          <img v-if="loading" src="../components/2.gif" alt="Loading..." />
        </div>
                <!-- <el-form :inline="true"  style="margin-top:-42px; margin-left:300px"  @submit.native.prevent>
                    <el-form-item>
                      <el-input
                          placeholder="请输入设备编码/使用部门进行搜索"
                          size="small"
                          v-model.trim="filterText"
                          clearable
                          style="width: 380px;"
                          @keyup.enter.native="fetchOptions"
                          >
                        </el-input>
                    </el-form-item>

                    <vxe-button
                            icon="el-icon-search"
                            @click="keyupEn()"
                            class="searchicon"
                    ></vxe-button>
                    <el-button-group>
                        <el-tooltip
                        class="refreshicon"
                        
                            content="重置刷新"
                            placement="top-start"
                            effect="light"
                        >
                            <el-button
                            type="media"
                            size="small"
                            icon="el-icon-refresh"
                            @click="refresh()"
                            >
                            </el-button>
                        </el-tooltip>
                    </el-button-group>
                </el-form> -->
   <el-form :inline="true"  >
             <el-form-item>
        <el-input
          size="small"
          clearable
          style="width:173px"
          placeholder="输产品工号查询/双击选择"
          v-model.trim="filterText"
          @dblclick.native="fetchOptions"
        >    </el-input>
              </el-form-item>
          <vxe-button style="margin:5px 0 0 -32px;" icon="el-icon-search" @click="keyupEn()" >
            </vxe-button>
      </el-form>
    
        
        <el-tree
          empty-text="当前无项目分类"
          :data="tableData"
          :render-after-expand="false"
          :props="defaultProps"
          node-key="fid"
          :default-expand-all="false"
          :expand-on-click-node="false"
          :check-on-click-node="true"
          :check-strictly="true"
          :highlight-current="true"
          :filter-node-method="filterNode"
          ref="selectTree"
          accordion
          @check-change="checkTree"
        >
        </el-tree>
      </div>
      <div slot="header" style="margin-top:5px">
        <vxe-toolbar custom print :refresh="{ query: this.getDataList }" 
        >
          <!-- <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                  placeholder="输入物料名称或编码进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  @keyup.enter.native="searchHandle"
                  style="width: 80%"
                >
                  <el-button
                    slot="append"
                    icon="el-icon-search"
                    @click="searchHandle()"
                  >
                  </el-button>
                </el-input>

                <el-button-group>
                  <el-tooltip
                    class="item"
                    content="重置刷新"
                    placement="top-start"
                    effect="light"
                  >
                    <el-button
                      class="reset-btn"
                      type="media"
                      size="small"
                      icon="el-icon-refresh"
                      @click="refresh()"
                    >
                    </el-button>
                  </el-tooltip>
                </el-button-group>
              </el-col>
            </el-row>
          </template> -->
        </vxe-toolbar>
                <el-form :inline="true"  style="margin-top:-42px; margin-left:10px"  @submit.native.prevent>
                    <el-form-item>
                      <el-input
                          placeholder="输入物料名称或编码进行搜索"
                          size="small"
                          v-model.trim="search"
                          clearable
                          style="width: 380px;"
                          @keyup.enter.native="searchHandle"
                          >
                        </el-input>
                    </el-form-item>

                    <vxe-button
                            icon="el-icon-search"
                            @click="searchHandle()"
                            class="searchicon"
                    ></vxe-button>
                    <el-button-group>
                        <el-tooltip
                        class="refreshicon"
                        
                            content="重置刷新"
                            placement="top-start"
                            effect="light"
                        >
                            <el-button
                            type="media"
                            size="small"
                            icon="el-icon-refresh"
                            @click="refresh()"
                            >
                            </el-button>
                        </el-tooltip>
                    </el-button-group>
                </el-form>

      </div>

      <div slot="body">
        <vxe-table
          border
          size="mini"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          resizable
          :loading="dataListLoading"
          :height="upTableHeight"
          @current-change="getBOMProcess"
          :data="dataList"
          @cell-dblclick="dbBOMhandle"
        >
          <vxe-table-column
            field="fnumber"
            align="center"
            title="编码"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            field="fname"
            align="center"
            title="名称"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            field="fmaterialattribute"
            align="center"
            title="物料属性"
            :show-overflow-tooltip="true"
            min-width="5%"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.fmaterialattribute == 10010">
                规划件
              </el-tag>
              <el-tag v-if="scope.row.fmaterialattribute == 10020">
                虚拟件
              </el-tag>
              <el-tag v-if="scope.row.fmaterialattribute == 10030">
                自制件
              </el-tag>
              <el-tag v-if="scope.row.fmaterialattribute == 10040">
                外购件
              </el-tag>
              <el-tag v-if="scope.row.fmaterialattribute == 10050">
                委外件
              </el-tag>
              <el-tag v-if="scope.row.fmaterialattribute == 10060">
                其他
              </el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            field="flevel"
            align="center"
            title="级次"
            :show-overflow-tooltip="true"
            min-width="3%"
          />
          <vxe-table-column
            field="fbomseq"
            align="center"
            title="BOM序号"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            field="fpdmmaterial"
            align="center"
            title="初始图号"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            field="fpicturenumber"
            align="center"
            title="工程图号"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            field="fpdmprotech"
            align="center"
            title="技术专业"
            :show-overflow-tooltip="true"
            min-width="4%"
          />
          <vxe-table-column
            field="fisleaf"
            align="center"
            title="是否叶子节点"
            :show-overflow-tooltip="true"
            min-width="5%"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.fisleaf == 1"> 是 </el-tag>
              <el-tag v-if="scope.row.fisleaf == 0"> 否 </el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            field="deptname"
            align="center"
            title="主制部门"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            field="pdmdeptname"
            align="center"
            title="PDM主制部门"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="80"
            title="操  作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-view"
                label="查 看"
                @click="handleBOMRow(scope.row)"
                >查 看
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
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
        </vxe-pager>
        <vxe-table
          border
          highlight-current-row
          highlight-current-column
          show-overflow
          resizable
          size="mini"
          :height="downTableHeight"
          :data="childData"
          @cell-dblclick="dbPorcesshandle"
        >
          <vxe-table-column
            field="fseq"
            align="center"
            title="工序号"
            min-width="3%"
          />
          <vxe-table-column
            field="fentrusttype"
            title="委外类型"
            min-width="4%"
            align="center"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.fentrusttype == 1">无</el-tag>
              <el-tag v-if="scope.row.fentrusttype == 2">内部协同</el-tag>
              <el-tag v-if="scope.row.fentrusttype == 3">工序委外</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            field="procname"
            title="工序名称"
            min-width="4%"
            align="center"
          />
          <vxe-table-column
            field="cfprocessattr"
            title="工艺属性"
            min-width="3%"
            align="center"
          />
          <vxe-table-column
            field="wcname"
            title="工作中心"
            min-width="4%"
            align="center"
          />

          <vxe-table-column
            field="fisimportantwp"
            title="是否关键工序"
            min-width="5%"
            align="center"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.fisimportantwp == 1">是</el-tag>
              <el-tag v-if="scope.row.fisimportantwp == 0">否</el-tag>
            </template>
          </vxe-table-column>

          <vxe-table-column
            field="ftimeunit"
            title="时间单位"
            min-width="4%"
            align="center"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.ftimeunit == 2">时</el-tag>
              <el-tag v-if="scope.row.ftimeunit == 3">分</el-tag>
              <el-tag v-if="scope.row.ftimeunit == 4">秒</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            field="fmachingtime"
            title="加工时间"
            min-width="4%"
            align="center"
          />
          <vxe-table-column
            field="fprocessdemand"
            title="加工要求"
            min-width="4%"
            align="center"
          />
          <vxe-table-column
            field="deptname"
            title="所属部门"
            min-width="4%"
            align="center"
          />
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            title="操 作"
            min-width="4%"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-view"
                label="查 看"
                @click="handleprocessRow(scope.row)"
                >查 看
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
          perfect
          size="small"
          :current-page="current1"
          :page-size="size1"
          :total="total1"
          :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total',
          ]"
          @page-change="currentChangeHandle1"
        ></vxe-pager>
      </div>
    </split-complex-page>
  </article>
</template>
​
<script>
import bomInfos from "../components/BOMInfos";
import processInfos from "../components/ProcessInfos";
import selectProject from "../components/selectProject";

export default {
  data() {
    return {
      upTableHeight: (document.documentElement.clientHeight - 100) / 2,
      downTableHeight:
        document.documentElement.clientHeight -
        (document.documentElement.clientHeight - 100) / 2 -
        228,
      filterText: "",
      defaultProps: {
        label: "fname",
        id: "fid",
        children: "children",
      },
      loading: "",
      selectOption: "",
      options: [],
      tableData: [],
      childData: [],
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      current1: 1,
      size1: 7,
      total1: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      fprojectid: "",
      ftreeid: "", //点击的树节点ID
      childBOMid: "", //点击子BOM的ID
    };
  },
  components: {
    bomInfos,
    processInfos,
    selectProject,
  },

  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val);
    },
  },

  created() {},

  methods: {
    keyupEn() {
      if (this.filterText === "") {
        alert("请输入产品工号！");
        return;
      }
      this.loading = true;
      this.getTreeData();
    },

    setProjectName(val) {
      this.filterText = val;
      this.keyupEn();
    },

    fetchOptions() {
      this.$refs.selectProject.open();
    },

    impSuccessHandle(response, file, fileList) {
      console.log(response);
      console.log(file);
      console.log(fileList);

      if (response.code == 40000) {
        this.$router.openTaskWindow({
          flowCode: "technologyEditApplication",
          formId: response.versionId,
        });
      } else if (response.code == 40002) {
        if (response.list.length > 0) {
          this.$refs.tecImpInfo.init(response.list);
        } else {
          this.$alert(response.msg);
        }
      } else {
        this.$alert(response.msg);
      }
    },

    filterNode(value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },

    checkTree(data) {
      var id;
      //console.log("checkTree:" + JSON.stringify(data));
      if (typeof data.fid == "undefined") {
        this.ftreeid = "";
      } else {
        this.ftreeid = data.fid;
      }
      this.getDataList();
    },

    // handleCurrentChange(val) {
    //   this.inventoryId = val.row.id;
    //   this.code = val.row.code;
    //   this.dataListSelectionsId = val.row.id;
    //   //this.getChildList();
    // },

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

    // 每页数
    sizeChangeHandle1(val) {
      this.size1 = val;
      this.current1 = 1;
      this.getChildList();
    },

    //分页改变
    currentChangeHandle1({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current1 = currentPage;
        this.getChildList();
      } else {
        this.sizeChangeHandle1(pageSize);
      }
    },

    searchHandle() {
      this.current = 1;
      this.childData = [];
      this.ftreeid = "";
      this.getDataList();
    },

    //根据选的BOM树节点，刷新子BOM
    refresh() {
      this.search = "";
      this.getDataList();
      this.childData = [];
    },

    historicalVersionHandle(id) {
      this.$nextTick(() => {
        this.$refs.historicalVersion.init(id);
      });
    },

    //获取BOM树结构
    getTreeData() {
      this.tableData = [];
      this.appHttp({
        url: this.appHttp.adornAppUrl(
          "/bommiddle/queryBomMiddleTreeList",
          false
        ),
        method: "get",
        params: this.appHttp.adornParams({
          fprojectname: this.filterText,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.tableData = data.list;
          debugger;
          if (data.fprojectid.length > 0) {
            debugger;
            this.fprojectid = data.fprojectid;
          }
          this.loading = false;
        } else {
          this.tableData = [];
        }
      });
    },

    //获取BOM树节点的子BOM
    getDataList() {
      this.dataListLoading = true;
      this.dataList = [];
      debugger;
      var self = this;
      //获取任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/bommiddle/childbom"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
          fid: encodeURIComponent(this.ftreeid),
          fprojectid: encodeURIComponent(this.fprojectid),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("data.page.records:" + JSON.stringify(data.page.records));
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

    //点击BOM ID事件
    getBOMProcess({ column, row, rowIndex }) {
      this.childBOMid = row.fid;
      this.getChildList();
      //console.log("column:" + column + ",row:" + row + ",rowIndex:" + rowIndex);
    },

    //根据BOM ID获取工艺信息
    getChildList() {
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/bommiddle/bomProcess/"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          search: this.search,
          fid: encodeURIComponent(this.childBOMid),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.childData = data.page.records;
            this.total1 = data.page.total;
          } else {
            this.childData = [];
            this.total1 = 0;
          }
        } else {
          this.childData = [];
        }
        this.dataListLoading = false;
      });
    },

    //双击BOM行，查看详情
    dbBOMhandle({ row }) {
      this.openInfo(row);
    },
    //点击子BOM行，查看详情
    handleBOMRow(row) {
      this.openInfo(row);
    },
    //打开子页面
    openInfo(row) {
      this.$nextTick(() => {
        this.$refs.bomInfos.init(row);
      });
    },

    //双击工艺行，查看详情
    dbPorcesshandle({ row }) {
      //console.log("双击工艺行row:" + JSON.stringify(row));
      this.openProcessInfo(row);
    },
    //点击工艺行，查看详情
    handleprocessRow(row) {
      this.openProcessInfo(row);
    },
    //打开子页面
    openProcessInfo(row) {
      //console.log("打开子页面row:" + JSON.stringify(row));
      // console.log("event:" + JSON.stringify(event.label));
      // console.log("column:" + JSON.stringify(column));
      this.$nextTick(() => {
        this.$refs.processInfos.init(row);
      });
    },
  },
};
</script>
<style>
.page {
  position: absolute;
  bottom: 0;
  left: 16px;
  width: calc(100% - 32px);
}
</style>
