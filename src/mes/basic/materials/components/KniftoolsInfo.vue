<template>
    <el-dialog
            title="工装工具信息详情"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" ref="dataForm" label-width="150px">
            <el-row>
                <el-col :span="12">
                    <el-form-item label="物料编码" prop="materialNumber">
                        <el-tag>{{ dataForm.materialNumber }}</el-tag>
                    </el-form-item>
                    <el-form-item label="ERP编码" prop="erpCode">
                        <el-tag>{{ dataForm.erpCode }}</el-tag>
                    </el-form-item>
                    <el-form-item label="标准号" prop="drawno">
                        <el-tag>{{ dataForm.drawno }}</el-tag>
                    </el-form-item>
                    <el-form-item label="单位" prop="wlToolDw">
                        <el-tag>{{ dataForm.wlToolDw }}</el-tag>
                    </el-form-item>
                    <el-form-item label="规格" prop="wlToolGg">
                        <el-tag>{{ dataForm.wlToolGg }}</el-tag>
                    </el-form-item>
                    <el-form-item label="物料分类编号" prop="num4Type">
                        <el-tag>{{ dataForm.num4Type }}</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="工装名称" prop="maNumber">
                        <el-tag>{{ dataForm.maNumber }}</el-tag>
                    </el-form-item>
                    <el-form-item label="工号" prop="coDescom">
                        <el-tag>{{ dataForm.coDescom }}</el-tag>
                    </el-form-item>
                    <el-form-item label="零件图号" prop="wlToolLjth">
                        <el-tag>{{ dataForm.wlToolLjth }}</el-tag>
                    </el-form-item>
                    <el-form-item label="品牌" prop="wlToolDept">
                        <el-tag>{{ dataForm.wlToolDept }}</el-tag>
                    </el-form-item>
                     <el-form-item label="型号" prop="wlToolXh">
                        <el-tag>{{ dataForm.wlToolXh }}</el-tag>
                    </el-form-item>
                    <el-form-item label="创建日期" prop="creatime">
                        <el-tag>{{ dataForm.creatime }}</el-tag>
                    </el-form-item>
                </el-col>

                <!-- <el-col :span="12">
                    <el-form-item label="工作中心" prop="wcname">
                        <el-tag>{{ dataForm.wcname }}</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="工具状态" prop="maStato">
                        <el-tag>{{ dataForm.maStato }}</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="工具描述" prop="maDescription">
                        <el-tag>{{ dataForm.maDescription }}</el-tag>
                    </el-form-item>
                </el-col>
                
                <el-col :span="12">
                    <el-form-item label="数量" prop="wlToolSl">
                        <el-tag>{{ dataForm.wlToolSl }}</el-tag>
                    </el-form-item>
                </el-col>
                   
                <el-col :span="12">
                    <el-form-item label="材料" prop="wlToolCl">
                        <el-tag>{{ dataForm.wlToolCl }}</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="供货商" prop="fsupplier">
                        <el-tag>{{ dataForm.fsupplier }}</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="一级分类号" prop="num1Type">
                        <el-tag>{{ dataForm.num1Type }}</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="二级分类号" prop="num2Type">
                        <el-tag>{{ dataForm.num2Type }}</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="三级分类号" prop="num3Type">
                        <el-tag>{{ dataForm.num3Type }}</el-tag>
                    </el-form-item>
                </el-col> -->
            </el-row>  

            <el-row>
                <el-col :span="8">
                    <el-form-item label="主参数1" prop="param1" label-width="100px">
                        <el-tag>{{ dataForm.param1 }}</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="8">
                    <el-form-item label="主参数2" prop="param2" label-width="100px">
                        <el-tag>{{ dataForm.param2 }}</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="8">
                    <el-form-item label="主参数3" prop="param3" label-width="100px">
                        <el-tag>{{ dataForm.param3 }}</el-tag>
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                
            </el-row>
        </el-form>
        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
      </span>
    </el-dialog>
</template>
​
<script>
export default {
  name: "KniftoolsInfo",
  data() {
    return {
      visible: false,
      //message实例容器  用于关闭上一个message
      dataForm: {
        id: '',
        materialNumber: '',
        maNumber: '',
        wcname: '',
        maStato: '',
        maDescription: '',
        weigh: '',
        drawno: '',
        isused: '',
        num1Type: '',
        num2Type: '',
        num3Type: '',
        num4Type: '',
        param1: '',
        param2: '',
        param3: '',
        wlToolSl: '',
        wlToolDw: '',
        wlToolLjth: '',
        wlToolXh: '',
        wlToolCl: '',
        wlToolGg: '',
        wlToolDept: '',
        fsupplier: '',
        psName: '',
        lingyongFlag:'',
        creatime: '',


        erpCode: '',
        coDescom: '',
        createman: '',
      },
    };
  },
  methods: {
    init(id, categoryId) {
        this.visible = true

        this.appHttp({
          url: this.appHttp.adornAppUrl("/basKniftools/" + id),
          methods: "get",
        }).then(({ data }) => {
            // console.log(data);
            if (data && data.code === 40000) {
                this.dataForm = data.instance;
            }
        });
      
    },
  },
};
</script>