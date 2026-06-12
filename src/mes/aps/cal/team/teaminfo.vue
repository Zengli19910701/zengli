<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <!-- <el-form-item label="设备类型" prop="calendarType">
        <el-select v-model="queryParams.calendarType" placeholder="请选择设备类型">
          <el-option
            v-for="dict in dict.type.mes_calendar_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item> -->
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
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
        >删除</el-button>
      </el-col>
      <!-- <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar> -->
    </el-row>
    <el-table
        ref="singleTable"
        @selection-change="handleSelectionChange"
        size="medium"
        border
        row-key="id"
        highlight-current-row
        :data="teamList"
        style="width: 100%;margin-top: 20px">
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column label="设备编号" align="center" prop="teamCode" >
            <template slot-scope="scope">
                  <el-button              
                    type="text"
                    @click="handleView(scope.row)"
                  >{{scope.row.teamCode}}</el-button>
            </template>
      </el-table-column> 
      <el-table-column label="设备名称" align="center" prop="teamName" />
      <el-table-column label="设备类型" align="center" prop="calendarType">
        <template slot-scope="scope">
          <!-- <dict-tag :options="dict.type.mes_calendar_type" :value="scope.row.calendarType"/> -->
          <el-tag v-if="scope.row.calendarType==='ZS'">注塑</el-tag>
          <el-tag v-if="scope.row.calendarType==='CNC'">机加工</el-tag>
          <el-tag v-if="scope.row.calendarType==='ZZ'">组装</el-tag>
          <el-tag v-if="scope.row.calendarType==='CK'">仓库</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" prop="remark" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
          >删除</el-button>
        </template>
      </el-table-column>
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
></vxe-pager>
    <!-- <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    /> -->

    <!-- 添加或修改设备对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="960px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="设备编号" prop="teamCode">
              <el-input v-model="form.teamCode" placeholder="请输入设备编号" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="设备名称" prop="teamName">
              <el-input v-model="form.teamName" placeholder="请输入设备名称" />
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="设备类型" prop="calendarType">
              <el-select v-model="form.calendarType" placeholder="请选择设备类型">
                <el-option
                  v-for="dict in mes_calendar_type"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
            </el-form-item>
          </el-col>          
        </el-row>
      </el-form>
    <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="cancel" v-if="optType =='view'">返回</el-button>
        <el-button type="primary" @click="submitForm" v-else>确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "Team",
  components: {
  },

  data() {
    return {
      //自动生成编码
      autoGenFlag:false,
      optType: undefined,
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      current: 1,
      size: 10,
      // 总条数
      total: 0,
      // 设备表格数据
      teamList: [],
      mes_calendar_type: [{value: 'ZS',label: '注塑'}, {value: 'CNC',label: '机加工'}, {value: 'ZZ',label: '组装'}, {value: 'CK',label: '仓库'}],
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
        calendarType:null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        teamCode: [
          { required: true, message: "设备编号不能为空", trigger: "blur" }
        ],
        teamName: [
          { required: true, message: "设备名称不能为空", trigger: "blur" }
        ],
        calendarType:[
          { required: true, message: "清选择设备类型", trigger: "blur" }
        ]
      }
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
        this.total = response.data.list.length;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        teamId: null,
        teamCode: null,
        teamName: null,
        calendarType:null,
        remark: null,
        attr1: null,
        attr2: null,
        attr3: null,
        attr4: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null
      };
      // this.resetForm("form");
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
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加设备";
      this.optType = "add";
    },
        // 查询明细按钮操作
    handleView(row){
      this.reset();
      const teamId = row.teamId || this.ids
      this.appHttp({
          url: this.appHttp.adornAppUrl('/mes/cal/team/'+ teamId),
          method: 'get',
      }).then(response => {
        this.form = response.data.instance;
        this.open = true;
        this.title = "查看设备";
        this.optType = "view";
      });
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const teamId = row.teamId || this.ids
      // getTeam(teamId).
      this.appHttp({
          url: this.appHttp.adornAppUrl('/mes/cal/team/'+ teamId),
          method: 'get',
      }).then(response => {
        this.form = response.data.instance;
        this.open = true;
        this.title = "修改设备";
        this.optType = "edit";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.teamId != null) {
            // updateTeam(this.form)
            this.appHttp({
              url: this.appHttp.adornAppUrl('/mes/cal/team'),
              method: 'put',
              data:  this.appHttp.adornParams(this.form)
           }).then(response => {
            this.messageBox && this.messageBox.close();
                 this.messageBox = this.$message({
                    message: response.data.msg,
                    type: 'success',
                    duration: 1500
                  });
              this.open = false;
              this.getList();
            });
          } else {
            // addTeam(this.form)
              this.appHttp({
              url: this.appHttp.adornAppUrl('/mes/cal/team'),
              method: 'post',
              data:  this.appHttp.adornParams(this.form)
           }).then(response => {
            this.messageBox && this.messageBox.close();
                 this.messageBox = this.$message({
                    message: response.data.msg,
                    type: 'success',
                    duration: 1500
                  });
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const teamIds = row.teamId || this.ids;
      this.$confirm(`是否确认删除设备ID为:${teamIds}的数据项?`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/mes/cal/team/' + teamIds),
          method: 'delete'
        }).then(response => {
            this.messageBox && this.messageBox.close();
                 this.messageBox = this.$message({
                    message: response.data.msg,
                    type: 'success',
                    duration: 1500
                  });
              this.open = false;
              this.getList();
            }).catch()
      }).catch()
    },
        // 每页数
      sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getList()
    },
    // 当前页
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },
  }
};
</script>
