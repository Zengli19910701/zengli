<template>
  <el-dialog
    :title="'零件新增'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1080px"
    append-to-body
  >
    <project-query
      ref="getProjectData"
      @getData="getProjectInfo"
    ></project-query>
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="90px"
    >
      <el-row>
        <el-col :span="6">
          <el-form-item label="批次号" prop="smnum">
            <el-input
              v-model="dataForm.olCodice"
              disabled
            ></el-input> </el-form-item></el-col
        ><el-col :span="6">
          <el-form-item label="工号编码" prop="projectno">
            <el-input v-model="dataForm.projectno" placeholder="请选择">
              <el-button
                slot="append"
                icon="el-icon-search"
                @click="openProjects"
              ></el-button
            ></el-input> </el-form-item></el-col
        ><el-col :span="6">
          <el-form-item label="工号名称" prop="projectname">
            <el-tag>{{ dataForm.projectname }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="项目状态">
            <el-tag v-if="dataForm.projectState === '0'" effect="dark"
              >准备</el-tag
            >
            <el-tag v-if="dataForm.projectState === '1'" effect="dark"
              >执行</el-tag
            >
            <el-tag v-if="dataForm.projectState === '2'" effect="dark"
              >关闭</el-tag
            >
            <el-tag v-if="dataForm.projectState === '3'" effect="dark"
              >暂停</el-tag
            >
            <el-tag v-if="dataForm.projectState === '4'" effect="dark"
              >取消</el-tag
            >
            <el-tag v-if="dataForm.projectState === '5'" effect="dark"
              >入库</el-tag
            >
            <el-tag v-if="dataForm.projectState === '6'" effect="dark"
              >发货</el-tag
            >
            <el-tag v-if="dataForm.projectState === '7'" effect="dark"
              >交付</el-tag
            >
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="主制部门" prop="dept">
            <el-tag>{{ dataForm.mainDept }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="6">
          <el-form-item label="交货日期" prop="htjhq">
            <el-tag>{{ dataForm.htjhq }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="6">
          <el-form-item label="创建人" prop="creater">
            <el-tag>{{ dataForm.createUserName }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="创建时间" prop="createTime">
            <el-tag>{{ dataForm.createTime }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="零件编码" prop="arudm">
            <el-input v-model="dataForm.arudm" disabled>
            </el-input> </el-form-item
        ></el-col>
        <el-col :span="6">
          <el-form-item label="零件图号" prop="arcodice">
            <el-input v-model="dataForm.arcodice" placeholder="零件图号">
            </el-input> </el-form-item
        ></el-col>
        <el-col :span="6">
          <el-form-item label="零件名称" prop="ardesart">
            <el-input v-model="dataForm.ardesart" placeholder="零件名称">
            </el-input> </el-form-item
        ></el-col>
        <el-col :span="6">
          <el-form-item label="数量" prop="olQta">
            <el-input
              v-model="dataForm.olQta"
              placeholder="数量"
              type="number"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="主制部门" prop="deptnum">
            <el-select v-model="dataForm.deptnum" size="mini">
              <el-option
                v-for="(item, code) in deptlist"
                :key="code"
                :label="item.name"
                :value="item.code"
                @click.native="deptClick(item.name)"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="BOM序号" prop="bomseq">
            <el-input v-model="dataForm.bomseq" placeholder="BOM序号">
            </el-input> </el-form-item
        ></el-col>
        <el-col :span="6">
          <el-form-item label="交货期" prop="codtconfprv">
            <el-date-picker
              v-model="dataForm.codtconfprv"
              type="date"
              placeholder="请选择日期"
            >
            </el-date-picker></el-form-item
        ></el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="零件备注">
            <el-input
              type="textarea"
              v-model="dataForm.olNote"
              placeholder="请输入零件备注信息"
            ></el-input> </el-form-item
        ></el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        icon="el-icon-receiving"
        >保存</el-button
      >
      <el-button
        type="primary"
        icon="el-icon-circle-close"
        @click="visible = false"
        >关闭</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
import projectQuery from "../../../basic/projectInfo/components/projectQuery";

export default {
  name: "addManuOrderInfo",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataForm: {
        olCodice: "",
        projectno: "",
        projectname: "",
        projectState: "",
        mainDept: "",
        htjhq: "",
        createUserName: "",
        createTime: "",

        arudm: "",
        arcodice: "",
        ardesart: "",
        olQta: "",
        deptname: "",
        deptnum: "",
        bomseq: "",
        codtconfprv: "",
        olNote: "",
      },
      deptlist: [],
      dataRule: {
        projectno: [
          { required: true, message: "工号编码不能为空", trigger: "blur" },
        ],
        projectname: [
          { required: true, message: "工号名称不能为空", trigger: "blur" },
        ],
        arcodice: [
          { required: true, message: "零件图号不能为空", trigger: "blur" },
        ],
        ardesart: [
          { required: true, message: "零件名称不能为空", trigger: "blur" },
        ],
        olQta: [{ required: true, message: "数量不能为空", trigger: "blur" }],
        deptnum: [
          { required: true, message: "主制部门不能为空", trigger: "blur" },
        ],
        bomseq: [
          { required: true, message: "BOM序号不能为空", trigger: "blur" },
        ],
        codtconfprv: [
          { required: true, message: "交货期不能为空", trigger: "blur" },
        ],
      },
    };
  },

  components: { projectQuery },
  methods: {
    //处理弹框
    initSet(departname, deptno) {
      this.deptlist = [];
      this.dataForm.projectno = "";
      this.dataForm.projectname = "";
      this.dataForm.projectState = "";
      this.dataForm.mainDept = "";
      this.dataForm.htjhq = "";
      this.dataForm.createUserName = "";
      this.dataForm.createTime = "";
      this.dataForm.olNote = "";
      this.dataForm.arudm = "";
      this.dataForm.ardesart = "";
      this.dataForm.arcodice = "";
      this.dataForm.codtconfprv = "";
      this.dataForm.deptnum = "";
      this.visible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].resetFields();
        //获取当前日期
        let dt = new Date();
        var year = dt.getFullYear();
        var month = dt.getMonth() + 1;
        var strday = dt.getDate();
        if (month < 10) month = "0" + month;
        if (strday < 10) strday = "0" + strday;
        //获取随机数
        var rd = Math.floor(Math.random() * 1000);

        //设置生产订单号默认值
        this.dataForm.olCodice =
          "SDPLAN" + year + month + strday + ("000" + rd).substr(-3) + "_01";
        //设置零件编码
        this.dataForm.arudm =
          "03WMES" + year + month + strday + ("000" + rd).substr(-3);
        //设置部门默认值
        this.dataForm.deptname = departname;
        this.dataForm.deptnum = deptno;
        //设置数量,重量默认值
        this.dataForm.olQta = 1;

        //获取工序，主制部门
        this.appHttp({
          url: this.appHttp.adornAppUrl("manuOrder/getGxDeptList"),
          method: "get",
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            //console.log("data:" + JSON.stringify(data));
            this.deptlist = data.map.bdlist;
          } else {
            this.deptlist = [];
          }
          this.dataListLoading = false;
        });
      });
    },
    //表头校验是否通过
    isValidate() {
      let isV = true;
      if (this.$refs["dataForm"] != undefined) {
        this.$refs["dataForm"].validate((valid) => {
          isV = valid;
        });
      }
      return isV;
    },

    //table显示时，格式化时间类型
    FormData({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var dt = new Date(cellValue);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        var hh = dt.getHours();
        var mm = dt.getMinutes();
        var ss = dt.getSeconds();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d + " " + hh + ":" + mm + ":" + ss;
      }
    },

    //获取点击的主制部门名称
    deptClick(val) {
      this.dataForm.deptname = val;
    },

    //打开项目信息查询页面
    openProjects() {
      this.$nextTick(() => {
        this.$refs.getProjectData.refresh();
      });
    },

    //获得子页面选择的项目信息
    getProjectInfo(val) {
      console.log("val:" + JSON.stringify(val));
      this.dataForm.projectno = val.projectNo;
      this.dataForm.projectname = val.projectName;
      this.dataForm.projectState = val.projectState;
      this.dataForm.mainDept = val.mainDept;
      this.dataForm.htjhq = val.htjhq;
      this.dataForm.createUserName = val.createUserName;
      this.dataForm.createTime = val.createTime;
    },

    // 表单提交
    dataFormSubmit() {
      if (!this.isValidate()) {
        this.$message.error("请填写完整后再提交。");
        return;
      }
      this.isSubmitDisable = true;

      this.appHttp({
        url: this.appHttp.adornAppUrl("manuOrder/addOrderLj"),
        method: "post",
        data: this.appHttp.adornParams({
          dataform: this.dataForm,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.info,
            type: "success",
            duration: 1500,
          });
          this.visible = false;
          this.$emit("refresh");
          //this.$parent.refresh();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.info);
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>
