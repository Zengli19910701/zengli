<template>
  <el-dialog
    :title="'选择存货'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1000px"
    append-to-body
  >
    <div>
      <article class="inventory-select">
        <split-pane :default-percent="25" :max-percent="50" split="vertical">
          <template slot="paneL">
            <div class="leftContent">
              <el-input
                size="small"
                clearable
                placeholder="输入关键字过滤存货分类"
                v-model.trim="filterText"
              >
              </el-input>

              <el-tree
                empty-text="当前树下无存货分类"
                :data="treeData"
                :render-after-expand="false"
                :props="defaultProps"
                node-key="id"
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
          </template>
          <template slot="paneR">
            <div class="rightContent">
              <div>
                <vxe-toolbar custom print export>
                  <template v-slot:buttons>
                    <el-row>
                      <el-col :span="12" class="text-align-left">
                        <el-input
                          placeholder="输入名称/编码/规格型号进行搜索"
                          size="small"
                          v-model.trim="search"
                          clearable
                          style="margin-right: 10px;width: 80%;"
                        >
                          <el-button
                            slot="append"
                            icon="el-icon-search"
                            @click="getDataList"
                          ></el-button>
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
                  </template>
                </vxe-toolbar>
              </div>

              <vxe-table
                size="small"
                show-overflow
                export-config
                highlight-current-row
                highlight-current-column
                resizable
                row-key
                :loading="dataListLoading"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
                :data="dataList"
              >
                <vxe-table-column
                  type="checkbox"
                  header-align="center"
                  align="center"
                  width="50"
                >
                </vxe-table-column>
                <vxe-table-column
                  type="seq"
                  header-align="center"
                  align="center"
                  width="50"
                >
                </vxe-table-column>
                <vxe-table-column field="id" v-if="false"> </vxe-table-column>
                <vxe-table-column
                  field="code"
                  align="center"
                  title="存货编码"
                  :show-overflow-tooltip="true"
                >
                </vxe-table-column>
                <vxe-table-column
                  field="inventoryName"
                  align="center"
                  title="存货名称"
                  :show-overflow-tooltip="true"
                >
                </vxe-table-column>
                <vxe-table-column
                  field="categoryName"
                  align="center"
                  title="存货类别"
                  :show-overflow-tooltip="true"
                >
                </vxe-table-column>
                <vxe-table-column
                  field="mainUnit"
                  align="center"
                  title="主计量单位"
                  :show-overflow-tooltip="true"
                >
                </vxe-table-column>
                <vxe-table-column
                  field="type"
                  align="center"
                  title="规格型号"
                  :show-overflow-tooltip="true"
                >
                </vxe-table-column>
                <vxe-table-column
                  field="isSelfMade"
                  align="center"
                  title="是否自制件"
                  :show-overflow-tooltip="true"
                >
                  <template slot-scope="scope">
                    <el-tag v-if="scope.row.isSelfMade === '-1'" effect="dark"
                      >外包</el-tag
                    >
                    <el-tag
                      v-else-if="scope.row.isSelfMade === '0'"
                      type="info"
                      effect="dark"
                      >材料</el-tag
                    >
                    <el-tag
                      v-else-if="scope.row.isSelfMade === '1'"
                      type="danger"
                      effect="dark"
                      >自制</el-tag
                    >
                  </template>
                </vxe-table-column>
                <!--                  <vxe-table-column-->
                <!--                      field="supplierName"-->
                <!--                      align="center"-->
                <!--                      title="优选供应商"-->
                <!--                      :show-overflow-tooltip="true">-->
                <!--                  </vxe-table-column>-->
                <!--                  <vxe-table-column-->
                <!--                      field="createTime"-->
                <!--                      align="center"-->
                <!--                      title="创建时间"-->
                <!--                      :show-overflow-tooltip="true">-->
                <!--                  </vxe-table-column>-->
                <!--                  <vxe-table-column-->
                <!--                      field="createUserName"-->
                <!--                      align="center"-->
                <!--                      title="创建人"-->
                <!--                      :show-overflow-tooltip="true">-->
                <!--                  </vxe-table-column>-->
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
              ></vxe-pager>
            </div>
          </template>
        </split-pane>
      </article>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false">取消</el-button>
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >确定</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "InventorySelect",
  data() {
    return {
      inventoryResult: [],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      firstDataId: "",
      filterText: "",
      //树状目录默认数据格式修改
      defaultProps: {
        label: "name",
        id: "id",
        children: "children",
      },
      dataList: [],
      current: 1,
      size: 100,
      total: 0,
      //	总条目数
      dataListLoading: false,
      dataListLoading1: false,
      tableData: [],
      treeData: [],
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      search: "",

      //表单重复提交
      isSubmitDisable: false,
      visible: false,
    };
  },
  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val);
    },
  },
  methods: {
    init() {
      this.getTreeData();
      this.visible = true;
    },

    checkTree(data, checked, childChecked) {
      this.firstDataId = data.id;
      this.getDataList();
    },

    filterNode(value, data) {
      if (!value) return true;
      return data.name.indexOf(value) !== -1;
    },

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

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.inventoryResult = [];
      for (let i = 0; i < val.records.length; i++) {
        this.inventoryResult.push(val.records[i]);
      }
    },

    refresh() {
      this.search = "";
      this.getDataList();
    },

    getTreeData() {
      this.treeData = [];
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basInventory/queryTree"),
        method: "get",
        params: this.appHttp.adornParams({}),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.treeData = data.list;
        } else {
          this.treeData = [];
        }
      });
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basInventory"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          firstDataId: this.firstDataId,
          search: this.search,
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

    // 表单提交
    dataFormSubmit() {
      console.log(this.inventoryResult);
      this.$emit("submit", this.inventoryResult);
      this.visible = false;
    },
  },
};
</script>
<style lang="scss" scoped>
.inventory-select {
  height: 500px;

  .leftContent {
    padding: 4px 2px 4px 4px;

    .el-input {
      padding: 6px 0 0 4px;
    }

    .el-tree {
      //background-color: red;
      margin-left: 4px;
      margin-top: 10px;
      max-height: 450px;

      overflow-y: auto;

      .el-tree-node__content:hover {
        background-color: #dddddd;
      }
    }
  }

  .rightContent {
    padding: 0 4px;

    .vxe-table .vxe-table--body-wrapper {
      //background-color: red;
      max-height: 368px;
    }

    .vxe-pager {
      //position: absolute;
      width: 100%;
    }
  }
}
</style>
