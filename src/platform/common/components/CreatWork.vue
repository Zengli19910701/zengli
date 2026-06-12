<template>
  <div class="split-pane"
       slot="body">
    <split-pane :default-percent='20'
                :max-percent="40"
                split="vertical">
      <template slot="paneL">
        <el-card shadow="never"
                 class="split-pane__card left-card-menu">

          <div class="newJob-main-box">
            <div class="header">
              <span>所有流程</span>
            </div>
            <div class="body">
              <el-scrollbar class="default-scrollbar"
                            wrap-class="default-scrollbar__wrap"
                            view-class="scrollbar__view">
                <el-tree :data="menuList"
                         highlight-current
                         node-key="id"
                         default-expand-all>
                  <span class="custom-tree-node"
                        slot-scope="{ node, data }">
                    <span class="custom-tree-node__title"
                          style="font-size: 14px">
                      <i v-if="data.type === 'childNode'"
                         :class="'iconfont icon-clipboard-list'"></i>
                      <i v-if="data.type === 'parentNode' || data.type === 'categoryNode'"
                         :class="'iconfont icon-folder-open'"></i>
                      {{ node.label }}
                    </span>
                    <span>
                      <el-button v-if="data.type === 'childNode'"
                                 class="success-text-btn"
                                 title="发起工作"
                                 type="text"
                                 @click="addJobHandler(data)"
                                 size="mini">
                        <i class="fa fa-plus"></i>
                      </el-button>
                    </span>
                  </span>
                </el-tree>
              </el-scrollbar>
            </div>
          </div>
        </el-card>
      </template>
      <template slot="paneR">
        <split-pane :default-percent='50'
                    :max-percent="40"
                    split="horizontal">
          <template slot="paneL">
            <div style="height: 100%;background-color: #FFF">
              <div class="newJob-main-box">
                <div class="header">
                  <i class="el-icon-star-on"></i><span>常用流程</span>
                </div>
                <div class="body">
                  <el-scrollbar class="default-scrollbar"
                                wrap-class="default-scrollbar__wrap"
                                view-class="scrollbar__view">
                    <el-table :data="commonlyUsedDataList"
                              border
                              :highlight-current-row="true"
                              row-key="id"
                              style="width: 100%;margin-top: 10px"
                              :default-expand-all="true"
                              @row-click="clickHandler">
                      <el-table-column prop="id"
                                       key="id1"
                                       v-if="false">
                      </el-table-column>
                      <el-table-column label="流程名称"
                                       header-align="left"
                                       align="left"
                                       key="name1">
                        <template slot-scope="scope">
                          <p class="key-name">
                            {{ scope.row.name }}
                          </p>
                        </template>
                      </el-table-column>
                      <el-table-column prop="count"
                                       label="发起数量"
                                       key="count"
                                       header-align="center"
                                       align="center"
                                       width="200">
                      </el-table-column>
                      <el-table-column label="最近使用时间"
                                       header-align="center"
                                       key="latelyUserTime"
                                       align="center"
                                       width="200">
                        <template slot-scope="scope">
                          <i class="el-icon-time"></i>
                          <span style="margin-left: 10px">{{ scope.row.latelyUserTime }}</span>
                        </template>
                      </el-table-column>
                    </el-table>
                  </el-scrollbar>
                </div>
              </div>
            </div>
          </template>
          <template slot="paneR">
            <div style="height: 100%;background-color: #FFF">
              <div class="newJob-main-box">
                <div class="header">
                  <i class="el-icon-time"></i><span>最近使用</span>
                </div>
                <div class="body">
                  <el-scrollbar class="default-scrollbar"
                                wrap-class="default-scrollbar__wrap"
                                view-class="scrollbar__view">
                    <el-table :data="recentlyUsedDataList"
                              border
                              :highlight-current-row="true"
                              row-key="id"
                              style="width: 100%;margin-top: 10px"
                              :default-expand-all="true"
                              @row-click="clickHandler">
                      <el-table-column prop="id"
                                       key="id2"
                                       v-if="false">
                      </el-table-column>
                      <el-table-column label="流程名称"
                                       header-align="left"
                                       align="left"
                                       key="name2">
                        <template slot-scope="scope">
                          <p class="key-name">
                            {{ scope.row.name }}
                          </p>
                        </template>
                      </el-table-column>
                      <el-table-column prop="count"
                                       label="发起数量"
                                       key="count"
                                       header-align="center"
                                       align="center"
                                       width="200">
                      </el-table-column>
                      <el-table-column label="最近使用时间"
                                       header-align="center"
                                       key="latelyUserTime"
                                       align="center"
                                       width="200">
                        <template slot-scope="scope">
                          <i class="el-icon-time"></i>
                          <span style="margin-left: 10px">{{ scope.row.latelyUserTime }}</span>
                        </template>
                      </el-table-column>
                    </el-table>
                  </el-scrollbar>
                </div>
              </div>
            </div>
          </template>
        </split-pane>
      </template>
    </split-pane>
    <process-shell :taskId="dataForm.taskId"
                   :formId="dataForm.formId"
                   :flowCode="dataForm.flowCode"></process-shell>
  </div>

</template>

<script>
import splitPane from 'vue-splitpane';
//import ProcessShell from './ProcessShell';

export default {
  name: 'processList',
  data () {
    return {
      messageBox: '',
      currentAppId: '',
      menuList: [],
      // 常用流程
      commonlyUsedDataList: [],
      // 最近使用
      recentlyUsedDataList: [],
      dataForm: {
        jobName: '',
        flowCode: '',
        businessKey: 'ID',
        taskId: '',
        formId: ''

      }
    }
  },
  components: {
    splitPane,
    ProcessShell
  },

  watch: {},
  mounted () {
  },
  created () {
    this.currentAppId = this.$cookie.get('appName')
    this.getMenuList()
  },
  methods: {
    // 获取左边流程类别菜单树
    getMenuList () {
      this.menuList = [];
      this.$http({
        url: this.$http.adornWorkFlowUrl(this.currentAppId + `/wfdFlows/flowListForNewJob/${this.currentAppId}`, true),
        method: 'get',
      }).then((response) => {
        if (response.data && response.data.code === 40000) {
          this.menuList = response.data.treeVOS
          this.usedDataList()
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(response.data.msg)
        }
      }).catch(() => {
      })
    },
    usedDataList () {
      this.commonlyUsedDataList = [];
      this.recentlyUsedDataList = [];
      this.$http({
        url: this.$http.adornWorkFlowUrl(this.currentAppId + `/wfdFlows/latelyFlowListForNewJob/${this.currentAppId}`, true),
        method: 'get',
      }).then((response) => {
        if (response.data && response.data.code === 40000) {
          this.recentlyUsedDataList = response.data.latelyFlowVOS
          this.commonlyUsedDataList = response.data.commonFlowVOS
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(response.data.msg)
        }
      }).catch(() => {
      })
    },
    addJobHandler (data) {
      let newDate = new Date()
      let dateStr = newDate.getFullYear().toString() + newDate.getMonth().toString() +
        newDate.getDate().toString() + '-' + newDate.getMilliseconds().toString()

      this.$router.openTaskWindow({
        flowCode: data.code
      });

    },
    clickHandler (row, column, event) {
      let newDate = new Date()
      let dateStr = newDate.getFullYear().toString() + newDate.getMonth().toString() +
        newDate.getDate().toString() + '-' + newDate.getMilliseconds().toString()
      this.$router.openTaskWindow({ flowCode: row.code });
      //   this.$router.createDynamicRoute({
      //     //路由名称
      //     name: row.name + '-' + dateStr,
      //     //路由地址
      //     path: dateStr,
      //     //引用组件地址
      //     url: 'platform/common/components/ProcessShell.vue',
      //     //标签页 title
      //     title: row.name + '-' + dateStr,
      //   }, { flowCode: row.code })
    },
  },
  computed: {},
}
</script>
<style lang="scss">
@import "@/platform/assets/scss/mixi.scss";
.newJob-main-box {
  position: relative;
  width: 100%;
  height: 100%;

  .header {
    position: relative;
    line-height: 40px;
    padding: 0 10px;
    height: 40px;
    background-color: #f2f6fc;
    color: #303133;
    font-weight: bold;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  }

  .body {
    position: absolute;
    width: 100%;
    top: 40px;
    bottom: 0;
  }
}

.right-card-content {
  .el-card {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.16), 0 0 6px rgba(0, 0, 0, 0.08);
  }
}

.right-card-content.process-chart {
  .el-dropdown__icon {
    margin: -1px 3px;
  }
}

.custom-dark {
  .newJob-main-box {
    .header {
      background-color: $dark--bg--color;
      color: #eee;
    }
    .body {
      background-color: $dark--bg--color;
    }
  }
}
</style>
