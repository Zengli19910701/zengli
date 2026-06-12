<template>
  <article class="sub-page parent-dom">
    <sub-page-card-box>
      <el-row slot="header"
              class="text-align-right">
        <el-col :span="4"
                :offset="20"
                class="button-group-align-right">
          <el-button-group style="margin-left: 10px">
            <el-tooltip class="item"
                        effect="dark"
                        v-if="activeName==='noRead'"
                        content="全部已读"
                        placement="top-start">
              <el-button type="primary"
                         icon="fa fa-book"
                         size="small"
                         @click="readAllHandler">
              </el-button>
            </el-tooltip>
            <el-tooltip class="item"
                        effect="dark"
                        content="批量删除"
                        placement="top-start"
                        style="margin-left: 10px">
              <el-button type="danger"
                         v-if="activeName==='noRead'"
                         icon="el-icon-delete"
                         size="small"
                         :disabled="unReadDataListSelections.length<=0"
                         @click="deleteSelectHandler(unReadDataListSelections)">
              </el-button>
              <el-button type="danger"
                         v-if="activeName==='read'"
                         icon="el-icon-delete"
                         size="small"
                         :disabled="readDataListSelections.length<=0"
                         @click="deleteSelectHandler(readDataListSelections)">
              </el-button>
            </el-tooltip>
          </el-button-group>
        </el-col>
      </el-row>
      <div slot="body">
        <el-tabs type="border-card"
                 v-model="activeName"
                 @tab-click="tabHandleClick">
          <el-tab-pane label="未读信息"
                       name="noRead"
                       style="min-height: 700px">
            <!--                        <vxe-toolbar id="toolbar_demo5" :resizable="{storage: true}"-->
            <!--                                     style="height: 30px" size="small"-->
            <!--                                     :custom="{storage: true, checkMethod: checkColumnMethod1}">-->
            <!--                        </vxe-toolbar>-->
            <vxe-table border
                       highlight-hover-row
                       highlight-hover-column
                       resizable
                       ref="table1"
                       :loading="unReadDataListLoading"
                       @cell-dblclick="cellClickHandler"
                       @checkbox-all="selectUnReadAllEvent"
                       @checkbox-change="selectUnReadChangeEvent"
                       :data="unReadDataList"
                       :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}">
              <vxe-table-column field="checkbox"
                                type="checkbox"
                                width="60"
                                align="center">
              </vxe-table-column>
              <vxe-table-column title="创建时间"
                                field="createTime"
                                align="left"
                                header-align="left"
                                width="200"
                                sortable>
                <template slot-scope="scope">
                  <i class="el-icon-time"></i>
                  <span style="margin-left: 10px">{{ scope.row.createTime }}</span>
                </template>
              </vxe-table-column>
              <vxe-table-column field="title"
                                title="标题"
                                align="left"
                                header-align="left"
                                width="300"
                                sortable>
              </vxe-table-column>
              <vxe-table-column field="content"
                                title="内容"
                                min-width="500px"
                                align="left"
                                header-align="left"
                                show-overflow
                                sortable>
              </vxe-table-column>
              <vxe-table-column field="operate"
                                title="操作"
                                align="left"
                                header-align="left">
                <template slot-scope="scope">
                  <el-button size="mini"
                             type="primary"
                             title="已读"
                             icon="fa fa-book"
                             @click="editHandler(scope.row.id)"
                             plain>
                  </el-button>
                  <el-button size="mini"
                             type="danger"
                             title="删除"
                             icon="el-icon-delete"
                             @click="deleteOneHandle(scope.row.id)"
                             plain>
                  </el-button>
                </template>
              </vxe-table-column>
            </vxe-table>
            <vxe-pager perfect
                       :loading="unReadDataListLoading"
                       :current-page="unReadPageIndex"
                       :page-size="unReadPageSize"
                       :total="unReadTotalPage"
                       :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
                       @page-change="unReadHandlePageChange">
            </vxe-pager>
          </el-tab-pane>
          <el-tab-pane label="已读信息"
                       name="read"
                       style="min-height: 700px">
            <!--                        <vxe-toolbar id="toolbar_demo5" :resizable="{storage: true}"-->
            <!--                                     style="height: 30px" size="small"-->
            <!--                                     :custom="{storage: true, checkMethod: checkColumnMethod2}">-->
            <!--                        </vxe-toolbar>-->
            <vxe-table border
                       highlight-hover-row
                       highlight-hover-column
                       resizable
                       ref="table1"
                       :loading="readDataListLoading"
                       :data="readDataList"
                       @cell-dblclick="cellClickHandler"
                       @checkbox-all="selectReadAllEvent"
                       @checkbox-change="selectReadChangeEvent"
                       :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}">
              <vxe-table-column field="checkbox"
                                type="checkbox"
                                width="60"
                                align="center">
              </vxe-table-column>
              <vxe-table-column title="创建时间"
                                field="createTime"
                                align="left"
                                header-align="left"
                                width="200"
                                sortable>
                <template slot-scope="scope">
                  <i class="el-icon-time"></i>
                  <span style="margin-left: 10px">{{ scope.row.createTime }}</span>
                </template>
              </vxe-table-column>
              <vxe-table-column field="title"
                                title="标题"
                                align="left"
                                header-align="left"
                                width="300"
                                sortable>
              </vxe-table-column>
              <vxe-table-column field="content"
                                title="内容"
                                min-width="500px"
                                align="left"
                                header-align="left"
                                show-overflow
                                sortable>
              </vxe-table-column>
              <vxe-table-column field="operate"
                                title="操作"
                                align="left"
                                header-align="left">
                <template slot-scope="scope">
                  <el-button size="mini"
                             type="danger"
                             title="删除"
                             icon="el-icon-delete"
                             @click="deleteOneHandle(scope.row.id)"
                             plain>
                  </el-button>
                </template>
              </vxe-table-column>
            </vxe-table>
            <vxe-pager perfect
                       :loading="readDataListLoading"
                       :current-page="readPageIndex"
                       :page-size="readPageSize"
                       :total="readTotalPage"
                       :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
                       @page-change="ReadHandlePageChange">
            </vxe-pager>
          </el-tab-pane>
        </el-tabs>
      </div>
    </sub-page-card-box>
  </article>
</template>

<script>
import SubPageCardBox from '@/platform/common/components/SubPageCardBox'

export default {
  name: "ReadMessage",
  data () {
    return {
      createTime: [],

      readDataList: [],
      readDataListLoading: false,
      readPageIndex: 1,
      readPageSize: 10,
      readTotalPage: 0,
      readDataListSelections: [],


      unReadDataList: [],
      unReadDataListLoading: false,
      messageBox: null,
      unReadPageIndex: 1,
      unReadPageSize: 10,
      unReadTotalPage: 0,
      unReadDataListSelections: [],

      userInfo: '',
      userId: '',
      appId: '',
      activeName: 'noRead',
    }
  },
  components: {
    SubPageCardBox
  },
  created () {
    this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
    this.appId = this.platformConfig.appName || this.$cookie.get('appName')
    this.userId = this.userInfo.user.id
    this.tabHandleClick()
  },
  methods: {
    cellClickHandler (data) {
      if (data.row.url) {
        let type = data.row.url.split(",")[0];
        let url = data.row.url.substring(type.length + 1, data.row.url.length + 1);
        if (type === "vue") {
          this.$router.push({ path: "/" + url })
        }
      }
    },
    checkColumnMethod1 ({ column }) {
      if (column.property === 'checkbox') {
        return false
      }
      if (column.property === 'operate') {
        return false
      }
      return true
    },
    checkColumnMethod2 ({ column }) {
      if (column.property === 'checkbox') {
        return false
      }
      if (column.property === 'operate') {
        return false
      }
      return true
    },
    tabHandleClick () {
      this.unReadDataListSelections = []
      this.readDataListSelections = []
      if (this.activeName === 'noRead') {
        this.unReadDataList = []
        this.unReadDataListLoading = true
        this.$http({
          url: this.$http.adornMessagerUrl(`/orgauth/orgauth/sysMsgs/page/noReadMsg/${this.userId}/${this.appId}/${this.unReadPageSize}/${this.unReadPageIndex}`, false),
          method: 'get',
        }).then(({ data }) => {
          if (data.records.length > 0) {
            this.unReadDataList = data.records;
            this.unReadTotalPage = data.total;
          } else {
            this.unReadDataList = []
            if (this.unReadPageIndex > 1) {
              this.unReadPageIndex--
              this.tabHandleClick()
            }
          }
          this.unReadDataListLoading = false

        })

      } else {
        this.readDataList = []
        this.readDataListLoading = true
        this.$http({
          url: this.$http.adornMessagerUrl(`/orgauth/orgauth/sysMsgs/page/readMsg/${this.userId}/${this.appId}/${this.readPageSize}/${this.readPageIndex}`, false),
          method: 'get',
        }).then(({ data }) => {
          if (data.records.length > 0) {
            this.readDataList = data.records;
            this.readTotalPage = data.total;
          } else {
            this.readDataList = []
            if (this.readPageIndex > 1) {
              this.readPageIndex--
              this.tabHandleClick()
            }
          }
          this.readDataListLoading = false
        })
      }
    },
    unReadHandlePageChange ({ currentPage, pageSize }) {
      this.unReadPageIndex = currentPage
      this.unReadPageSize = pageSize
      this.tabHandleClick()
    },
    ReadHandlePageChange ({ currentPage, pageSize }) {
      this.readPageIndex = currentPage
      this.readPageSize = pageSize
      this.tabHandleClick()
    },
    selectReadChangeEvent (a) {
      this.readDataListSelections = []
      this.readDataListSelections = a.selection
    },
    selectReadAllEvent (a) {
      this.readDataListSelections = []
      this.readDataListSelections = a.selection
    },
    selectUnReadChangeEvent (a) {
      this.unReadDataListSelections = []
      this.unReadDataListSelections = a.selection
    },
    selectUnReadAllEvent (a) {
      this.unReadDataListSelections = []
      this.unReadDataListSelections = a.selection
    },
    editHandler (id) {
      this.$http({
        url: this.$http.adornMessagerUrl(`/orgauth/orgauth/sysMsgs/action/update/msgRead`),
        method: 'post',
        params: this.$http.adornParams({
          msgId: id,
          userId: this.userId
        })
      }).then((result) => {
        if (result.status === 200) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: '更新成功！',
            type: 'success',
            duration: 1500
          });
          this.tabHandleClick()
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error('更新失败！')
        }
      })
    },
    deleteOneHandle (id) {
      this.$http({
        url: this.$http.adornMessagerUrl(`/orgauth/orgauth/sysMsgs/action/delete/msg`),
        method: 'post',
        params: this.$http.adornParams({
          msgId: id,
          userId: this.userId
        })
      }).then((result) => {
        if (result.status === 200) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: '删除成功！',
            type: 'success',
            duration: 1500
          });
          this.tabHandleClick()
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error('删除失败！')
        }

      })
    },
    deleteSelectHandler (rows) {
      let ids = rows.map(item => {
        return item.id
      });
      let this_ = this;
      $.ajax({
        type: 'POST',
        data: {
          "ids": ids,
          "userId": this.userId
        },
        url: this.$http.adornMessagerUrl(`/orgauth/orgauth/sysMsgs/action/delete/msgs`),
        success: function (r) {
          if (r) {
            this_.messageBox && this_.messageBox.close();
            this_.messageBox = this_.$message({
              message: '删除成功！',
              type: 'success',
              duration: 1500
            });
            this_.tabHandleClick()
          } else {
            this_.messageBox && this_.messageBox.close();
            this_.messageBox = this_.$message.error('删除失败！')
          }
        }
      });

      // this.appHttp({
      //     url: this.appHttp.adornAppRequestUrl(`/interfaces/sysMsgs/action/delete/msgs`),
      //     method: 'post',
      //     data:this.appHttp.adornData({
      //         msgIds: ids,
      //     })
      // }).then((result)=>{
      //     if (result.status===200) {
      //         this.messageBox && this.messageBox.close();
      //         this.messageBox = this.$message({
      //             message: '更新成功！',
      //             type: 'success',
      //             duration: 1500
      //         });
      //         this.tabHandleClick()
      //     } else {
      //         this.messageBox && this.messageBox.close();
      //         this.messageBox = this.$message.error('更新失败！')
      //     }
      // })

    },
    readAllHandler () {
      this.$http({
        url: this.$http.adornMessagerUrl(`/orgauth/orgauth/sysMsgs/action/update/allMsgRead`),
        method: 'post',
        params: this.$http.adornParams({
          appId: this.appId,
          userId: this.userId
        })
      }).then((result) => {
        if (result.status === 200) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: '更新成功！',
            type: 'success',
            duration: 1500
          });
          this.tabHandleClick()
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error('更新失败！')
        }
      })
    }
  }
}
</script>

<style scoped>
</style>
