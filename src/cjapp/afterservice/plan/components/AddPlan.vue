<template>
  <el-dialog
    :title="isInserting ? '新增' : '修改'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1200px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="120px"
    >
      <el-row>
        <el-col :span="12">
          <!-- <el-form-item label="任务ID" prop="taskId">
            <el-input v-model="dataForm.taskId" placeholder="任务ID"></el-input>
          </el-form-item> -->
          <el-form-item label="计划编号" prop="planNum">
            <el-input
              v-model="dataForm.planNum"
              placeholder="计划编号"
            ></el-input>
          </el-form-item>
          <el-form-item label="所在区域省" prop="areapro">
            <el-select
              v-model="dataForm.areapro"
              placeholder="请选择省"
              @change="selectPro()"
            >
              <el-option
                v-for="item in provinceList"
                :key="item.province"
                :label="item.province"
                :value="item.province"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="所在区域市" prop="areac">
            <el-select
              v-model="dataForm.areac"
              placeholder="请选择市"
              @change="selectCity()"
            >
              <el-option
                v-for="item in areacList"
                :key="item.city"
                :label="item.city"
                :value="item.city"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="所在区域" prop="area">
            <el-input v-model="dataForm.area" placeholder="所在区域"></el-input>
          </el-form-item>
          <el-form-item label="大区" prop="areaCity">
            <el-input
              v-model="dataForm.areaCity"
              placeholder="大区"
              disabled
            ></el-input>
          </el-form-item>
          <el-form-item label="服务地点" prop="address">
            <el-input
              v-model="dataForm.address"
              placeholder="服务地点"
            ></el-input>
          </el-form-item>
          <el-form-item label="原工号" prop="originalProject">
            <el-input
              v-model="dataForm.originalProject"
              placeholder="原工号"
            ></el-input>
          </el-form-item>
          <el-form-item label="服务工号" prop="serviceProject">
            <el-input
              v-model="dataForm.serviceProject"
              placeholder="服务工号"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <!-- <el-form-item label="项目组名" prop="taskNumber">
            <el-input v-model="dataForm.taskNumber" placeholder="项目组名"></el-input>
          </el-form-item> -->
          <el-form-item label="服务类型" prop="servicetypeId">
            <el-select
              v-model="dataForm.servicetypeId"
              placeholder="服务类型"
              @change="selectserviceType"
            >
              <el-option
                v-for="item in serviceTypeList"
                :key="item.servicetypeId"
                :label="item.serviceTypeName"
                :value="item.servicetypeId"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="计划时间" prop="planDate">
            <el-date-picker
              clearable
              type="date"
              value-format="yyyy-MM-dd"
              v-model="dataForm.planDate"
              placeholder="请选择计划时间"
            >
            </el-date-picker>
          </el-form-item>
          <el-form-item label="计划周期(整数)" prop="planCycle">
            <el-input
              v-model="dataForm.planCycle"
              placeholder="计划周期(整数)"
            ></el-input>
          </el-form-item>
          <el-form-item label="需要人数(整数)" prop="userCount">
            <el-input
              v-model="dataForm.userCount"
              placeholder="需要人数(整数)"
            ></el-input>
          </el-form-item>
          <el-form-item label="管理员" prop="userId">
            <el-select v-model="dataForm.userId" placeholder="管理员">
              <el-option
                v-for="item in userList"
                :key="item.userId"
                :label="item.userName"
                :value="item.userId"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="状态" prop="planStatusName">
            <el-input
              v-model="dataForm.planStatusName"
              placeholder="状态"
              disabled
              class="is-disabled"
            ></el-input>
          </el-form-item>
          <el-form-item label="工作内容" prop="workContent">
            <el-input
              type="textarea"
              :autosize="{ minRows: 3, maxRows: 4 }"
              v-model="dataForm.workContent"
              placeholder="工作内容"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- <el-form-item label="是否专检" prop="inspectionFlag">
        <el-checkbox-group v-model="dataForm.inspectionFlag">
          <el-checkbox-button :label="'0'" :key="0">专检</el-checkbox-button>
          <el-checkbox-button :label="'1'" :key="1">自检</el-checkbox-button>
          <el-checkbox-button :label="'2'" :key="2">互检</el-checkbox-button>
          <el-checkbox-button :label="'3'" :key="3">军检</el-checkbox-button>
        </el-checkbox-group>
      </el-form-item> -->
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="dataFormSubmit()">确定</el-button>
      <!-- :disabled="isSubmitDisable" -->
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "add-or-update",
  data() {
    return {
      provinceList: [],
      areacList: [],
      serviceTypeList: [],
      userList: [],
      sectionList: "",
      //表单重复提交
      // isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        planNum: "",
        areac: "",
        areapro: "",
        area: "",
        areacityId: "",
        areaCity: "",
        address: "",
        originalProject: "",
        serviceProject: "",
        servicetypeId: "",
        servicetype: "",
        planDate: new Date(),
        planCycle: "",
        userCount: "",
        userId: "",
        userName: "",
        planStatusName: "未执行",
        workContent: "",
      },

      dataRule: {
        // planCycle: [
        //   {required: true, message: '计划周期不能为空', trigger: 'blur'},
        //   { type: 'integer', message: '计划周期必须为整数', trigger: 'blur' }
        // ],
        // userCount: [
        //   {required: true, message: '需要人数不能为空', trigger: 'blur'},
        //   { type: 'integer', message: '需要人数必须为整数', trigger: 'blur' }
        // ],
      },
    };
  },
  methods: {
    init(id) {
      if (this.$refs["dataForm"] !== undefined) {
        this.$refs["dataForm"].resetFields();
      }
      this.isInserting = id === "" || id === undefined;
      this.dataForm.planId = id;
      this.visible = true;
      this.getprovinceList();
      this.getserviceTypeList();
      this.getuserList();
      console.log(id);
      // 新增
      if (this.isInserting) {
        // this.dataForm.taskId= '',
        // this.dataForm.taskNumber =  '',
        // this.dataForm.taskType =  '',
        // this.dataForm.taskDesc =  '',
        // this.dataForm.sponsor =  '',
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl(
            "/afterservice/Plan/" + this.dataForm.planId
          ),
          methods: "get",
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            console.log(11, data);
            this.dataForm = data.instance;
            this.dataForm.areaCity = data.instance.areaName;
          }
        });
      }
    },

    getprovinceList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/Plan/queryprovincelist"),
        method: "get",
      }).then(({ data }) => {
        console.log("获取省", data);
        if (data && data.code === 40000) {
          this.provinceList = data.page;
        } else {
          this.provinceList = [];
        }
      });
    },

    getserviceTypeList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/Plan/getserviceTypeList"),
        method: "get",
      }).then(({ data }) => {
        console.log("获取服务类型", data);
        if (data && data.code === 40000) {
          this.serviceTypeList = data.page;
        } else {
          this.serviceTypeList = [];
        }
      });
    },

    selectPro() {
      this.areacList = [];
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/Plan/queryareacList"),
        method: "get",
        params: this.appHttp.adornParams({
          areapro: this.dataForm.areapro,
        }),
      }).then(({ data }) => {
        console.log("选择省", data);
        if (data && data.code === 40000) {
          // this.dataForm.areac = data.page[0].city
          this.areacList = data.page;
          this.dataForm.areac = null;
        } else {
          this.areacList = [];
        }
      });
    },
    selectCity() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/Plan/getareaCity"),
        method: "get",
        params: this.appHttp.adornParams({
          areapro: this.dataForm.areapro,
          areac: this.dataForm.areac,
        }),
      }).then(({ data }) => {
        console.log("选择市", data);
        if (data && data.code === 40000) {
          this.dataForm.areaCity = data.page.remark;
          this.dataForm.areacityId = data.page.city_id;
          this.dataForm.area =
            this.dataForm.areapro + " " + this.dataForm.areac;
        } else {
          this.dataForm.areaCity = "";
          this.dataForm.areacityId = "";
        }
      });
    },

    selectserviceType(selectedValue) {
      let selectedItem = this.serviceTypeList.find(
        (item) => item.servicetypeId === selectedValue
      );
      // console.log("选择的项：", selectedItem);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/Plan/selectserviceType"),
        method: "get",
        params: this.appHttp.adornParams({
          servicetypeId: this.dataForm.servicetypeId,
          servicetype: selectedItem.serviceTypeName,
        }),
      }).then(({ data }) => {
        console.log("选择服务类型", data);
        if (data && data.code === 40000) {
          this.dataForm.planNum = data.page;
        } else {
          this.dataForm.planNum = "";
        }
      });
    },

    getuserList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/Plan/getuserList"),
        method: "get",
      }).then(({ data }) => {
        console.log("获取管理员", data);
        if (data && data.code === 40000) {
          this.userList = data.page;
        } else {
          this.userList = [];
        }
      });
    },
    // 表单提交
    dataFormSubmit() {
      // this.isSubmitDisable = true

      if (
        typeof this.dataForm.area == "undefined" ||
        this.dataForm.area == ""
      ) {
        alert("请选择所在区域！");
        return;
      }
      if (
        typeof this.dataForm.areaCity == "undefined" ||
        this.dataForm.areaCity == ""
      ) {
        alert("请选择大区！");
        return;
      }
      if (
        typeof this.dataForm.address == "undefined" ||
        this.dataForm.address == ""
      ) {
        alert("请选择服务地点！");
        return;
      }
      if (
        typeof this.dataForm.originalProject == "undefined" ||
        this.dataForm.originalProject == ""
      ) {
        alert("请填写原工号！");
        return;
      }
      if (
        typeof this.dataForm.serviceProject == "undefined" ||
        this.dataForm.serviceProject == ""
      ) {
        alert("请填写服务工号！");
        return;
      }
      if (
        typeof this.dataForm.servicetypeId == "undefined" ||
        this.dataForm.servicetypeId == ""
      ) {
        alert("请选择服务类型！");
        return;
      }
      // if(typeof(va_workContent) == 'undefined'||va_workContent=='')
      // {
      // 	alert("请填写工作内容！");
      // 	return;
      // }
      if (
        typeof this.dataForm.planDate == "undefined" ||
        this.dataForm.planDate == ""
      ) {
        alert("请选择计划时间！");
        return;
      }
      if (
        typeof this.dataForm.planCycle == "undefined" ||
        this.dataForm.planCycle == ""
      ) {
        alert("请填写计划周期！");
        return;
      }
      if (
        typeof this.dataForm.userCount == "undefined" ||
        this.dataForm.userCount == ""
      ) {
        alert("请填写需要人数！");
        return;
      }
      if (
        typeof this.dataForm.userId == "undefined" ||
        this.dataForm.userId == ""
      ) {
        alert("请选择管理员！");
        return;
      }
      if (
        typeof this.dataForm.workContent == "undefined" ||
        this.dataForm.workContent == ""
      ) {
        alert("请填写工作内容！");
        return;
      }
      if (this.dataForm.planCycle % 1 != 0) {
        alert("计划周期必须为整数！");
        return;
      }
      if (this.dataForm.userCount % 1 != 0) {
        alert("需要人数必须为整数！");
        return;
      }
      console.log(this.dataForm);

      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/afterservice/Plan"),
            method: this.isInserting ? "post" : "put",
            data: this.appHttp.adornParams(this.dataForm),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: data.msg,
                type: "success",
                duration: 1500,
              });
              this.visible = false;
              this.$emit("refreshDataList");
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        }
      });
      // setTimeout(() => {
      //   this.isSubmitDisable = false
      // }, 500)
    },
  },
};
</script>
<style scoped>
::v-deep .is-disabled input {
  color: #060606; /* 更改禁用状态下的文字颜色 */
  background-color: #f5f7fa; /* 更改禁用状态下的背景颜色 */
}
</style>
