<template>
  <el-dialog
    :title="'详细信息查看'"
    :visible.sync="visible"
    width="1080px"
    append-to-body
  >
    <el-form :model="dataForm" ref="dataForm" label-width="150px">
      <el-row>
        <el-col :span="8">
          <el-form-item label="订单状态">
            <el-tag v-if="dataForm.status === '-3'">历史版本</el-tag>
            <el-tag v-if="dataForm.status === '-2'">变更中</el-tag>
            <el-tag v-if="dataForm.status === '0'">新增</el-tag>
            <el-tag v-if="dataForm.status === '1'">保存</el-tag>
            <el-tag v-if="dataForm.status === '2'">提交</el-tag>
            <el-tag v-if="dataForm.status === '3'">作废</el-tag>
            <el-tag v-if="dataForm.status === '4'">审核</el-tag>
            <el-tag v-if="dataForm.status === '5'">下达</el-tag>
            <el-tag v-if="dataForm.status === '6'">冻结</el-tag>
            <el-tag v-if="dataForm.status === '7'">关闭</el-tag>
            <el-tag v-if="dataForm.status === '8'">完工</el-tag>
            <el-tag v-if="dataForm.status === '90'">完成</el-tag>
            <el-tag v-if="dataForm.status === '10'">发布</el-tag>
            <el-tag v-if="dataForm.status === '11'">结案</el-tag>
            <el-tag v-if="dataForm.status === '12'">取消</el-tag>
            <el-tag v-if="dataForm.status === '13'">已处理</el-tag>
          </el-form-item> </el-col
        ><el-col :span="8">
          <el-form-item label="工号编码">
            <el-tag>{{ dataForm.projectno }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工号名称">
            <el-tag>{{ dataForm.projectname }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="主承制部门">
            <el-tag>{{ dataForm.deptname }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="订单号">
            <el-tag>{{ dataForm.scnum }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="BOM序号">
            <el-tag>{{ dataForm.bomorder }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="零件图号">
            <el-tag>{{ dataForm.arcodice }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="零件编码">
            <el-tag>{{ dataForm.arudm }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="零件名称">
            <el-tag>{{ dataForm.ardesart }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="数量">
            <el-tag>{{ dataForm.qty }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="船检钢印标识">
            <el-tag>{{ dataForm.boatcheck }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="技术员">
            <el-tag>{{ dataForm.rounter }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="关重属性">
            <el-tag v-if="dataForm.arweight === '1'">是</el-tag>
            <el-tag v-if="dataForm.arweight === '0'">否</el-tag>
          </el-form-item></el-col
        ><el-col :span="16">
          <el-form-item label="BOM路径">
            <el-tag>{{ dataForm.bomurl }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="二级部套编码">
            <el-tag>{{ dataForm.partnum }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="成本对象编码">
            <el-tag>{{ dataForm.objectcode }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="物料属性">
            <el-tag v-if="dataForm.ctcodice === '10030'">自制件</el-tag>
            <el-tag v-if="dataForm.ctcodice === '10040'">外购件</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="炉批号">
            <el-tag>{{ dataForm.batchno }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="计划开始时间">
            <el-tag>{{ dataForm.scdtinprv }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="计划结束时间">
            <el-tag>{{ dataForm.scdtcons }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工艺路线编码">
            <el-tag>{{ dataForm.lanum }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="BOM编码">
            <el-tag>{{ dataForm.bomnum }}</el-tag>
          </el-form-item></el-col
        >
        <el-col :span="8">
          <el-form-item label="APS排产优先级">
            <el-tag>{{ dataForm.yxj }}</el-tag>
          </el-form-item></el-col
        >
        <el-col :span="8">
          <el-form-item label="重量">
            <el-tag>{{ dataForm.weights }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>
      <el-row>
        <el-col :span="16">
          <el-form-item label="备注">
            <el-input
              type="textarea"
              :autosize="{ minRows: 3, maxRows: 5 }"
              v-model="dataForm.remarks"
              disabled
              placeholder="备注"
            ></el-input> </el-form-item
        ></el-col>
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
  name: "planOrderInfo",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataForm: {
        id: "",
        status: "",
        projectno: "",
        projectname: "",
        deptname: "",
        scnum: "",
        bomorder: "",
        arcodice: "",
        arudm: "",
        ardesart: "",
        qty: "",
        boatcheck: "",
        rounter: "",
        arweight: "",
        bomurl: "",
        partnum: "",
        objectcode: "",
        ctcodice: "",
        batchno: "",
        scdtinprv: "",
        scdtcons: "",
        lanum: "",
        bomnum: "",
        yxj: "",
        remarks: "",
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
