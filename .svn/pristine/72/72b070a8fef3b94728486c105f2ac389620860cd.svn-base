<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <!-- <el-form-item label="设备类型" prop="calendarType">
        <el-select v-model="queryParams.calendarType" placeholder="请选择设备类型">
          <el-option
            v-for="dict in mes_calendar_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item> -->
      <el-form-item label="计划编号" prop="planCode">
        <el-input
          v-model="queryParams.planCode"
          placeholder="请输入计划编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="计划名称" prop="planName">
        <el-input
          v-model="queryParams.planName"
          placeholder="请输入计划名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <!-- <el-form-item label="开始日期" prop="startDate">
        <el-date-picker clearable
          v-model="queryParams.startDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择开始日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item label="结束日期" prop="endDate">
        <el-date-picker clearable
          v-model="queryParams.endDate"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择结束日期">
        </el-date-picker>
      </el-form-item> -->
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

    <el-table v-loading="loading" :data="calplanList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />      
      <el-table-column label="计划编号" align="center" prop="planCode" >
          <template slot-scope="scope">
                <el-button              
                  type="text"
                  @click="handleView(scope.row)"
                >{{scope.row.planCode}}</el-button>
          </template>
      </el-table-column>
      <el-table-column label="计划名称" width="200px" align="center" prop="planName" :show-overflow-tooltip="true"/></el-table-column>
      <el-table-column label="开始日期" width="200px" align="center" prop="startDate" :show-overflow-tooltip="true"/></el-table-column>
      <el-table-column label="结束日期" width="200px" align="center" prop="endDate" :show-overflow-tooltip="true"/></el-table-column>
      <!-- <el-table-column label="设备类型" align="center" prop="calendarType">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.calendarType==='ZS'">注塑</el-tag>
          <el-tag v-if="scope.row.calendarType==='CNC'">机加工</el-tag>
          <el-tag v-if="scope.row.calendarType==='ZZ'">组装</el-tag>
          <el-tag v-if="scope.row.calendarType==='CK'">仓库</el-tag>
        </template>
      </el-table-column> -->
      <!-- <el-table-column label="轮班方式" align="center" prop="shiftType" >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.shiftType==='SINGLE'">白班</el-tag>
          <el-tag v-if="scope.row.shiftType==='SHIFT_TWO'">两班倒</el-tag>
          <el-tag v-if="scope.row.shiftType==='SHIFT_THREE'">三班倒</el-tag>
          <dict-tag :options="dict.type.mes_shift_type" :value="scope.row.shiftType"/>
        </template>
      </el-table-column>
      <el-table-column label="倒班方式" align="center" prop="shiftMethod" >
        <template slot-scope="scope">
          <el-tag v-if="scope.row.shiftMethod==='DAY'">按天</el-tag>
          <el-tag v-if="scope.row.shiftMethod==='WEEK'">按周</el-tag>
          <el-tag v-if="scope.row.shiftMethod==='MONTH'">按月</el-tag>
          <el-tag v-if="scope.row.shiftMethod==='QUARTER'">按季度</el-tag>
          <dict-tag :options="dict.type.mes_shift_method" :value="scope.row.shiftMethod"/>
        </template>
      </el-table-column> -->
      <el-table-column label="单据状态" align="center" prop="status">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status==='PREPARE'">草稿</el-tag>
          <el-tag v-if="scope.row.status==='CONFIRMED'">已确认</el-tag>
          <el-tag v-if="scope.row.status==='APPROVING'">审批中</el-tag>
          <el-tag v-if="scope.row.status==='APPROVED'">已审批</el-tag>
          <el-tag v-if="scope.row.status==='FINISHED'">已完成</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width" >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            v-if="scope.row.status =='PREPARE'"
            @click="handleUpdate(scope.row)"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            v-if="scope.row.status =='PREPARE'"
            @click="handleDelete(scope.row)"
          >删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  

    <!-- 添加或修改排班计划对话框 -->
    <el-dialog :title="title" v-loading="formLoading" :visible.sync="open" width="960px" top="0px" append-to-body>
      <ApsShiftTempSelect ref="apsShiftTempSelect" @onSelected="onapsShiftTempSelected"></ApsShiftTempSelect>    
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="计划编号" prop="planCode">
              <el-input v-model="form.planCode" placeholder="请输入计划编号" />
            </el-form-item>
          </el-col> 
          <el-col :span="12">
            <el-form-item label="计划名称" prop="planName">
              <el-input v-model="form.planName" placeholder="请输入计划名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="开始日期" prop="startDate">
              <el-date-picker clearable
                v-model="form.startDate"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="请选择开始日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="结束日期" prop="endDate">
              <el-date-picker clearable
                v-model="form.endDate"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="请选择结束日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="8">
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
          </el-col> -->
        </el-row>
        <el-row>
          <!-- <el-col :span="12">
            <el-form-item label="轮班方式">
              <el-radio-group v-model="form.shiftType">
                <el-radio
                  v-for="dict in mes_shift_type"
                  :key="dict.value"
                  :label="dict.value"
                >{{dict.label}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col v-if="form.shiftType !='SINGLE'" :span="6">
            <el-form-item label="倒班方式" prop="shiftMethod">
              <el-select style="width:100px" v-model="form.shiftMethod" placeholder="请选择倒班方式">
                <el-option
                  v-for="dict in mes_shift_method"
                  :key="dict.value"
                  :label="dict.label"
                  :value="dict.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col v-if="form.shiftMethod =='DAY' && form.shiftType !='SINGLE'" :span="6">
            <el-form-item label-width="20" prop="shiftCount">
              <el-input-number :min="1"  controls-position="right" v-model="form.shiftCount" >
              </el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row> -->
        <el-col :span="12">
            <el-form-item label="出勤模式" prop="shiftTemplateNo">
              <el-input v-model="form.shiftTemplateNo" @click.native="inputClick" placeholder="请输入计划编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出勤名称" prop="shiftTemplateName">
              <el-input v-model="form.shiftTemplateName" placeholder="请输入出勤模板名称" />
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
      <el-tabs type="border-card" v-if="form.planId != null">
        <!-- <el-tab-pane label="班次">
          <Shift ref="shiftTab" :planId="form.planId" :optType="optType"></Shift>
        </el-tab-pane> -->
        <el-tab-pane label="设备">
          <Team  ref="teamTab" :planId="form.planId" :calendarType="CNC" :optType="optType"></Team>
        </el-tab-pane>
        <el-tab-pane label="班次">
          <Shiftquery  ref="shiftqueryTab" :planId="form.planId"  :shiftTemplateId="form.attr1"></Shiftquery>
        </el-tab-pane>
      </el-tabs>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="cancel" v-if="optType =='view' || form.status !='PREPARE'">返回</el-button>
        <el-button type="primary" @click="submitForm" v-if="form.status =='PREPARE' && optType !='view' ">确 定</el-button>
        <el-button type="success" @click="handleFinish" v-if="form.status =='PREPARE' && optType !='view'  && form.planId !=null">完成</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listCalplan, getCalplan, delCalplan, addCalplan, updateCalplan } from "@/api/mes/cal/calplan";
import Shift from "./shift";
import Team  from "./team";
import Shiftquery  from "./shiftquery";
import ApsShiftTempSelect from "./apsShiftTempSelect.vue"
// import {genCode} from "@/api/system/autocode/rule"
export default {
  name: "Calplan",
  // dicts: ['mes_shift_method','mes_shift_type','mes_calendar_type','mes_order_status'],
  components: {
    Shift,
    Team,
    Shiftquery,
    ApsShiftTempSelect
  },
  data() {
    return {
      //自动生成编码
      autoGenFlag:false,
      optType: undefined,
      // 遮罩层
      loading: true,
      formLoading: false,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 排班计划表格数据
      calplanList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      mes_shift_method: [{value: 'DAY',label: '按天'}, {value: 'WEEK',label: '按周'}, {value: 'MONTH',label: '按月'},{value: 'QUARTER',label: '按季度'}],
      mes_shift_type: [{value: 'SINGLE',label: '白班'}, {value: 'SHIFT_TWO',label: '两班倒'}, {value: 'SHIFT_THREE',label: '三班倒'}],
      mes_calendar_type: [{value: 'ZS',label: '注塑'}, {value: 'CNC',label: '机加工'}, {value: 'ZZ',label: '组装'}, {value: 'CK',label: '仓库'}],
      mes_order_status: [{value: 'PREPARE',label: '草稿'},{value: 'CONFIRMED',label: '已确认'}, {value: 'APPROVING',label: '审批中'}, {value: 'APPROVED',label: '已审批'}, {value: 'FINISHED',label: '已完成'}],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        planCode: null,
        planName: null,
        calendarType:null,
        startDate: null,
        endDate: null,
        shiftType: 'SINGLE',
        shiftMethod: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        planCode: [
          { required: true, message: "计划编号不能为空", trigger: "blur" }
        ],
        planName: [
          { required: true, message: "计划名称不能为空", trigger: "blur" }
        ],
        // calendarType:[
        //   { required: true, message: "请选择设备类型", trigger: "blur" }
        // ],
        startDate: [
          { required: true, message: "开始日期不能为空", trigger: "blur" }
        ],
        endDate: [
          { required: true, message: "结束日期不能为空", trigger: "blur" }
        ],
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询排班计划列表 */
    getList() {
      this.loading = true;
      // listCalplan(this.queryParams)
      this.appHttp({
          url: this.appHttp.adornAppUrl('/mes/cal/calplan/list'),
          method: 'get',
          params: this.queryParams
      }).then(response => {
        this.calplanList = response.data.list;
        // this.total = response.total;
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
        planId: null,
        planCode: null,
        planName: null,
        calendarType:null,
        startDate: null,
        endDate: null,
        shiftType: 'SINGLE',
        shiftMethod: 'DAY',
        shiftCount: 1,
        status: "PREPARE",
        remark: null,
        attr1: null,
        attr2: null,
        attr3: null,
        attr4: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        shiftTemplateName: null,
        shiftTemplateNo:null,
        shiftTemplateId:null,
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
      this.queryParams={
        pageNum: 1,
        pageSize: 10,
        planCode: null,
        planName: null,
        calendarType:null,
        startDate: null,
        endDate: null,
        shiftType: 'SINGLE',
        shiftMethod: null,
      },
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.planId)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加排班计划";
      this.optType = "add";
      this.form.planCode=this.formatData(Date.now()) 
    },
    // 查询明细按钮操作
    handleView(row){
      this.reset();
      const planId = row.planId || this.ids
      // getCalplan(planId).
      this.appHttp({
          url: this.appHttp.adornAppUrl('/mes/cal/calplan/'+ planId),
          method: 'get',
      }).then(response => {
        this.form = response.data.instance;
        this.form.shiftTemplateNo=response.data.ApsShiftTemplate.shiftTemplateNo;
        this.form.shiftTemplateName=response.data.ApsShiftTemplate.shiftTemplateName;
        this.open = true;
        this.title = "查看排班计划";
        this.optType = "view";
      });
    },
        formatData(value) {
      if (value != null && value != "") {
        var dt = new Date(value);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        var hh = dt.getHours();
        var mm = dt.getMinutes();
        var ss = dt.getSeconds();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return "PLAN"+y + "" + m + "" + d + "" + hh + "" + mm + "" + ss;
      }
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const planId = row.planId || this.ids
      // getCalplan(planId)
      this.appHttp({
          url: this.appHttp.adornAppUrl('/mes/cal/calplan/'+ planId),
          method: 'get',
      }).then(response => {
        this.form = response.data.instance;
        this.form.shiftTemplateNo=response.data.ApsShiftTemplate.shiftTemplateNo;
        this.form.shiftTemplateName=response.data.ApsShiftTemplate.shiftTemplateName;
        this.open = true;
        this.title = "修改排班计划";
        this.optType = "edit";
      });
    },
    /** 提交按钮 */
    submitForm() {      
      this.formLoading = true;
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.planId != null) {
            // updateCalplan(this.form).
            this.appHttp({
              url: this.appHttp.adornAppUrl('/mes/cal/calplan'),
              method: 'put',
              data:  this.appHttp.adornParams(this.form)
           }).then(response => {
              // this.$modal.msgSuccess("修改成功");
              this.messageBox && this.messageBox.close();
                 this.messageBox = this.$message({
                    message: response.data.msg,
                    type: 'success',
                    duration: 1500
                  });
              this.open = false;
              this.getList();
              this.formLoading = false;
            },err =>{
              this.formLoading = false;
            });
          } else {
            // addCalplan(this.form).
            this.appHttp({
              url: this.appHttp.adornAppUrl('/mes/cal/calplan'),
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
      const planIds = row.planId || this.ids;
      this.$confirm(`是否确认删除排班计划编号为:${planIds}的数据项?`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/mes/cal/calplan/' + planIds),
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


      // this.$modal.confirm('是否确认删除排班计划编号为"' + planIds + '"的数据项？').then(function() {
      //   return delCalplan(planIds);
      // }).then(() => {
      //   this.getList();
      //   this.$modal.msgSuccess("删除成功");
      // }).catch(() => {});
    },
    handleFinish(){
      // let that = this;
      // this.$confirm(`'是否完成计划编制？【完成后将不能更改】?`, {
      //   confirmButtonText: '确定',
      //   cancelButtonText: '取消',
      //   type: 'warning'
      // }).then(function(){
      //   this.form.status = 'CONFIRMED';
      //   this.$refs["form"].validate(valid => {
      //   if (valid) {
      //     if (this.form.planId != null) {
      //     this.appHttp({
      //         url: this.appHttp.adornAppUrl('/mes/cal/calplan'),
      //         method: 'put',
      //         data:  this.appHttp.adornParams(this.form)
      //   }).then(response => {
      //       this.messageBox && this.messageBox.close();
      //            this.messageBox = this.$message({
      //               message: response.data.msg,
      //               type: 'success',
      //               duration: 1500
      //             });
      //             this.open = false;
      //             this.getList();
      //             this.formLoading = false;
      //       },err =>{
      //         this.form.status = 'PREPARE';
      //         this.formLoading = false;
      //       }).catch()
      //     }
      //   }
      // });
      // }).catch();

      
      this.form.status = 'CONFIRMED';
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.planId != null) {
            // updateCalplan(this.form).
            this.appHttp({
              url: this.appHttp.adornAppUrl('/mes/cal/calplan'),
              method: 'put',
              data:  this.appHttp.adornParams(this.form)
           }).then(response => {
              // this.$modal.msgSuccess("修改成功");
              this.messageBox && this.messageBox.close();
                 this.messageBox = this.$message({
                    message: response.data.instance,
                    type: 'success',
                    duration: 1500
                  });
              this.open = false;
              this.getList();
              this.formLoading = false;
            },err =>{
              this.formLoading = false;
            });
          }
        }
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('cal/calplan/export', {
        ...this.queryParams
      }, `calplan_${new Date().getTime()}.xlsx`)
    },
    //自动生成编码
    handleAutoGenChange(autoGenFlag){
      if(autoGenFlag){
        genCode('CAL_PLAN_CODE').then(response =>{
          this.form.planCode = response;
        });
      }else{
        this.form.planCode = null;
      }
    },
    inputClick(){
      this.$refs.apsShiftTempSelect.showFlag = true;
    },
    onapsShiftTempSelected(rows){
            rows.forEach(team => {
                // this.form.teamId = team.id;
                this.$set(this.form, 'attr1', team.id);
                this.$set(this.form, 'shiftTemplateNo', team.shiftTemplateNo);
                this.$set(this.form, 'shiftTemplateName', team.shiftTemplateName);
                // this.form.shiftTemplateNo = team.shiftTemplateNo;
                // this.form.shiftTemplateName = team.shiftTemplateName;
                // this.form.planId = this.planId;
                // this.form.calendarType = this.calendarType;
                // addPlanteam(this.form)
            //   this.appHttp({
            //   url: this.appHttp.adornAppUrl('/mes/cal/planteam'),
            //   method: 'post',
            //   data:  this.appHttp.adornParams(this.form)
            //  }).then(response => {
            //         this.getTeamList();                    
            //     });
            });
        },
  }
};
</script>
