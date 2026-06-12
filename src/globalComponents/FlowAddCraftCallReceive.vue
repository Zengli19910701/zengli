<template>
  <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()"
    label-width="160px">
    <el-row>
      <el-col :span="8">
        <el-form-item label="请选择反馈类别" prop="atype">
          <el-select v-model="dataForm.atype" placeholder="---请选择---" @change="onelevelChange" clearable
            :disabled="this.inititator">
            <el-option :key="'优化建议'" :value="'优化建议'" :label="'优化建议'"></el-option>
            <el-option :key="'技术配合需求'" :value="'技术配合需求'" :label="'技术配合需求'"></el-option>
          </el-select>
        </el-form-item>
      </el-col>

      <el-col :span=" 8">
        <el-form-item label="请选择配合/建议分类" prop="adetail">
          <el-select v-model="dataForm.adetail" placeholder="请选择配合/建议分类" clearable :disabled="this.inititator">
            <!-- 遍历 -->
            <el-option v-for="item in classOption" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </el-col>

      <el-col :span="8">
        <el-form-item label="接收部门" prop="department">
          <el-select v-model="department" placeholder="请选择接收部门" value-key="DEPTID" @change="setdepartmentid(department)"
            :disabled="this.inititator">
            <!-- 遍历 -->
            <el-option v-for="item in departmentData" :key="item.DEPTID" :label="item.DEALDEPARTNAME" :value="item">
            </el-option>
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="8">
        <el-form-item label="选择异常设备和班组" prop="maCodice">
          <el-select v-model="dataForm.maCodice" value-key="ID" placeholder="请选择受影响的设备" heigh="20px" clearable
            @change="getDataList(dataForm.maCodice)" :disabled="this.inititator">
            <!-- 遍历 -->
            <el-option v-for="(item,index) in maCodiceData" :key="item.ID" :label="item.MACODICEDATA" :value="item">
            </el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="是否停机" prop="stop">
          <el-radio-group v-model="dataForm.stop" :disabled="this.inititator" class="custom-radio-group">
            <el-radio-button :label="1" :key="0">是</el-radio-button>
            <el-radio-button :label="0" :key="1">否</el-radio-button>
          </el-radio-group>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="紧急程度" prop="emDegree">
          <el-radio-group v-model="dataForm.emDegree" :disabled="this.inititator">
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
        :checkbox-config="{trigger:'row', checkAll:this.inititator }">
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
    <el-form-item label="异常描述" prop="anote" label-position="left" label-width="90px">
      <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.anote" placeholder="异常描述"
        :disabled="this.inititator">
      </el-input>
    </el-form-item>

    <!--接受者确认内容-->
    <h2 align="center">接收者确认内容</h2>
    <el-row>
      <!-- <el-col :span="8">
        <el-form-item label=" 问题分类确认" style="margin-top: 50px;">
          <el-select v-model="dataForm.teconfirm" placeholder="---请选择---" filterable clearable
            :disabled="this.recipient">
            <el-option v-for="item in readAtype" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </el-col> -->
      <el-col :span="8">
        <el-form-item label="后续处理部门" prop="followDept" style="margin-top: 50px;">
          <el-select v-model="followDept" placeholder="请选择后续处理部门" value-key="ID" @change="setFollowDeptId(followDept)"
            :disabled="this.recipient">
            <!-- 遍历 -->
            <el-option v-for="item in followDeptList" :key="item.ID" :label="item.NAME" :value="item">
            </el-option>
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>

    <!-- <el-form-item label="问题描述确认（技术)" prop="dealsupplement" label-position="left">
      <el-input clearable v-model="dataForm.dealsupplement" type="textarea" :autosize="{ minRows: 3, maxRows: 4}"
        placeholder="问题描述确认（技术)" :disabled="this.recipient">
      </el-input>
    </el-form-item> -->

    <!--处理人员处理-->
    <h2 align="center">处理人员处理</h2>
    <el-form-item label=" 问题分类确认" style="margin-top: 50px;" prop="teconfirm" :rules="validationTeconfirm()">
      <el-select v-model="dataForm.teconfirm" placeholder="---请选择---" filterable clearable :disabled="this.processors">
        <el-option v-for="item in readAtype" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="问题描述确认（技术)" prop="dealsupplement" label-position="left" :rules="validationDealsupplement()">
      <el-input clearable v-model=" dataForm.dealsupplement" type="textarea" :autosize="{ minRows: 3, maxRows: 4}"
        placeholder="问题描述确认（技术)" :disabled="this.processors">
      </el-input>
    </el-form-item>
    <el-form-item label="处理方式:" style="margin-top: 50px;" :rules="validationDealNote()" prop="dealNote">
      <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" clearable v-model="dataForm.dealNote"
        :disabled="this.processors">
      </el-input>
    </el-form-item>
    <br />
    <!--button @click="addInput" style="margin-left: 60px; margin-bottom: 20px;"
      v-if="this.nodename=='处理人员处理'">添加处理意见</button-->
    <template>
      <div v-for="(input, index) in inputs" :key="index">
        <el-form-item>
          <label style="margin-left: -100px;">{{'补充处理意见'+ (index+1)}}</label>
          <el-input type="textarea" :autosize="{ minRows: 1, maxRows: 4}" clearable v-model="input.bcyj"
            style="margin-left: 5px;">
          </el-input>
          <!--el-button @click="removeIput(index)" style="margin-left: 20px;">删除处理意见</el-button-->
        </el-form-item>
      </div>
    </template>
    <el-row>
      <el-col span="4">
        <el-button @click="addInput" style="margin-left: 60px; margin-bottom: 20px;" v-if="this.nodename=='处理人员处理'">
          添加处理意见</el-button>
      </el-col>
      <el-col span="4">
        <el-button type="primary" @click="tempHand" :disabled="isSubmitDisable" style="float: left;"
          v-if="this.nodename=='处理人员处理'">保存处理数据
        </el-button>
      </el-col>
      <el-col span="4">
        <el-form-item label=" 是否需闭环处理" style="margin-left: 5px;">
          <el-checkbox class="custom-checkbox" workflow-select v-model="isclosedloop" @change="handleChange1"
            :disabled="this.processors">
          </el-checkbox>
        </el-form-item>
      </el-col>
      <el-col span="12">
        <el-form-item label="归零处理部门" prop="loopDept">
          <el-select v-model="loopDept" placeholder="请选择归零处理部门" value-key="ID" @change="selectLoopDept(loopDept)"
            clearable :disabled="this.processors">
            <!-- 遍历 -->
            <el-option v-for="item in loopDeptList" :key="item.ID" :label="item.NAME" :value="item">
            </el-option>
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>

    <!--归零处理人员-->
    <h2 align="center" style="margin-top: 30px;">归零处理人员</h2>
    <el-row>
      <el-form-item label=" 闭环处理意见:" style="margin-top: 30px;">
        <el-input clearable type="textarea" v-model="dataForm.closedloopnote" :disabled="this.diableVar || this.looper">
        </el-input>
      </el-form-item>
    </el-row>
    <el-row>
      <!--el-col span="4">
        <el-form-item label="已闭环处理" style="margin-left: -5%;">
          <el-checkbox v-model="isloop" :disabled="this.looper"></el-checkbox>
        </el-form-item>
      </el-col-->
      <el-col span="4">
        <el-form-item label=" 是否需持续改进">
          <el-checkbox class="custom-checkbox" workflow-select v-model="iscontinuous" @change="handleChange2"
            :disabled="this.looper">
          </el-checkbox>
        </el-form-item>
      </el-col>
      <el-col span="8">
        <el-form-item label="持续改进部门" prop="continuousDept" style="margin-left: 10px;">
          <el-select v-model="continuousDept" placeholder="请选择持续改进部门" value-key="ID"
            @change="selectContinuousDept(continuousDept)" clearable :disabled="this.looper">
            <!-- 遍历 -->
            <el-option v-for="item in continuousDeptList" :key="item.ID" :label="item.NAME" :value="item">
            </el-option>
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>

    <!--持续改进人员处理-->
    <h2 align="center" style="margin-top: 30px;">持续改进人员处理</h2>
    <el-row>
      <el-col>
        <el-form-item label="持续改进情况备注:" style="margin-top: 30px;">
          <el-input clearable type="textarea" v-model="dataForm.continuousnote"
            :disabled="this.cnVar || this.continuouser"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col>
        <el-form-item label=" 持续改进意见:">
          <el-input clearable type="textarea" v-model="dataForm.continuoussuggest"
            :disabled="this.csVar || this.continuouser"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <!--el-col span="4">
      <el-form-item label="已完成持续改进">
        <el-checkbox v-model="iscontinuousover" :disabled="this.continuouser"></el-checkbox>
      </el-form-item>
    </el-col-->
  </el-form>
</template>


<script>
  import { Table, TableColumn } from "element-ui";
  //引入总线事件触发Home中的事件进行刷新
  import eventBus from "@/utils/eventBus";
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
            value: "记录表填写错误/遗失等需补发",
            label: "记录表填写错误/遗失等需补发",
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
          teconfirm: "",
        },

        //发起基本信息验证
        dataRule: {
          atype: [
            { required: true, message: '反馈类别不能为空', trigger: 'blur' }
          ],
          adetail: [
            { required: true, message: '配合/建议分类不能为空', trigger: 'blur' }
          ],
          department: [
            { required: true, message: '接收部门不能为空', trigger: 'blur' }
          ],
          maCodice: [
            { required: true, message: '异常设备和班组不能为空', trigger: 'blur' }
          ],
          anote: [
            { required: true, message: '异常描述不能为空', trigger: 'blur' }
          ],
        },
      };
    },

    //流程引用
    inject: ["processShell"],
    mounted() {
      // this.processShell.createButton({
      //     name: '测试按钮',
      //     type: 'warning',
      //     eventName: 'testBtn',
      //     operations: ['update']
      // });
      this.processShell.$on("beforeSave", this.dataFormSubmit);
      // this.processShell.$on("beforeUpdate", this.dataFormSubmit);
      this.processShell.$on("beforeHandOver", this.beforeHandOver);
      this.processShell.$on("beforeUpdate", this.beforeUpdate);
      this.processShell.$on("beforeCancelReceive", this.beforeCancelReceive);
    },

    created() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.init();
      this.selectDevInfo();
    },

    computed: {
      readAtype() {
        if (this.dataForm.atype == "") {
          this.classOption = [];
        } else if (this.dataForm.atype == "优化建议") {
          this.classOption = this.classOption1;
        } else {
          this.classOption = this.classOption2;
        }
        return this.classOption;
      },
    },

    methods: {
      setdepartmentid(item) {
        this.dataForm.departmentid = item.DEPTID;
        this.dataForm.department = item.DEALDEPARTNAME;
      },
      //设置后续处理部门id
      setFollowDeptId(item) {
        this.dataForm.followdeptid = item.ID;
        this.dataForm.followDept = item.NAME;
      },
      //重新选择归零处理部门
      selectLoopDept(item) {
        this.dataForm.loopDept = item.NAME;
        this.dataForm.loopdeptid = item.ID;
      },

      //重新选择持续处理部门
      selectContinuousDept(item) {
        this.dataForm.continuousDept = item.NAME;
        this.dataForm.continuousdeptid = item.ID;
      },

      //表格的多选
      handleCheckboxChange(selectionRows) {
        this.selectedRows = selectionRows.records;
      },

      //增加处理人阶段验证
      validationTeconfirm() {
        if (!this.processors && (this.dataForm.teconfirm === "" || this.dataForm.teconfirm === undefined)) {
          return [
            { required: true, message: '问题分类确认不能为空', trigger: 'blur' }
          ]
        }
      },

      validationDealsupplement() {
        if (!this.processors && (this.dataForm.dealsupplement === "" || this.dataForm.dealsupplement === undefined)) {
          return [
            { required: true, message: '问题描述确认(技术)不能为空', trigger: 'blur' }
          ]
        }
      },

      validationDealNote() {
        if (!this.processors && (this.dataForm.dealNote === "" || this.dataForm.dealNote === undefined)) {
          return [
            { required: true, message: '处理方式不能为空', trigger: 'blur' }
          ]
        }
      },

      //增加处理意见窗口
      addInput() {
        this.inputs.push({ bcyj: "" });
      },

      beforeUpdate(data, next) { },


      //删除处理意见窗口
      /*removeIput(index) {
        this.inputs.splice(index, 1);
      },*/

      handleChange1() {
        if (this.isclosedloop === true) {
          this.diableVar = false;
        } else {
          this.diableVar = true;
        }
        delete this.dataForm.continuousnote;
      },

      handleChange2() {
        if (this.iscontinuous === true) {
          this.cnVar = false;
          this.csVar = false;
        } else {
          this.cnVar = true;
          this.csVar = true;
        }
        // delete this.dataForm.closedloopnote
        delete this.dataForm.continuoussuggest;
      },

      //生成随机的id
      getUuid() {
        let s = [];
        let hexDigits = "0123456789abcdef";
        for (let i = 0; i < 36; i++) {
          s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
        }
        s[14] = "4"; // bits 12-15 of the time_hi_and_version field to 0010
        s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1); // bits 6-7 of the clock_seq_hi_and_reserved to 01
        s[8] = s[13] = s[18] = s[23] = "-";

        let uuid = s.join("");
        return uuid;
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
        this.getDataList(this.dataForm.maCodice);
      },
      //分页改变
      currentChangeHandle({ type, currentPage, pageSize }) {
        if (type === "current") {
          this.current = currentPage;
          this.getDataList(this.dataForm.maCodice);
        } else {
          this.sizeChangeHandle(pageSize);
        }
      },

      // 获取selectDevInfo
      selectDevInfo() {
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        this.appHttp({
          url: this.appHttp.adornAppUrl("/craftcall/selectDevInfo"),
          method: "get",
          params: this.appHttp.adornParams({
            userName: this.userInfo.user.userName,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            for (let i = 0; i < data.info.length; i++) {
              this.maCodiceData.push(data.info[i]);
            }
          }
        });
      },

      onelevelChange() {
        delete this.dataForm.adetail;
        if (this.dataForm.atype == "优化建议") {
          this.classOption = this.classOption1;
        } else {
          this.classOption = this.classOption2;
        }
      },

      init() {
        //初始化
        if (this.$refs["dataForm"] !== undefined) {
          this.$refs["dataForm"].resetFields();
        }
        this.dataForm.emDegree = "低";
        let formId = this.processShell.nodeInfo.flow.businessKey;
        this.dataForm.id = formId;
        if (formId != undefined && formId != null && formId != "") {
          this.formId = formId;
          this.appHttp({
            url: this.appHttp.adornAppUrl("/craftcall/getInfo"),
            methods: "get",
            params: this.appHttp.adornParams({
              id: this.formId,
            }),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              debugger
              this.dataForm = data.instance;
              this.nodename = data.instance.nodeName;
              this.getProductionRask(this.dataForm.laId);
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
              this.nodename = data.instance.nodeName;
              if (this.nodename == "发起人") {
                this.inititator = false;
              } else if (this.nodename == "接收者") {
                this.recipient = false;
              } else if (this.nodename == "处理人员处理") {
                this.processors = false;
              } else if (this.nodename == "归零人员处理") {
                this.looper = false;
              } else {
                this.continuouser = false;
              }
            }
          });
          this.appHttp({
            url: this.appHttp.adornAppUrl("/craftcall/dealGetData"),
            methods: "get",
            params: this.appHttp.adornParams({
              id: this.dataForm.id,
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
          //查询后续处理部门
          this.getFollowDept();
        } else {
          this.dataForm.stop = "0"; //点进去自动选择
          this.dataForm.userId = this.userInfo.user.id;
          this.dataForm.username = this.userInfo.user.realName;
          this.appHttp({
            url: this.appHttp.adornAppUrl(
              `craftcall/getFirstDeptname/${this.userInfo.user.userName}`
            ),
            methods: "get",
          })
            .then(({ data }) => {
              if (data && data.code === 40000) {
                for (let i = 0; i < data.dep.length; i++) {
                  this.departmentData.push(data.dep[i]);
                }
              }
            })
            .catch(() => { });
          this.nodename = this.processShell.nodeInfo.name;
          this.inititator = false;
        }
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

      getFollowDept() {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/craftcall/getFollowDept"),
          method: "get",
        }).then(({ data }) => {
          this.followDeptList = data.info;
          this.loopDeptList = this.followDeptList;
          this.continuousDeptList = this.followDeptList;
        });
      },

      // 点击取消接收按钮触发
      beforeCancelReceive(next) {
        if (this.nodename === "接收者") {
          this.dataForm.astatus = "未接收"
        }
        this.appHttp({
          url: this.appHttp.adornAppUrl("craftcall/updateStatus"),
          method: "put",
          params: this.appHttp.adornParams({
            id: this.dataForm.id,
            status: this.dataForm.astatus,
          }),
        }).then((request) => {
          if (request.data.code === 40000) {
            next();
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(request.data.msg);
          }
        });

      },

      beforeHandOver(next) {
        debugger
        this.isSubmitDisable = true;
        //闭环处理
        if (this.nodename === "处理人员处理" && (this.dataForm.loopDept === undefined || this.dataForm.loopDept === "")) {
          this.dataForm.loopDept = this.loopDept
        }
        if (this.nodename === "归零人员处理" && (this.dataForm.continuousDept === undefined || this.dataForm.continuousDept === "")) {
          this.dataForm.continuousDept = this.continuousDept
        }
        this.dataForm.stop = this.dataForm.stop === "0" ? "否" : "是"
        this.dataForm.isclosedloop = this.isclosedloop === true ? "1" : "0";
        if (this.dataForm.isclosedloop === "1") {
          this.dataForm.closedloopnote = this.dataForm.closedloopnote;
        } else {
          this.dataForm.closedloopnote = "";
        }
        this.dataForm.isloop = this.isloop === true ? "1" : "0";

        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));

        //持续更进
        this.dataForm.iscontinuous = this.iscontinuous === true ? "1" : "0";
        if (this.dataForm.iscontinuous === "1") {
          this.dataForm.continuousnote = this.dataForm.continuousnote;
          this.dataForm.continuoussuggest = this.dataForm.continuoussuggest;
        } else {
          this.dataForm.continuousnote = "";
          this.dataForm.continuoussuggest = "";
        }
        this.dataForm.iscontinuousover =
          this.iscontinuousover === true ? "1" : "0";
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));


        if (this.nodename === "发起人") {
          this.dataForm.astatus = "已保存待发起"
        } else if (this.nodename === "接收者") {
          this.dataForm.astatus = "已接收";
        } else if (this.nodename === "处理人员处理") {
          if (this.isclosedloop === false) {
            this.dataForm.astatus = "处理完成"
            this.dataForm.loopDept = ""
          } else {
            this.dataForm.astatus = "已处理待归零";
          }
        } else if (this.nodename === "归零人员处理") {
          if (this.iscontinuous === false) {
            this.dataForm.astatus = "处理完成"
            this.dataForm.continuousDept = ""
          } else {
            this.dataForm.astatus = "已归零待持续改进";
          }
        } else if (this.nodename === "持续改进人员处理") {
          this.dataForm.astatus = "处理完成";
        }
        this.$refs["dataForm"].validate((valid) => {
          if (valid) {
            this.appHttp({
              url: this.appHttp.adornAppUrl("craftcall"),
              method: "put",
              data: this.appHttp.adornData({
                instance: this.dataForm,
                inputs: this.inputs,
                userName: this.userInfo.user.userName,
              }),
            }).then((request) => {
              if (request.data.code === 40000) {
                this.cnVar = true;
                this.csVar = true;
                this.diableVar = true;
                next();
              } else {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message.error(request.data.msg);
              }
            });
            this.isSubmitDisable = false;
          }
        })
      },

      tempHand() {
        //闭环处理
        this.dataForm.stop = this.dataForm.stop === "0" ? "否" : "是"
        this.dataForm.isclosedloop = this.isclosedloop === true ? "1" : "0";
        if (this.dataForm.isclosedloop === "1") {
          this.dataForm.closedloopnote = this.dataForm.closedloopnote;
        } else {
          this.dataForm.closedloopnote = "";
        }
        this.dataForm.isloop = this.isloop === true ? "1" : "0";

        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));

        //持续更进
        this.dataForm.iscontinuous = this.iscontinuous === true ? "1" : "0";
        if (this.dataForm.iscontinuous === "1") {
          this.dataForm.continuousnote = this.dataForm.continuousnote;
          this.dataForm.continuoussuggest = this.dataForm.continuoussuggest;
        } else {
          this.dataForm.continuousnote = "";
          this.dataForm.continuoussuggest = "";
        }
        this.dataForm.iscontinuousover =
          this.iscontinuousover === true ? "1" : "0";
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));

        this.appHttp({
          url: this.appHttp.adornAppUrl("craftcall"),
          method: "put",
          data: this.appHttp.adornData({
            instance: this.dataForm,
            inputs: this.inputs,
            userName: this.userInfo.user.userName,
          }),
        }).then((request) => {
          if (request.data.code === 40000) {
            this.cnVar = true;
            this.csVar = true;
            this.diableVar = true;
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(request.data.msg);
          }
        });
        this.isSubmitDisable = true;
      },

      dataFormSubmit() {
        //发起前保存
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        for (let i = 0; i < this.selectedRows.length; i++) {
          this.dataForm.id = this.getUuid();
          this.selectedRows[i].id = this.dataForm.id;
          this.selectedRows[i].atype = this.dataForm.atype;
          this.selectedRows[i].adetail = this.dataForm.adetail;
          this.selectedRows[i].maCodice = this.dataForm.maCodice;
          this.selectedRows[i].createuser = this.userInfo.user.realName;
          this.selectedRows[i].anote = this.dataForm.anote;
          this.selectedRows[i].codescom = this.selectedRows[i].PROJECTNAME;
          this.selectedRows[i].emDegree = this.dataForm.emDegree;
          this.selectedRows[i].drawno = this.selectedRows[i].ARCODICE;
          this.selectedRows[i].stop = this.dataForm.stop === '0' ? "否" : "是";
          this.selectedRows[i].gx =
            this.selectedRows[i].LA_CODSEQ + "-" + this.selectedRows[i].OPNAME;
          this.selectedRows[i].astatus = "已保存待发起";
          this.selectedRows[i].adeptid =
            this.userInfo.user.bdPersonJobDO.departmentid;
          this.selectedRows[i].flowCode = "AbnAddCraftCallReceive";
          this.selectedRows[i].department = this.dataForm.department;
          this.selectedRows[i].followDept = this.dataForm.followDept;
          this.selectedRows[i].departmentid = this.dataForm.departmentid;
          this.selectedRows[i].loopdeptid = this.dataForm.loopdeptid;
          this.selectedRows[i].followdeptid = this.dataForm.followdeptid;
          this.selectedRows[i].continuousdeptid = this.dataForm.continuousdeptid;
        }
        this.isSubmitDisable = true;
        this.dataFormList = this.selectedRows;
        this.$refs["dataForm"].validate((valid) => {
          if (valid) {
            this.appHttp({
              url: this.appHttp.adornAppUrl("/craftcall/"),
              method: this.isInserting ? "post" : "put",
              data: this.appHttp.adornParams({
                dataFormList: this.dataFormList,
              }),
            }).then(({ data }) => {
              if (data && data.code === 40000) {
                // for (let i = 0; i < this.dataFormList.length; i++) {
                //   console.log(this.dataFormList[i].id);
                //   this.processShell.reloadPage({
                //     formId: this.dataFormList[i].id,
                //     flowCode: this.dataForm.flowcode
                //   })
                // }
                // this.processShell.reloadPage({
                //   formId: this.dataFormList[0].id,
                //   flowCode: this.dataFormList[0].flowCode,
                // });
                eventBus.$emit('CraftCallRefresh')
                this.processShell.reloadPage({
                  formId: this.dataFormList[0].id,
                  flowCode: this.dataFormList[0].flowCode,
                });
              } else {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message.error(data.msg);
              }
            });
          }
        });
      },
    },
  };
</script>

<style>
  input:disabled,
  textarea:disabled {
    opacity: 1;
    -webkit-text-fill-color: black;
  }

  input:disabled::placeholder,
  textarea:disabled::placeholder {
    opacity: 0.5;
    -webkit-text-fill-color: black;
  }


  .custom-checkbox .el-checkbox__input.is-checked.is-disabled .el-checkbox__inner {
    background-color: #409EFF;
    border-color: #409EFF;
  }

  /* .custom-radio-group .el-radio-button__input.is-disabled .el-radio-button__inner {
    background-color: #409EFF;
  } */
</style>