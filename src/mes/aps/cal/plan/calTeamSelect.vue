<template>
  <el-dialog title="设备选择"
    v-if="showFlag"
    :visible.sync="showFlag"
    :modal= false
    width="80%"
    center
  >
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="设备编号" prop="teamCode">
        <el-input
          v-model="queryParams.teamCode"
          placeholder="请输入设备编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="设备名称" prop="teamName">
        <el-input
          v-model="queryParams.teamName"
          placeholder="请输入设备名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="工作中心" prop="calendarType">
        <el-input
          v-model="queryParams.calendarType"
          placeholder="请输入工作中心"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <!-- <el-form-item label="部门" prop="remark">
        <el-input
          v-model="queryParams.remark"
          placeholder="请输入部门"
          clearable
          @keyup.enter.native="handleQuery"
        /> -->
      <!-- </el-form-item> -->
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
      <el-form-item>
              <el-button type="primary" @click="confirmSelect">确 定</el-button>
              <el-button @click="showFlag=false">取 消</el-button>
      </el-form-item>
    </el-form>

    <el-table v-loading="loading" :data="teamList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="设备编号" align="center" prop="teamCode" >
      </el-table-column>
      <el-table-column label="设备名称" align="center" prop="teamName" />
      <el-table-column label="工作中心" align="center" prop="calendarType" />
      <el-table-column label="部门名称" align="center" prop="attr1" />
      <el-table-column label="部门编码" align="center" prop="remark" />
    </el-table>
    
    <!-- <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    /> -->
    <!-- <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="confirmSelect">确 定</el-button>
        <el-button @click="showFlag=false">取 消</el-button>
    </div> -->
  </el-dialog>
</template>

<script>
import { listTeam} from "@/api/mes/cal/team";
export default {
  name: "TeamSelect",
  data() {
    return {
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
      // 总条数
      total: 0,
      // 设备表格数据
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
        calendarType:null,

      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询设备列表 */
    getList() {
      this.loading = true;
      // listTeam(this.queryParams)
      this.appHttp({
          url: this.appHttp.adornAppUrl('/mes/cal/team/list'),
          method: 'get',
          params: this.queryParams
      }).then(response => {
        this.teamList = response.data.list;
        // this.total = response.total;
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
        if(this.selectedRows == null || this.selectedRows.length < 1){
          this.messageBox = this.$message.error('请选择一条数据!')
            return;
        }
        this.$emit('onSelected',this.selectedRows);
        this.selectedRows=[];
        this.showFlag = false;
    }
  }
};
</script>
