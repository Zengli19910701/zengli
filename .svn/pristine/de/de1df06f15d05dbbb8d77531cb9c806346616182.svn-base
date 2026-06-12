<template>
  <el-dialog
    :title="'选择设备信息'"
    @close="closeHandle"
    :before-close="handleClose"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1200px"
    append-to-body
  >
    <div style="margin-top: 0px; height: 500px">
      <el-row class="header">
        <div style="margin-top: 5px; margin-bottom: 10px">
          <div class="split-pane" :style="{ height: height + 'px' }">
            <split-pane
              :default-percent="70"
              :min-percent="30"
              split="vertical"
            >
              <template slot="paneL">
                <div class="select-header" style="height: 30px">
                  <el-row :gutter="12" style="height: 100%">
                    <el-col :span="8">
                      <el-input
                        placeholder="输入设备编号/名称进行搜索"
                        size="small"
                        v-model.trim="search"
                        clearable
                        style="margin-right: 10px; width: 250px"
                      >
                        <el-button
                          slot="append"
                          size="small"
                          type="success"
                          icon="el-icon-search"
                          @click="getDataList()"
                        />
                      </el-input>
                    </el-col>
                    <el-button-group>
                      <el-tooltip
                        class="item"
                        content="重置刷新"
                        placement="top-start"
                        effect="light"
                      >
                        <el-button
                          class="reset-btn"
                          type="primary"
                          size="small"
                          icon="el-icon-refresh"
                          @click="refresh()"
                        >
                        </el-button>
                      </el-tooltip>
                    </el-button-group>
                    <!-- <el-col :span="2">
                        <el-button type="primary" style="width: 100%;" @click="dataFormSubmit()">确认</el-button>
                    </el-col> -->
                  </el-row>
                </div>

                <el-table
                  ref="singleTable"
                  @current-change="handleTableRow"
                  @select-all="selectAll"
                  size="medium"
                  border
                  row-key="id"
                  highlight-current-row
                  :data="dataList"
                  style="width: 100%; margin-top: 20px"
                  v-loading="dataListLoading"
                >
                  <el-table-column
                    prop="deviceid"
                    align="center"
                    label="设备编号"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="fname"
                    align="center"
                    label="设备名称"
                    :show-overflow-tooltip="true"
                    disable
                  >
                  </el-table-column>
                  <el-table-column
                    prop="fdeviceanothername"
                    align="center"
                    label="设备别名"
                    :show-overflow-tooltip="true"
                    disable
                  >
                  </el-table-column>
                </el-table>
                <div style="text-align: center">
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
              </template>
              <template slot="paneR">
                <el-container class="select-result-box" direction="vertical">
                  <el-header height="36px">选择结果：</el-header>
                  <el-main>
                    <div class="tags-box">
                      <el-tag
                        size="medium"
                        style="margin: 0 5px 5px 0"
                        v-for="item in selectionResult"
                        :key="item.id"
                        closable
                        @close="tagCloseHandler(item)"
                        >{{ item.name }}
                      </el-tag>
                    </div>
                    <div class="footer-box">
                      <el-button size="small" @click="clearResultHandler"
                        >清空选择结果</el-button
                      >
                      <el-button
                        type="success"
                        size="small"
                        @click="submitResultHandler"
                        >保存选择结果</el-button
                      >
                    </div>
                  </el-main>
                </el-container>
              </template>
            </split-pane>
          </div>
        </div></el-row
      >
    </div>
  </el-dialog>
</template>
​
<script>
export default {
  name: "selectDevice",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      visible: false,
      currentOrgGroupId: "",
      pageIndex: 1,
      pageSize: 10,
      current: 1,
      size: 10,
      total: 0,
      height: 20,
      //message实例容器  用于关闭上一个message
      messageBox: "",
      importData: {
        type: Array,
        default: () => {
          return [];
        },
      },
      sourceData: {
        type: Array,
        default: () => {
          return [];
        },
      },
      setDeviceResult: [],
      DeviceResult: {
        fname: "",
        deviceid: "",
        wcno: "",
      },
      //暂存选择数据
      tempSelectionResult: [],
      search: "",
      selectionResult: [],
      //分页 当前页
      pageIndex: 1,
      //分页 大小
      pageSize: 50,
      //分页 总个数
      totalPage: 0,
    };
  },

  components: {},

  created() {
    this.getDataList();
  },
  methods: {
    //初始化
    init() {
      this.selectionResult = this.importData;
      this.tempSelectionResult = [];
      this.tempSelectionResult.push(item.deviceid);
      this.pageIndex = 1;
      this.pageSize = 50;
      this.searchString = "";
      this.totalPage = 0;
      this.importData.forEach((item) => {
        this.tempSelectionResult.push(item.id);
      });
    },
    open(wcno) {
      this.visible = true;
      this.DeviceResult.wcno = wcno;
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

    handleClose(done) {
      done();
    },

    checkAllFlag() {
      let selectedIdList = [];
      this.selectionResult.forEach((selected) => {
        selectedIdList.push(selected.id);
      });
      if (this.tableData.length > 0) {
        let existAllFlag = true;
        this.tableData.forEach((item) => {
          if (selectedIdList.indexOf(item.id) < 0) {
            existAllFlag = false;
          }
        });
        if (existAllFlag) {
          this.checkedAll = true;
        }
      }
    },
    closeHandle() {
      this.setDeviceResult = [];
    },
    refresh() {
      this.search = "";
      this.getDataList();
    },

    handleCurrentChange(val) {
      this.DeviceResult.deviceid = val.deviceid;
      this.DeviceResult.fname = val.fname;
      this.setDeviceResult.push(JSON.parse(JSON.stringify(this.DeviceResult)));
    },
    handleTableRow(val) {
      this.selectionResult.push({
        id: val.deviceid,
        name: val.fname,
        devbm: val.fdeviceanothername,
      });

      this.handleCurrentChange(val);
      // this.dataFormSubmit()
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

    //分页大小发生变化

    sizeChangeHandler(val) {
      this.pageSize = val;
      this.pageIndex = 1;
      this.getUserData();
    },

    // 分页空间 当前页改变 触发事件方法
    currentChangeHandler(val) {
      this.pageIndex = val;
      this.getUserData();
    },
    //标签关闭处理
    tagCloseHandler(data) {
      this.selectionResult = this.selectionResult.filter(
        (item) => item.id !== data.id
      );
      this.tempSelectionResult = this.tempSelectionResult.filter(
        (item) => item !== data.id
      );
      this.checkedAll = false;
    },

    //清空所有选择
    clearResultHandler() {
      this.selectionResult = [];
      this.checkedAll = false;
      this.tempSelectionResult = [];
    },

    submitResultHandler() {
      this.isSubmitDisable = true;
      console.log(
        "this.selectionResult:" + JSON.stringify(this.selectionResult)
      );
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basWorkcenter/addDevice"),
        method: "post",
        data: this.appHttp.adornParams({
          devlist: this.selectionResult,
          wcno: this.DeviceResult.wcno,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
          this.visible = false;
          this.$emit("refreshDataList");
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);

      //提交结果
      //输出
      this.visible = false;
    },
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basDevice"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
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
  },
};
</script>
