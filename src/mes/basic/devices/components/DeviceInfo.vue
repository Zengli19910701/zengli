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
          <el-form-item label="设备状态">
            <el-tag v-if="dataForm.status === '01'" type="danger" effect="dark"
              >已派工</el-tag
            >
            <el-tag v-if="dataForm.status === '05'" effect="dark"
              >未派工</el-tag
            >
          </el-form-item> </el-col
        ><el-col :span="8">
          <el-form-item label="设备编码">
            <el-tag>{{ dataForm.deviceid }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="设备名称">
            <el-tag>{{ dataForm.fname }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="所在部门">
            <el-tag>{{ dataForm.department }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="所在班组">
            <el-tag>{{ dataForm.ssteam }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工作中心">
            <el-tag>{{ dataForm.sswc }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="固定资产编号">
            <el-tag>{{ dataForm.assetid }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="设备型号">
            <el-tag>{{ dataForm.fdevicemodel }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="设备规格">
            <el-tag>{{ dataForm.fdevicespecification }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="设备类型">
            <el-tag v-if="dataForm.isgzdev === '3'">重点</el-tag>
            <el-tag v-if="dataForm.isgzdev === '2'">关键</el-tag
            ><el-tag v-if="dataForm.isgzdev === '1'">普通</el-tag
            ><el-tag v-if="dataForm.isgzdev === '0'">未定</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="关重机台">
            <el-tag v-if="dataForm.fisprinciple === '1'">是</el-tag
            ><el-tag v-if="dataForm.fisprinciple === '0'">否</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="转固日期">
            <el-tag>{{ dataForm.facceptancedate }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="品牌">
            <el-tag>{{ dataForm.pp }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工作台尺寸">
            <el-tag>{{ dataForm.gztcc }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工作台承重">
            <el-tag>{{ dataForm.gztcz }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="X轴行程">
            <el-tag>{{ dataForm.zxcx }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="Y轴行程">
            <el-tag>{{ dataForm.zxcy }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="Z轴行程">
            <el-tag>{{ dataForm.zxcz }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="W轴行程">
            <el-tag>{{ dataForm.zxcw }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="主轴转速范围">
            <el-tag>{{ dataForm.zzzssfw }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="联动轴数">
            <el-tag>{{ dataForm.ldzs }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="X轴定位精度">
            <el-tag>{{ dataForm.zdwddx }}</el-tag>
          </el-form-item></el-col
        >
        <el-col :span="8">
          <el-form-item label="Y轴定位精度">
            <el-tag>{{ dataForm.zdwddy }}</el-tag>
          </el-form-item></el-col
        >
        <el-col :span="8">
          <el-form-item label="Z轴定位精度">
            <el-tag>{{ dataForm.zdwddz }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="W轴定位精度">
            <el-tag>{{ dataForm.zdwddw }}</el-tag>
          </el-form-item></el-col
        >
        <el-col :span="8">
          <el-form-item label="是否在用">
            <el-tag v-if="dataForm.isused === '1'">是</el-tag
            ><el-tag v-if="dataForm.isused === '0'">否</el-tag>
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
        deviceid: "",
        assetid: "",
        fname: "",
        fdevicemodel: "",
        fdevicespecification: "",
        fcontrolsystem: "",
        department: "",
        status: "",
        fisprinciple: "",
        facceptancedate: "",
        fsupplier: "",
        nc: "",
        pp: "",
        gztcc: "",
        gztcz: "",
        zxcx: "",
        zxcy: "",
        zxcz: "",
        zxcw: "",
        zzzssfw: "",
        ldzs: "",
        zdwddx: "",
        zdwddy: "",
        zdwddz: "",
        zdwddw: "",
        zcfdwddx: "",
        zcfdwddy: "",
        zcfdwddz: "",
        zcfdwddw: "",
        zdtxcd: "",
        zdqxzj: "",
        gzthz: "",
        gjzdhzzj: "",
        isused: "",
        gsyj: "",
        isgzdev: "",
        ssteam: "",
        sswc: "",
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
