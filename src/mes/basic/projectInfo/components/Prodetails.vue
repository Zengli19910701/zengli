<template>
  <el-dialog
    :title="'详细信息查看'"
    :close-on-click-modal="true"
    :visible.sync="visible"
    width="1080px"
    append-to-body
  >
    <el-form :model="dataForm" ref="dataForm" label-width="150px">
      <el-row>
        <el-col :span="8">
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
          </el-form-item> </el-col
        ><el-col :span="8">
          <el-form-item label="项目编码">
            <el-tag>{{ dataForm.projectNo }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工号名称">
            <el-tag>{{ dataForm.projectName }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="计划数量">
            <el-tag>{{ dataForm.jhsl }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="计量单位">
            <el-tag>{{ dataForm.jldw }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工期">
            <el-tag>{{ dataForm.timeLimit }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="计划开工时间">
            <el-tag>{{ dataForm.jhkgsj }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="计划完工时间">
            <el-tag>{{ dataForm.jhwgsj }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="交付产品编码">
            <el-tag>{{ dataForm.productNo }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="交付产品名称">
            <el-tag>{{ dataForm.productName }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="船号">
            <el-tag>{{ dataForm.shipNo }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="船东">
            <el-tag>{{ dataForm.shipOwner }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="订货客户">
            <el-tag>{{ dataForm.dhkh }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="主承制部门">
            <el-tag>{{ dataForm.mainDept }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="创建时间">
            <el-tag>{{ dataForm.createTime }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="是否MES上线">
            <el-tag v-if="dataForm.isOnMes === '1'">手工创建</el-tag>
            <el-tag v-if="dataForm.isOnMes === '0'">ERP</el-tag>
            <el-tag v-if="dataForm.isOnMes === 'true'">是</el-tag>
            <el-tag v-if="dataForm.isOnMes === 'false'">否</el-tag>
          </el-form-item></el-col
        >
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
<script>
export default {
  name: "DeviceInfo",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataForm: {
        id: "",
        projectNo: "",
        jhkgsj: "",
        projectName: "",
        jhwgsj: "",
        productNo: "",
        fcontrolsystem: "",
        jhsl: "",
        projectState: "",
        isOnMes: "",
        jldw: "",
        timeLimit: "",
      },
      search: "",
    };
  },

  methods: {
    init(date42P) {
      //this.dataForm.id = id;
      this.visible = true;
      //console.log("date42P:" + JSON.stringify(date42P));
      this.dataForm = date42P;
    },
  },
};
</script>
