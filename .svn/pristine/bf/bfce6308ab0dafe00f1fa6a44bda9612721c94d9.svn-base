<template>
  <transition enter-active-class="animate__faster animated fadeInUp"
              type="animation"
              leave-active-class="animate__faster animated fadeOutDown">
    <el-dialog id="selectPersonnel"
               :title="dialogParam.title"
               :close-on-click-modal="false"
               :visible.sync="visible"
               width="900px"
               append-to-body
               custom-class="bottom-dialog">
      <div class="el-dialog-div">
        <el-row>
          <el-col :span="24"
                  class="header-form">
            <el-button class="reset-btn"
                       type="media"
                       icon="el-icon-refresh"
                       @click="refreshHandler">
              重置刷新
            </el-button>
            <el-input style="width: 350px;"
                      placeholder="请输入/登录名/用户名称/拼音检索"
                      v-model.trim="searchString">
              <el-button slot="append"
                         icon="el-icon-search"
                         @click="searchHandler"></el-button>
            </el-input>
          </el-col>
          <el-col :span="6"
                  class="left-menu">
            <el-collapse accordion
                         class="user-left-menu">
              <el-collapse-item>
                <template slot="title">
                  <span class="el-icon-info"></span>组织
                </template>
                <template>
                  <el-scrollbar class="default-scrollbar"
                                wrap-class="default-scrollbar__wrap"
                                view-class="scrollbar__view"
                                style="height: 350px">
                    <el-tree ref="menuLeft"
                             :highlight-current="true"
                             :data="store.orgData"
                             node-key="orgId"
                             :expand-on-click-node="false"
                             :props="defaultProps"
                             @node-click="orgNodeClickHandler">
                    </el-tree>
                  </el-scrollbar>
                </template>
              </el-collapse-item>
            </el-collapse>
          </el-col>
          <el-col :span="18">
            <el-table ref="dataList"
                      :data="dataList"
                      border
                      row-key="id"
                      v-loading="dataListLoading"
                      :highlight-current-row="highlightFlg"
                      @row-click="tableRowClickHandle"
                      @selection-change="selectionChangeHandle"
                      style="width: 100%;">
              <el-table-column v-if="type===1"
                               type="selection"
                               :reserve-selection="true"
                               header-align="center"
                               align="center"
                               width="50">
              </el-table-column>
              <el-table-column prop="name"
                               header-align="left"
                               align="left"
                               label="姓名">
              </el-table-column>
            </el-table>
            <el-pagination :background="true"
                           @current-change="currentChangeHandle"
                           :current-page="pageIndex"
                           :page-size="pageSize"
                           :total="totalPage"
                           layout="total, prev, pager, next, jumper">
            </el-pagination>
          </el-col>
        </el-row>
      </div>

      <el-row slot="footer"
              style="width: 100%">
        <el-col :span="24"
                class="header-right">
          <el-button type="primary"
                     @click="submitHandle">确定</el-button>
          <el-button @click="cancelHandler">取消</el-button>
        </el-col>
      </el-row>

    </el-dialog>
  </transition>
</template>

<script>
export default {
  name: "SelectPersonnel",
  data () {
    return {
      // 选择人员选择模式  1为多选  2为单选
      type: 1,
      dataListLoading: false,
      //表格数据
      dataList: [],
      //当前页面索引
      pageIndex: 1,
      //当前页显示多少条
      pageSize: 10,
      //搜索关键词容器
      searchString: '',
      //总页数
      totalPage: 0,
      defaultProps: {
        children: 'children',
        label: 'name'
      },
      //表格已选数据
      tableSelection: null,
      visible: false,
      dialogParam: {
        title: '请选择人员',
        enableMultiSelect: false
      },
      defaultOpeneds: ['1'],
      //当前菜单索引
      currentMenuIndex: '1',
      multipleSelection: [],
      currentOrg: null,
      owner: null,
      store: {
        //组织树目录数据
        orgData: []
      },
      highlightFlg: false

    }
  },
  computed: {},
  created () {
    this.getSysUsers()
  },
  mounted () {
    this.$nextTick(function () {
      // Code that will run only after the
      // entire view has been rendered
    })
  },
  methods: {
    //提交按钮点击事件
    submitHandle () {
      if (!this.tableSelection) {
        this.$message({
          type: 'warning',
          message: '请选择人员'
        });
        return
      }
      this.$emit('submitEvent', this.tableSelection);
      this.cancelHandler()
    },
    //标签关闭事件
    // tagClose(index) {
    //     this.$refs.dataList.toggleRowSelection(this.tableSelection[index], false);
    //     for (let i = 0; i < this.tableSelection.length; i++) {
    //         this.$refs.dataList.toggleRowSelection(this.tableSelection[i], true);
    //     }
    // },
    //搜索按钮点击事件
    searchHandler () {
      this.pageIndex = 1
      this.getSysUsers()
    },
    /**
     * 请求用户信息表格数据
     * @param {Number} type : 1 默认请求所有的第几页和每页多少条 , 2 带有角色参数 ,3 带有组织参数
     */
    getSysUsers () {
      this.dataListLoading = true;
      let url = '/bdPersonDocs';
      let params = {
        organizationId: this.currentOrg,
        current: this.pageIndex,
        size: this.pageSize,
        searchString: this.searchString,
      };
      this.$http({
        url: this.$http.adornUrl(url),
        params: this.$http.adornParams(params),
        method: 'get'
      }).then((response) => {
        if (response.data.code === 40000 && response.data.page.records.length > 0) {
          this.dataList = response.data.page.records;
          this.totalPage = response.data.page.total;
        } else {
          this.dataList = [];
          this.totalPage = 0;
        }
        this.dataListLoading = false;
      }).catch(() => {
        this.dataList = [];
        this.totalPage = 0;
        this.dataListLoading = false;
      })
    },
    extend (destination, source) {
      for (var property in source) {
        destination[property] = source[property]
      }
      return destination
    },
    // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageIndex = 1;
      this.getSysUsers(1)
    },
    // 分页空间 当前页改变 触发事件方法
    currentChangeHandle (val) {
      this.pageIndex = val
      this.getSysUsers(1)
    },
    /**
     * 弹窗初始化方法
     * @param type {Number} 1为多选  2为单选
     */
    init (type) {
      this.highlightFlg = false;
      //显示弹窗
      this.visible = true;
      //选择类型赋值
      this.type = type;
      //当前菜单索引 为1
      this.currentMenuIndex = '1';
      //多重选择数组置空
      this.multipleSelection = [];
      this.store.orgData = [];
      //当前选择的组织置空
      this.currentOrg = null;
      //请求组织树目录
      this.getOrgData();
      //表格已选数据清空
      this.tableSelection = null;
      //重新请求用户数据
      this.getSysUsers();

    },
    //请求组织树目录数据
    getOrgData () {
      if (this.store.orgData.length <= 0) {
        this.$http({
          url: this.$http.adornUrl('/orgOrganizations'),
          method: 'get',
          params: this.$http.adornParams({})
        }).then(result => {
          this.store.orgData = result.data.list
        })
      }
    },
    //table 当前行选择事件
    tableRowClickHandle (currentRow) {
      this.highlightFlg = true
      if (!currentRow) return
      this.tableSelection = [currentRow]
    },
    //checkbox 变化触发方法
    selectionChangeHandle (val, row) {
      this.highlightFlg = false
      this.tableSelection = val;
    },
    //刷新按钮点击事件
    refreshHandler () {
      this.store.orgData = [];
      this.currentOrg = null;
      this.multipleSelection = [];
      this.searchString = '';
      //请求组织树目录
      this.getOrgData();
      //清空表格的选择项
      this.$refs.dataList.clearSelection();
      this.$refs.dataList.setCurrentRow();
      this.pageIndex = 1;
      this.pageSize = 10;
      //重新请求用户数据
      this.getSysUsers();
    },

    orgNodeClickHandler (data) {
      this.currentOrg = data.id;
      this.getSysUsers()
    },
    //关闭窗口方法
    cancelHandler () {
      this.visible = false
    }
  }
}
</script>

<style lang="scss">
#selectPersonnel {
  .el-dialog-div {
    height: 480px;
    overflow: auto;
  }

  .el-tree {
    min-width: 100%;
    display: inline-block !important;
  }

  .el-scrollbar {
    height: 100%;
  }

  .bottom-dialog .el-dialog__footer {
    padding-bottom: 0;
  }

  .el-table th,
  .el-table td {
    background: none;
    padding: 5px 0;
  }

  .reset-btn {
    display: inline-block;
    height: 40px;
    font-size: 12px;
    margin-right: 10px;

    i {
      font-size: 14px;
    }
  }

  .selected-box {
    text-align: left;
  }

  .header-form {
    background-color: #f2f6fc;
    padding: 10px;
    border-bottom: 1px solid #dcdfe6;
  }

  .left-menu {
    margin-top: -1px;
    border-right: 1px solid #dcdfe6;
    border-bottom: 1px solid #dcdfe6;
    background-color: #f2f6fc;
    position: relative;
    height: 100%;
    padding: 0 10px 10px 10px;

    .user-left-menu {
      background-color: #fff;
      position: relative;
      z-index: 100;
      bottom: 0;
      width: 100%;
      box-shadow: none;
      border: 1px solid #e4e7ed;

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
    }
  }
}
</style>
