<template>
  <el-dialog :visible.sync="visible"
             :title="title"
             :before-close="handleClose"
             custom-class="select-shell-drawer"
             width="1000px"
             append-to-body>
    <div class="split-pane">
      <split-pane :default-percent='70'
                  :min-percent="30"
                  split="vertical">
        <template slot="paneL">
          <div class="select-header"
               style="border-bottom: 1px solid rgba(0,0,0,0.1)">
            <el-row>
              <el-col :span="24"
                      style="padding:9px">
                <Select-Box ref="selectTree"
                            @select="selectionHandler"
                            :treeData="selectData"
                            :model="selectValueName"
                            width="200"
                            placeholder="请选择筛选条件"></Select-Box>
                <Select-Box ref="orgTree"
                            :treeData="store.orgData"
                            @select="orgSelectionHandler"
                            width="200"
                            :model="currentOrg.name"
                            placeholder="请选择组织"
                            style="margin-left: 10px"
                            v-if="selectValueId==='orgSel'"></Select-Box>

                <el-input v-model.trim="searchString"
                          placeholder="请输入姓名/曾用名/拼音/手机号码进行查询"
                          style="width: 400px;margin-left: 10px"
                          size="small"
                          clearable>
                  <el-button slot="append"
                             size="small"
                             type="success"
                             icon="el-icon-search"
                             @click="searchHandler"></el-button>
                </el-input>
              </el-col>
            </el-row>
          </div>
          <div class="select-person-box"
               :style="{height:(height-36)+'px'}">
            <el-row class="header">
              <el-col :span="24"
                      v-if="isSingle"
                      style="text-align: right">
                <el-pagination @size-change="sizeChangeHandler"
                               @current-change="currentChangeHandler"
                               :current-page="pageIndex"
                               :page-sizes="[50,100,150,200]"
                               :page-size="pageSize"
                               :total="totalPage"
                               layout="total,  prev, pager, next, jumper, sizes">
                </el-pagination>
              </el-col>
              <el-col :span="24"
                      v-if="!isSingle">
                <el-col :span="4"
                        style="line-height: 30px;"
                        class="text-align-left">
                  <el-checkbox v-model="checkedAll"
                               @change="selectAllHandler"
                               label="全选">全选
                  </el-checkbox>
                </el-col>
                <el-col :span="20"
                        style="text-align: right">
                  <el-pagination @size-change="sizeChangeHandler"
                                 @current-change="currentChangeHandler"
                                 :current-page="pageIndex"
                                 :page-sizes="[50,100,150,200]"
                                 :page-size="pageSize"
                                 :total="totalPage"
                                 layout="total,  prev, pager, next, jumper, sizes">
                  </el-pagination>
                </el-col>
              </el-col>
            </el-row>
            <div class="select-person-box__main"
                 :style="!isSingle?{height:(height-86)+'px'}:{height:(height-36)+'px'}">
              <el-checkbox-group v-model="tempSelectionResult"
                                 size="mini"
                                 class="check-box">
                <el-checkbox v-for="item in dataList"
                             :label="item.id"
                             @change="checkboxChangeHandler(item)"
                             border>{{item.name}}
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </template>
        <template slot="paneR">
          <el-container class="select-result-box"
                        direction="vertical">
            <el-header height="36px">选择结果：</el-header>
            <el-main>
              <div class="tags-box">
                <el-tag size="medium"
                        style="margin:0 5px 5px 0"
                        v-for="item in selectionResult"
                        closable
                        @close="tagCloseHandler(item)">{{item.name}}
                </el-tag>
              </div>
              <div>
                <el-button size="medium"
                           @click="clearResultHandler">清空选择结果</el-button>
                <el-button type="success"
                           size="medium"
                           @click="submitResultHandler">保存选择结果
                </el-button>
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
import SelectBox from './../components/select/components/SelectBox';

export default {
  name: "SelectUserForApp",
  props: {
    title: {
      type: String,
      default: "选择用户",
    },
    height: {
      type: Number,
      default: 500,
    },
    //是否为单选
    isSingle: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      // 模糊查询字段
      searchString: '',
      visible: false,
      // 所选组织
      currentOrg: {
        name: '',
        id: ''
      },

      //表格数据
      dataList: [],
      dataListLoading: false,
      //当前页面索引
      pageIndex: 1,
      //当前页显示多少条
      pageSize: 50,
      //总页数
      totalPage: 0,
      defaultProps: {
        label: 'name',
        id: 'id'
      },
      store: {
        //组织目录数据
        orgData: []
      },
      selectValueName: '无条件筛选',
      selectValueId: 'noSel',
      selectData: [
        {
          name: '无条件筛选',
          id: 'noSel'
        },
        {
          name: '按组织筛选',
          id: 'orgSel'
        },
      ],
      tempSelectionResult: [],
      // 选择结果
      selectionResult: [],
      checkedAll: false,
      selectType: '',
      messageBox: '',
      //当前集团ID
      currentOrgGroupId: '',
    }
  },
  components: {
    splitPane,
    SelectBox
  },
  methods: {
    selectionHandler (data) {
      this.pageIndex = 1
      this.totalPage = 0
      this.selectValueName = data.name
      this.selectValueId = data.id
      if (data.id === 'noSel') {
        this.currentOrg.id = '';
        this.currentOrg.name = '';
        this.getSysUsers()
      } else if (data.id === 'orgSel') {
        if (this.store.orgData.length > 0) {
          this.currentOrg.id = this.store.orgData[0].id
          this.currentOrg.name = this.store.orgData[0].name
          this.getSysUsers()
        } else {
          this.currentOrg.id = '';
          this.currentOrg.name = '';
          this.dataList = [];
        }
      }
    },
    orgSelectionHandler (data) {
      this.currentOrg = data;
      this.pageIndex = 1
      this.totalPage = 0
      this.getSysUsers()
    },
    //关闭前的回调
    handleClose (done) {
      done();
    },
    init (groupId) {
      // 获取集团ID
      this.currentOrgGroupId = groupId
      this.visible = true
      this.selectionResult = []
      this.tempSelectionResult = []
      this.selectValueName = '无条件筛选'
      this.selectValueId = 'noSel'
      this.store.orgData = []
      this.currentOrg.id = ''
      this.currentOrg.name = ''
      this.pageIndex = 1
      this.totalPage = 0
      // 请求组织目录数据
      this.getOrgData();
      // 获得用户列表
      this.getSysUsers()
    },
    getOrgData () {
      this.$http({
        url: this.$http.adornUrl('/orgOrganizations'),
        method: 'get',
        params: this.$http.adornParams({
          'groupId': this.currentOrgGroupId
        })
      }).then(result => {
        this.store.orgData = result.data.list
      })
    },
    getSysUsers () {
      let orgId;
      if (this.currentOrg === undefined || this.currentOrg === null) {
        orgId = ''
      } else {
        orgId = this.currentOrg.id
      }
      this.dataListLoading = true;
      let url = '/bdPersonDocs'
      let params = {
        organizationId: orgId,
        current: this.pageIndex,
        size: this.pageSize,
        searchString: this.searchString,
        groupId: this.currentOrgGroupId
      }
      this.$http({
        url: this.$http.adornUrl(url),
        params: this.$http.adornParams(params),
        method: 'get'
      }).then((response) => {
        this.dataList = response.data.page.records;
        this.totalPage = response.data.page.total;
        this.dataListLoading = false;
      }).catch(() => {
        this.dataList = []
        this.dataListLoading = false;
      })
    },
    //标签关闭处理
    tagCloseHandler (data) {
      this.tempSelectionResult = this.tempSelectionResult.filter(item => item !== data.id);
      this.selectionResult = this.selectionResult.filter(item => item.id !== data.id);
      this.checkedAll = false
    },
    //清空所有选择
    clearResultHandler () {
      this.checkedAll = false
      this.selectionResult = [];
      this.tempSelectionResult = []
    },
    //提交数据处理
    submitResultHandler () {
      //提交结果
      //输出
      this.$emit('submit', this.selectionResult);
      this.visible = false;
    },
    //搜索处理
    searchHandler () {
      this.pageIndex = 1
      this.totalPage = 0
      this.getSysUsers()
    },
    //分页大小发生变化
    sizeChangeHandler (val) {
      this.pageSize = val;
      this.pageIndex = 1;
      this.getSysUsers()
    },
    // 分页空间 当前页改变 触发事件方法
    currentChangeHandler (val) {
      this.pageIndex = val;
      this.getSysUsers()
    },
    //checkbox 变化处理
    checkboxChangeHandler (data) {
      //是否单选
      if (!this.isSingle) {
        // 多选
        let has = false;
        this.selectionResult.forEach((item, index) => {
          if (item.id === data.id) {
            this.selectionResult.splice(index, 1)
            has = true;
            this.checkedAll = false;
          }
        });
        if (!has) {
          this.selectionResult.push({
            id: data.id,
            name: data.name
          })
          this.checkAllFlag()
        }
      } else {
        // 单选
        this.tempSelectionResult = [];
        this.selectionResult = [];
        this.tempSelectionResult.push(data.id);
        this.selectionResult.push({ id: data.id, name: data.name })
      }
    },
    checkAllFlag () {
      let selectedIdList = [];
      this.selectionResult.forEach(selected => {
        selectedIdList.push(selected.id)
      });
      if (this.dataList.length > 0) {
        let existAllFlag = true;
        this.dataList.forEach(item => {
          if (selectedIdList.indexOf(item.id) < 0) {
            existAllFlag = false
          }
        });
        if (existAllFlag) {
          this.checkedAll = true
        }
      }
    },//全选处理
    selectAllHandler (val) {
      if (val) {
        //全选
        this.dataList.forEach((item, index) => {
          let has = this.tempSelectionResult.indexOf(item.id);
          if (has === -1) {
            this.tempSelectionResult.push(item.id);
            this.selectionResult.push({
              id: item.id,
              name: item.name,
            })
          }
        })
      } else {
        //全不选
        this.dataList.forEach((item, index) => {
          this.tempSelectionResult = this.tempSelectionResult.filter(itemA => itemA !== item.id);
          this.selectionResult = this.selectionResult.filter(itemB => itemB.id !== item.id);
        })
      }
    },
  }
}
</script>

<style lang="scss">
</style>
