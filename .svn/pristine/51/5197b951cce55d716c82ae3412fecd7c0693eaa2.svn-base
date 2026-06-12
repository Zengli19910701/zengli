<template>
  <article>
    <!--        物料详细信息-->
    <MaterialInfo ref="MaterialInfo"></MaterialInfo>

    <split-page style="overflow: hidden">
      <div slot="leftContent" style="height: 840px; overflow-y: auto">
        <vxe-table
          show-overflow
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          align="left"
          size="small"
          ref="categoryTree"
          :data="treeData"
          :tree-config="{ transform: true, parentField: 'parentId' }"
          @cell-click="handleClickRow"
        >
          <vxe-table-column
            fixed="left"
            field="name"
            title="物料分类名称"
            min-width="100px"
            tree-node
          >
          </vxe-table-column>
        </vxe-table>
      </div>

      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export>
           </vxe-toolbar>
          
       <el-form :inline="true"  style="margin-top:-53px;"  @submit.native.prevent>
             <el-form-item>
                <el-input
                  placeholder="输入物料名称/物料编码/旧物料编码进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  @keyup.enter.native="getDataList"
                  style="width: 380px;"
                >
                </el-input>
              </el-form-item>

                  <vxe-button
                     class="searchicon"
                    icon="el-icon-search"
                    @click="getDataList"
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

      <vxe-table
        slot="body"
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
        @cell-dblclick="dbhandle"
      >
        <vxe-table-column field="id" v-if="false"> </vxe-table-column>
        <vxe-table-column
          field="name"
          align="center"
          title="物料名称"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          field="newnumber"
          align="center"
          title="物料编码"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          field="oldnumber"
          align="center"
          title="旧物料编码"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          field="materialgroup"
          align="center"
          title="分类ID"
          :show-overflow-tooltip="true"
          v-if="false"
        >
        </vxe-table-column>
        <vxe-table-column
          field="picturenumber"
          align="center"
          title="零件图号"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="150"
          title="操作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="修改"
              @click="
                addOrUpdateHandle(scope.row.id, scope.row.fmaterialtypeid)
              "
              >查看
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
    </split-page>
  </article>
</template>

<script>
import splitPane from "vue-splitpane";
import MaterialInfo from "../components/MaterialInfo";

export default {
  name: "material",
  data() {
    return {
      //分类名称
      firstDataId: "",
      dataList: [],

      current: 1,
      size: 15,
      total: 0,
      //	总条目数
      dataListLoading: false,
      treeData: [],
      search: "",
    };
  },
  components: {
    splitPane,
    MaterialInfo,
  },

  created() {
    this.getTreeData();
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
    //刷新
    refresh() {
      this.search = "";
      this.getDataList();
    },

    //获取左侧树结构数据(获取第1、2层)
    getTreeData() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basKniftoolsType/queryTree"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.treeData = this.treeData.concat(data.list);
        } else {
          this.treeData = [];
        }
      });
    },
    //点击左侧树结构，获取分类下的数据，同时加载树结构下2层数据
    handleClickRow(tabletree) {
      this.firstDataId = tabletree.row.name;
      this.search = "";
      this.getDataList();

      this.appHttp({
        url: this.appHttp.adornAppUrl("/basKniftoolsType/queryTreeFparentid"),
        method: "get",
        params: this.appHttp.adornParams({
          id: encodeURIComponent(tabletree.row.id),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.treeData = this.treeData.concat(data.list);
          const map = new Map();
          this.treeData = this.treeData.filter(
            (key) => !map.has(key.name) && map.set(key.name, 1)
          );
        } else {
          this.treeData = [];
        }
      });
    },
    //获取分类下的数据
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/material/getMaterial"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          firstDataId: this.firstDataId,
          search: this.search,
        }),
      }).then(({ data }) => {
        console.log(1, data);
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

    // 新增 / 修改
    addOrUpdateHandle(id, categoryId) {
      this.$nextTick(() => {
        this.$refs.MaterialInfo.init(id, categoryId);
      });
    },
    // 双击查看
    dbhandle({ row }) {
      var id = row.id,
        categoryId = row.fmaterialtypeid;
      this.$nextTick(() => {
        this.$refs.MaterialInfo.init(id, categoryId);
      });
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
