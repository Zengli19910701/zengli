<template>
  <el-dialog
      :title="'物料选择'"
      @close="closeHandle"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="1000px"
      append-to-body>
    <div style=" margin-top: 0px;height: 500px;">
      <split-pane :default-percent='75' :min-percent="25" split="vertical">
        <template slot="paneL">
          <div>
            <el-row class="header">
              <el-col :span="14">
                <div style="margin-top: 5px;margin-bottom: 10px">
                  <el-input
                      placeholder="输入名称或编码进行搜索"
                      size="small"
                      v-model.trim="search"
                      clearable
                      style="margin-right: 10px;width: 300px;">
                    <el-button slot="append"
                               icon="el-icon-search" @click="getDataList"></el-button>
                  </el-input>

                  <el-button-group>
                    <el-tooltip class="item" content="刷新" placement="top-start" effect="light">
                      <el-button class="reset-btn"
                                 type="primary"
                                 size="small"
                                 icon="el-icon-loading"
                                 @click="getDataList()">
                      </el-button>
                    </el-tooltip>
                  </el-button-group>
                </div>
              </el-col>
              <el-table
                  ref="singleTable"
                  :data="dataList"
                  border
                  height="400px"
                  size="medium"
                  highlight-current-row
                  v-loading="dataListLoading"
                  @current-change="handleCurrentChange"
                  row-key="id"
                  style="width: 100%;">
                <!--                                    <el-table-column-->
                <!--                                            type="selection"-->
                <!--                                            header-align="center"-->
                <!--                                            align="center"-->
                <!--                                            width="50">-->
                <!--                                    </el-table-column>-->
                <el-table-column
                    prop="ID"
                    v-if="false">
                </el-table-column>
                <el-table-column
                    prop="INVENTORY_NO"
                    align="center"
                    label="存货编码"
                    :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                    prop="INVENTORY_NAME"
                    align="center"
                    label="存货名称"
                    :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                    prop="TYPE"
                    align="center"
                    label="规格型号"
                    :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                    prop="TOTAL_NUM"
                    align="center"
                    label="总量"
                    :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                    prop="REMAIN_NUM"
                    align="center"
                    label="余量"
                    :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                    prop="MAIN_UNIT"
                    align="center"
                    label="单位"
                    :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                    prop="IS_SELF_MADE"
                    align="center"
                    label="属性"
                    :show-overflow-tooltip="true">
                  <template slot-scope="scope">
                    <el-tag v-if="scope.row.IS_SELF_MADE === -1" effect="dark">外包</el-tag>
                    <el-tag v-else-if="scope.row.IS_SELF_MADE === 0" type="info" effect="dark">材料</el-tag>
                    <el-tag v-else-if="scope.row.IS_SELF_MADE === 1" type="danger" effect="dark">自制</el-tag>
                  </template>
                </el-table-column>
              </el-table>
              <div style="text-align: center;margin-top: 10px">
                <el-pagination
                    @size-change="sizeChangeHandle"
                    @current-change="currentChangeHandle"
                    :current-page="pageIndex"
                    background
                    :pager-count="5" :page-size="pageSize"
                    :total="total"
                    layout="total,  prev, pager, next, jumper, sizes">
                </el-pagination>
              </div>
            </el-row>
          </div>
        </template>
        <template slot="paneR">
          <el-container class="select-result-box" direction="vertical">
            <el-header height="20px">选择结果：</el-header>
            <el-main>
              <div style="width: auto;height: 400px;margin-top: 10px">
                <el-tag size="small"
                        style="margin:0 5px 5px 5px;width: 100%;text-align: center;"
                        v-for="item in selectedList"
                        closable
                        @close="tagCloseHandler(item)">{{ item.inventoryNo }} {{ item.inventoryName }}
                </el-tag>
              </div>
              <div style="position: absolute;left: 0px;bottom: 0px;right: 0px;width: 100%;margin-left: 10px">
                <el-col :span="12">
                  <el-button size="medium" @click="clearResultHandler" style="width: 100%">清空
                  </el-button>
                </el-col>
                <el-col :span="12">

                  <el-button type="success" size="medium"
                             @click="submitResultHandler" style="width: 100%">保存
                  </el-button>
                </el-col>

              </div>
            </el-main>
          </el-container>
        </template>
      </split-pane>
    </div>
  </el-dialog>
</template>

<script>
import splitPane from 'vue-splitpane';

export default {
  name: 'SelectMaterial',
  data() {
    return {
      tecRouteId: '',
      versionId: '',
      tecMaterialBind: '',
      visible: false,
      dataListLoading: false,
      dataList: [],
      current: '1',
      size: "10",
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      currentPage: 1,
      selectedList: [],
      search: '',
      currentRow: [],
      selectionResult: {
        inventoryId: '',
        inventoryNo: '',
        inventoryName: '',
      },
    };
  },
  components: {
    splitPane,
  },
  created() {

  },
  methods: {

    init(id,tecRouteId) {
      this.tecRouteId = tecRouteId
      this.visible = true;
      this.versionId = id;
      this.getDataList();
    },

    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },
    // 当前页
    currentChangeHandle(val) {
      this.current = val
      this.getDataList()
    },

    closeHandle() {
      this.selectedList = []
    },

    //设置所选行
    setCurrent(row) {
      this.$refs.singleTable.setCurrentRow(row);
    },
    handleCurrentChange(val) {
      if (val) {
        this.currentRow = val;
        let id = val.ID
        let insertFlag = true;
        this.selectedList.forEach(function (item){
          if (item.inventoryId === id) {
            insertFlag = false;
          }
        })
        if (insertFlag) {
          this.selectionResult.inventoryId = val.ID;
          this.selectionResult.inventoryNo = val.INVENTORY_NO;
          this.selectionResult.inventoryName = val.INVENTORY_NAME;
          this.selectedList.push(JSON.parse(JSON.stringify(this.selectionResult)));
        }
        this.setCurrent();
      }
    },

    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/technology/queryMaterialList'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search': this.search,
          'versionId': this.versionId
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records
            this.total = data.page.total
          } else {
            this.dataList = []
            this.total = 0
          }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })
    },

    //标签关闭处理
    tagCloseHandler(data) {
      this.selectedList = this.selectedList.filter(item => item.inventoryId !== data.inventoryId);
    },
    //清空所有选择
    clearResultHandler() {
      this.selectedList = [];
    },
    //工序查找方法
    searchHandler() {
      this.getDataList()
    },

    submitResultHandler() {
      //提交结果
      //输出
      let ids = ""
      this.selectedList.forEach(function (value) {
        ids += value.inventoryId + ","
      })
      if (ids.length <= 0) {
        return
      } else {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/technology/materialBind'),
          method: 'post',
          data: this.appHttp.adornParams({
            'ids': ids,
            'tecRouteId': this.tecRouteId,
            'versionId': this.versionId
          })
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: data.msg,
              type: 'success',
              duration: 1500
            });
            this.visible = false;
            this.$emit('refreshDataList')
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }
      this.visible = false
    },
  }
};
</script>