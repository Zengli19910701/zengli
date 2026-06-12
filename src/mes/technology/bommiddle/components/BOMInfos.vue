<template>
  <el-dialog
    :title="'查看详细信息'"
    :visible.sync="visible"
    width="1280px"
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
          <el-form-item label="编码">
            <el-tag>{{ dataForm.fnumber }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="名称">
            <el-tag>{{ dataForm.fname }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="物料属性">
            <el-tag v-if="dataForm.fmaterialattribute == 10010">规划件</el-tag>
            <el-tag v-if="dataForm.fmaterialattribute == 10020">虚拟件</el-tag>
            <el-tag v-if="dataForm.fmaterialattribute == 10030">自制件</el-tag>
            <el-tag v-if="dataForm.fmaterialattribute == 10040">外购件</el-tag>
            <el-tag v-if="dataForm.fmaterialattribute == 10050">委外件</el-tag>
            <el-tag v-if="dataForm.fmaterialattribute == 10060">其他</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="级次">
            <el-tag>{{ dataForm.flevel }}级</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="BOM序号">
            <el-tag>{{ dataForm.fbomseq }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="是否叶子节点">
            <el-tag v-if="dataForm.fisleaf == 1">是</el-tag>
            <el-tag v-if="dataForm.fisleaf == 0">否</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="初始图号">
            <el-tag>{{ dataForm.fpdmmaterial }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工程图号">
            <el-tag>{{ dataForm.fpicturenumber }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="技术专业">
            <el-tag>{{ dataForm.fpdmprotech }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="计量单位">
            <el-tag>{{ dataForm.funit }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="规格型号">
            <el-tag>{{ dataForm.fmodel }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="技术员">
            <el-tag>{{ dataForm.ftechnician }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="下料尺寸">
            <el-tag>{{ dataForm.fblksize }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="下料件数">
            <el-tag>{{ dataForm.fblkqty }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="消耗定额">
            <el-tag>{{ dataForm.fconsumefixqty }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="检验类型">
            <el-tag>{{ dataForm.fqualitytype }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="PDM项目编码">
            <el-tag>{{ dataForm.fpdmproject }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工号名称">
            <el-tag>{{ dataForm.fprojectid }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="是否预提">
            <el-tag v-if="dataForm.fisprovision == 1">是</el-tag>
            <el-tag v-if="dataForm.fisprovision == 0">否</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="零部件名称">
            <el-tag>{{ dataForm.flbjname }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="零部件图号">
            <el-tag>{{ dataForm.flbjpicturenum }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="BOM路径">
            <el-tag>{{ dataForm.fbompath }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="PDM BOM路径">
            <el-tag>{{ dataForm.fpdmupbompath }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="PDM物料编码">
            <el-tag>{{ dataForm.fpdmmaterial }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="材料标准">
            <el-tag>{{ dataForm.fmaterialstandard }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="设备台数">
            <el-tag>{{ dataForm.fdeviceqty }}台</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="16">
          <el-form-item label="采购标准">
            <el-tag>{{ dataForm.fpurstandard }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出库检验">
            <el-tag>{{ dataForm.cfoutcheck }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="主制部门">
            <el-tag>{{ dataForm.deptname }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="PDM主制部门">
            <el-tag>{{ dataForm.pdmdeptname }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="控制状态">
            <el-tag v-if="dataForm.fbasestatus == 0">新增</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 1">写入完成</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 2">匹配失败</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 3">匹配成功</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 4">数据冗余</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 5">校验失败</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 6">计划有误</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 9">部分接收成功</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 10">接收成功</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 11">保存</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 12">提交</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 13">作废</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 14">审核</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 16">审批</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 19">作废</el-tag>
            <el-tag v-if="dataForm.fbasestatus == 20">下达</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="版本号">
            <el-tag>v{{ dataForm.fversion }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="审核人">
            <el-tag>{{ dataForm.fauditor }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="审核时间">
            <el-tag>{{ dataForm.fauditortime }}</el-tag>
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
  name: "bomInfos",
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
      console.log("row:" + JSON.stringify(row));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm = row;
      this.dataListLoading = false;
    },
  },
};
</script>
