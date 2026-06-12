<template>
  <article>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
          <template v-slot:buttons>
            <el-row :gutter="24">
<!--              <el-col :span="4">-->
<!--                <el-select v-model="sectionId" placeholder="请选择阶段" @change="sectionSelect">-->
<!--                  <el-option :value="''" label="全部阶段"></el-option>-->
<!--                  <el-option v-for="item in sectionList" :key="item.id" :value="item.id"-->
<!--                             :label="item.name"></el-option>-->
<!--                </el-select>-->
<!--              </el-col>-->
              <el-col :span="4">
  <!--                <el-select v-model="teamId" placeholder="请选择班组" @change="getDataList">-->
  <!--                  <el-option :value="''" label=""></el-option>-->
  <!--                  <el-option v-for="item in teamList" :key="item.id" :value="item.id"-->
  <!--                             :label="item.name"></el-option>-->
  <!--                </el-select>-->
              </el-col>
              <el-col :span="4">
                <el-select v-model="state" placeholder="当前状态" @change="getDataList">
                  <el-option :value="''" label=""></el-option>
                  <el-option :key="'计划'" :value="'计划'" :label="'计划'"></el-option>
                  <el-option :key="'派工'" :value="'派工'" :label="'派工'"></el-option>
                  <el-option :key="'准备'" :value="'准备'" :label="'准备'"></el-option>
                  <el-option :key="'生产'" :value="'生产'" :label="'生产'"></el-option>
                  <el-option :key="'待检'" :value="'待检'" :label="'待检'"></el-option>
                  <el-option :key="'完成'" :value="'完成'" :label="'完成'"></el-option>
                </el-select>
              </el-col>
              <el-col :span="4">
                <el-select v-model="taskState" placeholder="任务状态" @change="getDataList">
                  <el-option :value="''" label=""></el-option>
                  <el-option :key="'完成'" :value="'正常'" :label="'正常'"></el-option>
                  <el-option :key="'准备'" :value="'暂停'" :label="'暂停'"></el-option>
                </el-select>
              </el-col>
              <!--            <el-col :span="8">-->
              <!--                <el-date-picker-->
              <!--                        value-format="yyyy-MM-dd"-->
              <!--                        v-model="timeValue"-->
              <!--                        type="daterange"-->
              <!--                        range-separator="至"-->
              <!--                        start-placeholder="开始日期"-->
              <!--                        end-placeholder="开始日期">-->
              <!--                </el-date-picker>-->
              <!--            </el-col>-->
              <el-col :span="6">
                <el-input
                    style="margin-left: 20px;float: right;"
                    placeholder="请输入任务单号/工序编号/工序名称进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable>
                  <el-button slot="append"
                             icon="el-icon-search" @click="getDataList">
                  </el-button>
                </el-input>
              </el-col>
            </el-row>
          </template>
          <!--            <template v-slot:tools>-->
          <!--                <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"-->
          <!--                            icon="vxe-icon&#45;&#45;plus"></vxe-button>-->
          <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete"-->
          <!--                            @click="deleteHandle(false,'','')"-->
          <!--                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>-->
          <!--            </template>-->
        </vxe-toolbar>
      </div>

      <vxe-table
          slot="body"
          align="left"
          size="small"
          show-overflow
          export-config
          highlight-current-row
          resizable
          row-key
          :loading="dataListLoading"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :data="dataList"
      >
        <vxe-table-column
            type="checkbox"
            field="checkbox"
            width="50"
            fixed="left"
        ></vxe-table-column>
        <vxe-table-column title="任务单号" field="taskNo">
        </vxe-table-column>
<!--        <vxe-table-column title="工段名称" field="sectionName">-->
<!--        </vxe-table-column>-->
        <vxe-table-column title="班组" field="groupName">
        </vxe-table-column>
        <vxe-table-column title="产品名称" field="productName">
        </vxe-table-column>
        <vxe-table-column title="工序编号" field="processNo">
        </vxe-table-column>
        <vxe-table-column title="工序名称" field="processName">
        </vxe-table-column>
        <vxe-table-column
            title="人员"
            :show-overflow="false">
          <template slot-scope="scope">
            <p v-for="item in scope.row.userNameList">{{item}}</p>
          </template>
        </vxe-table-column>
        <vxe-table-column title="计划开始时间" field="planStartTime">
        </vxe-table-column>
        <vxe-table-column title="计划结束时间" field="planEndTime">
        </vxe-table-column>
        <vxe-table-column title="当前状态" field="state" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.state=='计划'" effect="light" type="success">{{ scope.row.state }}</el-tag>
            <el-tag v-if="scope.row.state=='派工'" effect="dark" type="danger">{{ scope.row.state }}</el-tag>
            <el-tag v-if="scope.row.state=='准备'" effect="dark" type="primary">{{ scope.row.state }}</el-tag>
            <el-tag v-if="scope.row.state=='生产'" effect="dark" type="success">{{ scope.row.state }}</el-tag>
            <el-tag v-if="scope.row.state=='待检'" effect="dark" type="warning">{{ scope.row.state }}</el-tag>
            <el-tag v-if="scope.row.state=='完成'" effect="dark" type="info">{{ scope.row.state }}</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
            field="taskState"
            align="center"
            title="任务状态"
            :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.taskState=='正常'" effect="dark" type="success">{{ scope.row.taskState }}</el-tag>
            <el-tag v-if="scope.row.taskState=='暂停'" effect="dark" type="danger">{{ scope.row.taskState }}</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column title="工序内容" field="processContent">
        </vxe-table-column>
      </vxe-table>

      <vxe-pager
          slot="footer"
          perfect
          size="small"
          :current-page="current"
          :page-size="size"
          :total="total"
          :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
          @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
  </article>
</template>
​
<script>

export default {
  data() {
    return {
      dataListLoading: false,
      startDate: '',
      endDate: '',
      selectValue: '',
      timeValue: [],
      sectionId: '',
      teamId: '',
      state: '',
      taskState: '',
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      currentRow: [],
      current: 1,
      size: 10,
      total: 0,
      dataList: [],
      sectionList: [],
      teamList: [],
      firstDataId: '',
      search: '',
      dataRule: {}
    }
  },

  created() {
    this.getSectionList();
    this.getTeamList();
    this.getDataList();
  },

  components: {},

  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },
    //分页改变
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    clickHandler(row, column, event) {

    },

    searchHandler() {
      this.getDataList()
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id)
        this.dataListSelectionsName.push(val.records[i].processName)
      }
    },

    sectionSelect() {
      this.teamId = ''
      this.getTeamList();
      this.getDataList();
    },

    //工段列表
    getSectionList() {
      this.sectionList = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/basSection/querySectionIdAndName'),
        method: 'get',
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.sectionList = data.list
          console.log(data.list)
        } else {
          this.sectionList = []
        }
      })
    },

    //班组列表
    getTeamList() {
      this.teamList = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/team/queryTeamIdAndNameBySectionId'),
        params: this.appHttp.adornParams({
          'sectionId': this.sectionId,
        }),
        method: 'get',
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.teamList = data.list
        } else {
          this.teamList = []
        }
      })
    },


    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/wipTask/wipTask'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'sectionId': this.sectionId,
          'teamId': this.teamId,
          'state': this.state,
          'taskState': this.taskState,
          'firstDataId': this.firstDataId,
          'search': this.search,
          'startDate': this.timeValue != null ? this.timeValue[0] : '',
          'endDate': this.timeValue != null ? this.timeValue[1] : '',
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
  }
}
</script>
<style>
.page {
  position: absolute;
  bottom: 0;
  left: 16px;
  width: calc(100% - 32px);
}
</style>