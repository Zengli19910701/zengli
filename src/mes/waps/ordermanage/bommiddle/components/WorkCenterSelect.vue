<template>
  <el-dialog  :visible.sync="visible"
  title="工作中心选择"
    :modal= false
    width="80%"
    center
  >
  <el-col :span="12">
                  <el-input
                    placeholder="请输入工作中心编号/工作中心名称进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="margin-right: 10px;width: 80%;">
                  <el-button slot="append"
                             icon="el-icon-search" @click="getList"></el-button>
                </el-input>
                <el-button-group>
                  <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                    <el-button class="reset-btn"
                               type="media"
                               size="small"
                               icon="el-icon-refresh"
                               @click="refresh()">
                    </el-button>
                  </el-tooltip>
                </el-button-group>
                  </el-col>
    <!-- <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="出勤模板编号" prop="teamCode">
        <el-input
          v-model="queryParams.teamCode"
          placeholder="请输入出勤模板编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="出勤模板名称" prop="teamName">
        <el-input
          v-model="queryParams.teamName"
          placeholder="请输入出勤模板名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form> -->

    <el-table v-loading="loading" :data="teamList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="工作中心编号" align="center" prop="wcno" ></el-table-column>
      <el-table-column label="工作中心名称" align="center" prop="wcname" ></el-table-column>
      <el-table-column label="部门编号" align="center" prop="deptno" ></el-table-column>
      <el-table-column label="部门名称" align="center" prop="deptname" ></el-table-column>
      <!-- <el-table-column label="创建时间" align="center" prop="createTime" ></el-table-column> -->
      <!-- <el-table-column label="出勤模板名称" align="center" prop="shiftTemplateName" /></el-table-column> -->
      <!-- <el-table-column label="备注" align="center" prop="remark" /></el-table-column> -->
    </el-table>
        <vxe-pager
          slot="footer"
          perfect
          size="small"
          :current-page="current"
          :page-size="size"
          :total="total"
          :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
          @page-change="currentChangeHandle"
      >
      </vxe-pager> 
      <div class="button-container">
        <el-button type="primary" @click="confirmSelect">确 定</el-button>
        <el-button @click="visible=false">取 消</el-button>
      </div>
    <!-- <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
    <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="confirmSelect">确 定</el-button>
        <el-button @click="showFlag=false">取 消</el-button>
    </div> -->
  </el-dialog>
</template>

<script>
export default {
  name: "ApsShiftTempSelect",
  data() {
    return {
      visible: false,
      search: '',
      current: 1,
      size: 15,
      total: 0,
      showFlag:false,
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      selectedRows:[],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 班组表格数据
      teamList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        teamCode: null,
        teamName: null,
      },
    };
  },
  created() {
    // this.getList();
  },
  methods: {
    init() {
      this.visible = true;
      this.getList();
    },
    refresh() {
      this.search = ''
      this.getList()
    },
        // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getList()
    },
    //分页改变
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },
    getList() {
      this.loading = true;
      this.appHttp({
          url: this.appHttp.adornAppUrl('/ApsBom/selectWorkCenter'),
          method: 'get',
          params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search': this.search
        })
      }).then(response => {
        this.teamList = response.data.page.records;
        this.total = response.data.page.total
        this.loading = false;
      });
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.teamId)
      this.selectedRows = selection;
    },
    //确定选中
    confirmSelect(){
        if(this.selectedRows == null || this.selectedRows.length == 0||this.selectedRows.length >1){
            this.$notify({
                title:'提示',
                type:'warning',
                message: '请选择一条数据!'
            });
            return;
        }
        this.$emit('onSelected',this.selectedRows);
        this.visible = false;
    }
  }
};
</script>
<style>
.button-container{
  text-align: right;
}
</style>
