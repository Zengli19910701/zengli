<template>
  <el-form :model="dataForm" ref="dataForm" @keyup.enter.native="dataFormSubmit()" label-width="160px">
    <el-row style="margin-top:20px ;">
      <el-col :span="8">
        <el-form-item label="请选择反馈类别" prop="atype">
          <el-input v-model="dataForm.atype" style="width: 210px;" :readonly="true">
          </el-input>
        </el-form-item>
      </el-col>

      <el-col :span=" 8">
        <el-form-item label="请选择配合/建议分类" prop="adetail">
          <el-input v-model="dataForm.adetail" style="width: 210px;" :readonly="true">
          </el-input>
        </el-form-item>
      </el-col>

      <el-col :span="8">
        <el-form-item label="接收部门" prop="department">
          <el-input v-model="dataForm.department" style="width: 210px;" :readonly="true">
          </el-input>
        </el-form-item>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="8">
        <el-form-item label="选择异常设备和班组" prop="maCodice">
          <el-input v-model="dataForm.maCodice" style="width: 210px;" :readonly="true">
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否停机" prop="stop">
          <el-radio-group v-model="dataForm.stop">
            <el-radio-button :label="1" :key="0">是</el-radio-button>
            <el-radio-button :label="0" :key="1">否</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="紧急程度" prop="emDegree">
          <el-radio-group v-model="dataForm.emDegree">
            <el-radio-button :label="'高'" :key="0">高</el-radio-button>
            <el-radio-button :label="'中'" :key="1">中</el-radio-button>
            <el-radio-button :label="'低'" :key="2">低</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-col>
    </el-row>
    <div>
      <h3 align="center" style="margin-bottom: 10px;">请选择受影响的生产任务</h3>
      <vxe-table slot="body" border align="center" size="small" show-overflow highlight-current-row
        highlight-current-column :data="dataList" :loading="dataListLoading" @checkbox-change="handleCheckboxChange"
        :checkbox-config="{trigger:'row'}">
        <vxe-table-column field=" checkbox" type="checkbox" width="50" align="center">
        </vxe-table-column>
        <vxe-table-column title="序号" type="seq" width="50px">
        </vxe-table-column>
        <vxe-table-column title="批次号" field="OL_CODICE" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="工号名称" field="PROJECTNAME" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="零件图号" field="ARCODICE" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="零件名称" field="ARDESART" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="工序号" field="LA_CODSEQ" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="工序名称" field="OPNAME" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="派工单号" field="LA_ID" :show-overflow-tooltip="true">
        </vxe-table-column>
      </vxe-table>
      <vxe-pager slot="footer" perfect size="small" :current-page="current" :page-size="size" :total="total" :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]" @page-change="currentChangeHandle"></vxe-pager>
    </div>
    <br>
    </el-row>
    <el-form-item label="异常描述" prop="anote" label-width="70px" style="margin-left: 20px;">
      <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.anote" :readonly="true">
      </el-input>
    </el-form-item>

    <!--接受者确认内容-->
    <h2 align="center">接收者确认内容</h2>
    <el-row>
      <el-col :span="8">
        <el-form-item label="后续处理部门" prop="followDept" style="margin-top: 50px;">
          <el-input v-model="followDept" :readonly="true" style="width: 210px;">
          </el-input>
        </el-form-item>
      </el-col>
    </el-row>


    <!--处理人员处理-->
    <h2 align="center">处理人员处理</h2>
    <el-form-item label=" 问题分类确认" style="margin-top: 50px;">
      <el-input v-model="dataForm.teconfirm" :readonly="true" style="width: 210px;">
      </el-input>
    </el-form-item>
    <el-form-item label="问题描述确认（技术)" prop="dealsupplement" label-position="left">
      <el-input clearable v-model="dataForm.dealsupplement" type="textarea" :autosize="{ minRows: 3, maxRows: 4}"
        :readonly="true">
      </el-input>
    </el-form-item>
    <el-form-item label="处理方式:" style="margin-top: 50px;">
      <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.dealNote" :readonly="true">
      </el-input>
    </el-form-item>
    <br />
    <template>
      <div v-for="(input, index) in inputs" :key="index">
        <el-form-item>
          <label style="margin-left: -100px;">{{'补充处理意见'+ (index+1)}}</label>
          <el-input type="textarea" :autosize="{ minRows: 1, maxRows: 4}" clearable v-model="input.bcyj"
            style="margin-left: 5px;" :readonly="true">
          </el-input>
          <!--el-button @click="removeIput(index)" style="margin-left: 20px;">删除处理意见</el-button-->
        </el-form-item>
      </div>
    </template>
    <el-row>
      <el-col span="4">
        <el-form-item label=" 是否需闭环处理" style="margin-left: 5px;">
          <el-checkbox workflow-select v-model="isclosedloop">
          </el-checkbox>
        </el-form-item>
      </el-col>
      <el-col span="12">
        <el-form-item label="归零处理部门" prop="loopDept">
          <el-input v-model="loopDept" :readonly="true" style="width: 210px;">
          </el-input>
        </el-form-item>
      </el-col>
    </el-row>

    <!--归零处理人员-->
    <h2 align="center" style="margin-top: 30px;">归零处理人员</h2>
    <el-row>
      <el-form-item label=" 闭环处理意见:" style="margin-top: 30px;">
        <el-input clearable type="textarea" v-model="dataForm.closedloopnote" :readonly="true">
        </el-input>
      </el-form-item>
    </el-row>
    <el-row>
      <el-col span="4">
        <el-form-item label=" 是否需持续改进">
          <el-checkbox workflow-select v-model="iscontinuous">
          </el-checkbox>
        </el-form-item>
      </el-col>
      <el-col span="8">
        <el-form-item label="持续改进部门" prop="continuousDept">
          <el-input v-model="continuousDept" :readonly="true" style="width: 210px;">
          </el-input>
        </el-form-item>
      </el-col>
    </el-row>

    <!--持续改进人员处理-->
    <h2 align="center" style="margin-top: 30px;">持续改进人员处理</h2>
    <el-row>
      <el-col>
        <el-form-item label="持续改进情况备注:" style="margin-top: 30px;">
          <el-input type="textarea" v-model="dataForm.continuousnote" :readonly="true"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col>
        <el-form-item label=" 持续改进意见:">
          <el-input type="textarea" v-model="dataForm.continuoussuggest" :readonly="true"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>


<script>
  import { Table, TableColumn } from "element-ui";
  export default {
    data() {
      return {
        department: [],
        dataList: [],
        followDept: [],
        loopDept: [],
        continuousDept: [],
        iscontinuousover: false,
        isclosedloop: false,
        isloop: false,
        iscontinuous: false,
        inititator: true,
        recipient: true,
        processors: true,
        looper: true,
        continuouser: true,
        devnum: "",
        maCodiceData: [],
        departmentData: [],
        inputs: [],
        diableVar: true,
        cnVar: true,
        csVar: true,
        current: 1,
        size: 10,
        total: 0,
        dataListLoading: false,
        classOption: [],
        dataFormList: [],
        deptOption: [],
        followDeptList: [],
        loopDeptList: [],
        continuousDeptList: [],
        classOption2: [
          {
            value: "图纸问题",
            label: "图纸问题",
          },
          {
            value: "工艺路线问题",
            label: "工艺路线问题",
          },
          {
            value: "工艺卡片问题",
            label: "工艺卡片问题",
          },
          {
            value: "记录表问题",
            label: "记录表问题",
          },
          {
            value: "首制需要技术交底",
            label: "首制需要技术交底",
          },
          {
            value: "编程需求反馈",
            label: "编程需求反馈",
          },
          {
            value: "检测问题",
            label: "检测问题",
          },
          {
            value: "技术原因导致的质量问题",
            label: "技术原因导致的质量问题",
          },
          {
            value: "非技术原因导致的质量问题",
            label: "非技术原因导致的质量问题",
          },
          {
            value: "其他",
            label: "其他",
          },
        ],
        classOption1: [
          {
            value: "图纸优化建议",
            label: "图纸优化建议",
          },
          {
            value: "工艺路线优化建议",
            label: "工艺路线优化建议",
          },
          {
            value: "工序优化建议",
            label: "工序优化建议",
          },
          {
            value: "工时优化",
            label: "工时优化",
          },
          {
            value: "其他",
            label: "其他",
          },
        ],
        sectionList: "",
        selectedRows: [],
        //表单重复提交
        isSubmitDisable: false,
        isInserting: true,
        //message实例容器  用于关闭上一个message
        messageBox: null,
        search: "",
        formId: "",
        maCodiceList: "",
        nodename: "",
        dataForm: {
          id: "",
          emDegree: "",
          adetail: "",
          createuser: "",
          create_time: "",
          anote: "",
          atype: "技术配合需求",
          acceptUser: "",
          accepttime: "",
          closetime: "",
          stop: "",
          maCodice: "",
          PROJECTNAME: "",
          ARCODICE: "",
          flowcode: "",
          department: "",
          departmentid: "",
          userId: "",
          username: "",
          dealsupplement: "",
          dealNote: "",
          isclosedloop: "",
          isloop: "",
          closedloopnote: "",
          iscontinuous: "",
          iscontinuousover: true,
          temp: true,
          continuousnote: "",
          continuoussuggest: "",
          followDept: "",
          loopDept: "",
          continuousDept: "",
          followdeptid: "",
          loopdeptid: "",
          continuousdeptid: "",
        },
      };
    },
    created() {
      this.formId = this.$router.currentRoute.query.versionId
      this.init();
    },

    methods: {
      //表格的多选
      handleCheckboxChange(selectionRows) {
        this.selectedRows = selectionRows.records;
      },

      getDataList(e) {
        this.maCodiceList = [];
        this.dataListLoading = true;
        if (typeof e != "undefined") {
          this.devnum = e.DEVNUM;
        }
        if (e != undefined) {
          // 获取表格中的数据
          this.appHttp({
            url: this.appHttp.adornAppUrl("/craftcall/getManuList"),
            method: "get",
            params: this.appHttp.adornParams({
              current: this.current,
              size: this.size,
              devnum: this.devnum,
              search: this.search,
            }),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              //this.dataForm = data.instance
              if (data.page !== undefined) {
                this.dataList = data.page.records;
                this.total = data.page.total;
              } else {
                this.dataList = [];
                this.total = 0;
              }
            } else {
              this.dataList = [];
            }
            this.dataListLoading = false;
          });
        }
      },

      // 每页数
      sizeChangeHandle(val) {
        this.size = val;
        this.current = 1;
        this.getDataList();
      },
      //分页改变
      currentChangeHandle({ type, currentPage, pageSize }) {
        if (type === "current") {
          this.current = currentPage;
          this.getDataList();
        } else {
          this.sizeChangeHandle(pageSize);
        }
      },
      init() {
        //初始化
        this.appHttp({
          url: this.appHttp.adornAppUrl("/craftcall/getInfo"),
          methods: "get",
          params: this.appHttp.adornParams({
            id: this.formId,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.dataForm = data.instance;
            this.nodename = data.instance.nodeName;
            this.getProductionRask(this.dataForm.laId);
            // this.dataForm.maCodice = this.dataForm.maCodice;
            this.dataForm.stop = data.instance.stop === "否" ? "0" : '1';
            this.department = this.dataForm.department;
            if (this.dataForm.followDept === undefined && this.nodename === '接收者') {
              this.followDept = this.dataForm.department
              this.dataForm.followdeptid = this.dataForm.departmentid
              this.dataForm.followDept = this.dataForm.department
            } else {
              this.followDept = this.dataForm.followDept
            }
            if (
              this.dataForm.loopDept === undefined &&
              this.nodename === "处理人员处理"
            ) {
              this.loopDept = this.dataForm.followDept;
              this.dataForm.loopdeptid = this.dataForm.followdeptid;
              this.dataForm.loopDept = this.dataForm.followDept
            } else {
              this.loopDept = this.dataForm.loopDept;
            }
            if (
              this.dataForm.continuousDept === undefined &&
              this.nodename === "归零人员处理"
            ) {
              this.continuousDept = this.dataForm.loopDept;
              this.dataForm.continuousdeptid = this.dataForm.loopdeptid;
              this.dataForm.continuousDept = this.dataForm.loopDept;
            } else {
              this.continuousDept = this.dataForm.continuousDept;
            }
          }
        });
        this.getAdditionalSuggestions()
      },

      getAdditionalSuggestions() {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/craftcall/dealGetData"),
          methods: "get",
          params: this.appHttp.adornParams({
            id: this.formId,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.inputs = data.inputs;
            if (data.instance.isclosedloop === "1") {
              this.isclosedloop = true;
              this.diableVar = false;
              this.dataForm.closedloopnote = data.instance.closedloopnote;
            } else {
              this.isclosedloop = false;
            }
            if (data.instance.isloop === "1") {
              this.isloop = true;
            } else {
              this.isloop = false;
            }
            if (data.instance.iscontinuous === "1") {
              this.iscontinuous = true;
              this.cnVar = false;
              this.csVar = false;
              this.dataForm.continuousnote = data.instance.continuousnote;
              this.dataForm.continuoussuggest = data.instance.continuoussuggest;
            } else {
              this.iscontinuous = false;
            }
            if (data.instance.iscontinuousover === "1") {
              this.iscontinuousover = true;
            } else {
              this.iscontinuousover = false;
            }
          }
        });
      },

      getProductionRask(laId) {
        this.dataListLoading = true;
        this.appHttp({
          url: this.appHttp.adornAppUrl("/craftcall/getProductionRask"),
          method: "get",
          params: this.appHttp.adornParams({
            current: this.current,
            size: this.size,
            laId: laId,
            search: this.search,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            //this.dataForm = data.instance
            if (data.page !== undefined) {
              this.dataList = data.page.records;
              this.total = data.page.total;
            } else {
              this.dataList = [];
              this.total = 0;
            }
          } else {
            this.dataList = [];
          }
          this.dataListLoading = false;
        });
      },
    },
  };
</script>