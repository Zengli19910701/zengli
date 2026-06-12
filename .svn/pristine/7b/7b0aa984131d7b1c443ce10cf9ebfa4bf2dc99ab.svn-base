<template>
  <article class="common-sub-page">
    <div class="common-sub-page__header"
         style="">
      <el-row style="margin: 15px 10px">
        <el-col :span="24"
                class="text-align-left">
          <span>流程状态：</span>
          <el-select v-model="flowNature.flowState"
                     size="small"
                     placeholder="请选择状态"
                     @change="changeFlowState()">
            <el-option v-for="item in flowStates"
                       :key="item.id"
                       :label="item.name"
                       :value="item.id">
            </el-option>
          </el-select>
          <span style="margin-left: 10px">范 围：</span>
          <el-select v-model="flowNature.range"
                     size="small"
                     placeholder="请选择范围"
                     @change="changeRanges()">
            <el-option v-for="item in ranges"
                       :key="item.id"
                       :label="item.name"
                       :value="item.id">
            </el-option>
          </el-select>
        </el-col>
        <el-col :span="24"
                class="text-align-left"
                style="margin-top: 10px">
          <span>时间范围：</span>
          <el-date-picker size="small"
                          v-model="timeValue"
                          type="daterange"
                          align="right"
                          unlink-panels
                          range-separator="至"
                          start-placeholder="开始日期"
                          end-placeholder="结束日期"
                          :picker-options="pickerOptions">
          </el-date-picker>
        </el-col>
        <el-col :span="10"
                class="text-align-left"
                style="margin: 10px 0px">
          <span>内容检索：</span>
          <flow-selection-tree style="margin: 0px 10px 0px 1px"
                               ref="treeInput"
                               size="small"
                               width="30%"
                               :treeInputWidth="400"
                               :treeData="flowData"
                               @listenToChildEvent="getJobSummary">
          </flow-selection-tree>
          <el-input clearable
                    v-model="flowNature.searchStr"
                    style="width: 30%"
                    size="small">
          </el-input>
          <el-button type="primary"
                     size="small"
                     style="margin-left: 10px"
                     icon="el-icon-search"
                     @click="searchHandler()">查询
          </el-button>
        </el-col>
        <el-col :span="14"
                class="text-align-right"
                style="margin: 10px 0px">
          <el-button-group>
            <el-button title="移交工作"
                       size="small"
                       style="margin-right: 5px"
                       type="primary"
                       icon="fa fa-exchange"
                       :disabled="selection.length <= 0"
                       @click=""> 移交
            </el-button>
            <el-button title="刷新"
                       size="small"
                       style="margin-right: 5px"
                       icon="el-icon-refresh"
                       @click="">刷新
            </el-button>
          </el-button-group>
        </el-col>
      </el-row>
    </div>
    <div class="common-sub-page__main"
         style="top:156px;">
      <el-card style="top:60px">
        <el-table :data="jobSummaryList"
                  border
                  row-key="id"
                  style="width: 100%"
                  :default-expand-all="true"
                  @selection-change="selectionChangeHandle"
                  @row-dblclick="rowDoubleClickHandler">
          <el-table-column type="selection"
                           header-align="center"
                           align="center"
                           key="selection"
                           width="50">
          </el-table-column>
          <el-table-column prop="id"
                           key="id"
                           v-if="false">
          </el-table-column>
          <el-table-column label="工作摘要/文号"
                           header-align="left"
                           align="left"
                           key="flowNo">
            <template slot-scope="scope">
              <span style="color: #8d929f">工作文号：</span>{{scope.row.flowNo}}
              <br>
              <span style="color: #8d929f">项目名称：</span>{{scope.row.entryName}}
              <br>
              <span style="color: #8d929f">建设单位：</span>{{scope.row.constructionUnit}}
            </template>
          </el-table-column>
          <el-table-column prop="originator"
                           label="发起人"
                           key="originator"
                           header-align="center"
                           align="center"
                           width="150">
          </el-table-column>
          <el-table-column label="发起时间"
                           header-align="center"
                           key="startTime"
                           align="center"
                           width="200">
            <template slot-scope="scope">
              <i class="el-icon-time"></i>
              <span style="margin-left: 10px">{{ scope.row.startTime }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="flowState"
                           label="流程状态"
                           header-align="center"
                           key="flowState"
                           align="center"
                           width="100">
          </el-table-column>
          <el-table-column prop="nowStep"
                           label="当前步骤"
                           header-align="center"
                           key="nowStep"
                           width="200"
                           show-overflow-tooltip
                           align="center">
          </el-table-column>
          <el-table-column prop="nowSponsor"
                           label="当前主办人"
                           header-align="center"
                           key="nowSponsor"
                           align="center"
                           width="200">
          </el-table-column>
          <el-table-column prop="explain"
                           label="工作说明"
                           header-align="center"
                           key="explain"
                           align="center"
                           show-overflow-tooltip
                           width="200">
          </el-table-column>
        </el-table>
        <el-pagination :background="true"
                       @size-change="sizeChangeHandle"
                       @current-change="currentChangeHandle"
                       :current-page="pageIndex"
                       :page-sizes="[10, 20, 50, 100]"
                       :page-size="pageSize"
                       :total="totalPage"
                       layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
      </el-card>
    </div>

  </article>
</template>

<script>
import flowSelectionTree from '../../common/components/flowSelectionTree'

export default {
  // 工作移交
  name: "jobTransfer",
  data () {
    return {
      messageBox: '',
      appId: '',
      flowStates: [
        {
          id: 'all',
          name: '所有状态'
        },
        {
          id: 'executing',
          name: '正在执行'
        },
        {
          id: 'stopped',
          name: '已经停止'
        },
        {
          id: 'cancelled',
          name: '已经作废'
        }
      ],
      ranges: [
        {
          id: 'all',
          name: '所有状态'
        },
        {
          id: 'ownLaunch',
          name: '我发起的'
        },
        {
          id: 'ownHandle',
          name: '我经办的'
        },
        {
          id: 'ownConcern',
          name: '我关注的'
        },
        {
          id: 'flowLaunch',
          name: '流程发起人'
        },
        {
          id: 'currentHost',
          name: '当前主办人'
        },
      ],
      flowData: [],
      flowNature: {
        flowId: '0',
        flowName: '所有流程',
        flowType: 'parentNode',
        searchStr: '',
        flowState: 'all',
        range: 'all'
      },
      selection: [],
      jobSummaryList: [
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },
        {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        }, {
          id: '1',
          flowNo: '合同评审(20191012-00439)',
          entryName: '湖北信安通VR虚拟可视化域开发技术服务合同',
          constructionUnit: '湖北信安通科技有限责任公司',
          originator: 'rtewrt',
          startTime: '2019-10-10 12:14:15',
          flowState: "已结束",
          nowStep: '最低气温无群二群二群',
          nowSponsor: '小王',
          explain: 'gfawtheahrwqhffe'
        },

      ],
      timeValue: '',
      pickerOptions: {
        shortcuts: [{
          text: '最近一周',
          onClick (picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick (picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick (picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      //当前页面索引
      pageIndex: 1,
      //当前页显示多少条
      pageSize: 10,
      //总页数
      totalPage: 0,
    }
  },
  components: { flowSelectionTree },
  created () {
    this.appId = this.$cookie.get("appName")
    this.initFlowNature()
    this.getWorkFlowDataList()
  },
  methods: {
    initFlowNature () {
      this.flowNature.flowId = '0'
      this.flowNature.flowName = '所有流程'
      this.flowNature.flowType = 'parentNode'
      this.flowNature.searchStr = ''
      this.flowNature.flowState = 'all'
      this.flowNature.range = 'all'
    },
    getWorkFlowDataList () {
      this.selection = []
      this.flowData = []
      this.flowData.push({
        name: '所有流程', id: '0', type: 'parentNode', children: [
          {
            name: "销售管理",
            id: '11',
            type: 'categoryNode',
            children: [
              {
                name: '标书申请流程',
                id: '111',
                type: 'childNode'
              },
              {
                name: '销售支持申请',
                id: '112',
                type: 'childNode'
              },
              {
                name: '报价申请流程',
                id: '113',
                type: 'childNode'
              }
            ]
          },
          {
            name: "行政管理",
            id: '12',
            type: 'categoryNode',
            children: [
              {
                name: '礼品申请',
                id: '121',
                type: 'childNode'
              },
              {
                name: '办公用户申请',
                id: '122',
                type: 'childNode'
              }
            ]
          }
        ]
      })
      this.$nextTick(() => {
        this.$refs.treeInput.treeSelectedData = this.flowNature
      })
    },
    // 获取工作摘要/ 文号
    getJobSummary (data) {
      this.flowNature.flowId = data.flowId
      this.flowNature.flowName = data.flowName
      this.flowNature.flowType = data.flowType
      // 得到jobSummaryList
      // this.getJobSummaryList(this.flowNature)
    },
    changeFlowState () {
      this.getJobSummary(this.flowNature)
    },
    changeRanges () {
      this.getJobSummary(this.flowNature)
    },
    selectionChangeHandle (val) {
      this.selection = val
    },
    searchHandler () {
      this.pageIndex = 1
      this.getJobSummary(this.flowNature)
    },
    // 每页数
    sizeChangeHandle (val) {
      this.pageSize = val
      this.pageIndex = 1
      this.getJobSummary(this.flowNature)
    },
    // 分页空间 当前页改变 触发事件方法
    currentChangeHandle (val) {
      this.pageIndex = val
      this.getJobSummary(this.flowNature)
    },
    // 当表格某一行被双击时触发
    rowDoubleClickHandler (row, column, event) {
    }
  }
}
</script>

<style scoped>
</style>
