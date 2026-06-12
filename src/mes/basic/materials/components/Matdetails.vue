<template>

  <el-dialog
    :title="'详细信息查看'"
    :close-on-click-modal="true"
    :visible.sync="visible"
    width="900px"
    append-to-body
  >
  
    <el-form :model="dataForm" ref="dataForm" label-width="150px">
      <el-row>
        <el-col :span="12">
          <el-form-item label="物料名称">
            <el-tag>{{ dataForm.fnameL2 }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="12">
          <el-form-item label="物料编码">
            <el-tag>{{ dataForm.fnumber }}</el-tag>
          </el-form-item>
        </el-col>
       
      </el-row>
<el-row>
 <el-col :span="12">
          <el-form-item label="物料长编码">
            <el-tag>{{ dataForm.flongnumber }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="规格型号">
            <el-tag>{{ dataForm.fmodel }}</el-tag>
          </el-form-item></el-col
        >
</el-row>

      <el-row>
        <el-col :span="12">
          <el-form-item label="分类ID">
            <el-tag>{{ dataForm.fmaterialgroupid }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="12">
          <el-form-item label="记账分类">
            <el-tag>{{ dataForm.cfaimcost }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="12">
          <el-form-item label="创建时间">
            <el-tag>{{ dataForm.fcreatetime }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="12">
          <el-form-item label="修改时间">
            <el-tag>{{ dataForm.flastupdatetime }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>

     
    </el-form>
    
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
        fnameL2: "",
        fcreatetime: "",
        fnumber: "",
        flongnumber: "",
        flastupdatetime: "",
        fdevicespecification: "",
        fcontrolsystem: "",
        fmodel: "",
        fmaterialgroupid: "",
        cfaimcost: "",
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
