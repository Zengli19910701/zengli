<template>
  <el-dialog
    :title="'查看详细信息'"
    :visible.sync="visible"
    width="920px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="150px"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="工序号">
            <el-tag>{{ dataForm.fwpseq }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="委外类型">
            <el-tag v-if="dataForm.fentrusttype == 1">无</el-tag>
            <el-tag v-if="dataForm.fentrusttype == 2">内部协同</el-tag>
            <el-tag v-if="dataForm.fentrusttype == 3">工序委外</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="是否关键工序">
            <el-tag v-if="dataForm.fisimportantwp == 1">是</el-tag>
            <el-tag v-if="dataForm.fisimportantwp == 0">否</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="工序编码">
            <el-tag>{{ dataForm.procnum }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工序名称">
            <el-tag>{{ dataForm.procname }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="委外厂家">
            <el-tag>{{ dataForm.fentrustsupplyierid }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="PDM工序编码">
            <el-tag>{{ dataForm.fpdmoprationnum }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="PDM工作中心">
            <el-tag>{{ dataForm.fpdmworkcenter }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="PDM委外厂家">
            <el-tag>{{ dataForm.fpdmentrustsupplyier }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="工作中心">
            <el-tag>{{ dataForm.wcname }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="汇报点">
            <el-tag v-if="dataForm.fisreportpoint == 1">是</el-tag>
            <el-tag v-if="dataForm.fisreportpoint == 0">否</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="检验点">
            <el-tag v-if="dataForm.fischeckpoint == 1">是</el-tag>
            <el-tag v-if="dataForm.fischeckpoint == 0">否</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="加工批量">
            <el-tag>{{ dataForm.fprocessbatch }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="计价方式">
            <el-tag v-if="dataForm.fvaluationtype == 10">计件计价</el-tag>
            <el-tag v-if="dataForm.fvaluationtype == 20">计时计价</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="时间单位">
            <el-tag v-if="dataForm.ftimeunit == 2">时</el-tag>
            <el-tag v-if="dataForm.ftimeunit == 3">分</el-tag>
            <el-tag v-if="dataForm.ftimeunit == 4">秒</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="加工时间">
            <el-tag>{{ dataForm.fmachingtime }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="加工要求">
            <el-tag>{{ dataForm.fprocessdemand }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="所属部门">
            <el-tag>{{ dataForm.deptname }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="工序组">
            <el-tag>{{ dataForm.proctypename }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="PDM技术专业">
            <el-tag>{{ dataForm.fpdmprotech }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="技术专业">
            <el-tag>{{ dataForm.proctechname }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="工艺属性">
            <el-tag>{{ dataForm.cfprocessattr }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数控程序编号">
            <el-tag>{{ dataForm.cfncprogramnumber }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="资料编号">
            <el-tag>{{ dataForm.cfdatanumber }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <span slot="footer" class="dialog-footer">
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
export default {
  name: "processInfos",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataListLoading: false,
      userInfo: "",
      dataForm: {
        fnumber: "",
        fname: "",
        flevel: "",
        fmaterialattribute: "",
      },
    };
  },
  methods: {
    //处理弹框
    init(row) {
      //this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //console.log("init row:" + JSON.stringify(row));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm = row;
      this.dataListLoading = false;
    },
  },
};
</script>
