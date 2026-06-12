<template>
    <el-dialog
            title="物料信息详情"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="1200px"
            append-to-body>
        <el-form :model="dataForm" ref="dataForm" label-width="200px">
            <el-row>
                <el-col :span="8">
                    <el-form-item label="物料名称" prop="name">
                        <el-tag>{{ dataForm.name }}</el-tag>
                    </el-form-item>
                    <el-form-item label="物料编码" prop="newnumber">
                        <el-tag>{{ dataForm.newnumber }}</el-tag>
                    </el-form-item>
                    <el-form-item label="旧物资编码" prop="oldnumber">
                        <el-tag>{{ dataForm.oldnumber }}</el-tag>
                    </el-form-item>
                    <el-form-item label="物料所属旧分类编码" prop="materialgroup">
                        <el-tag>{{ dataForm.materialgroup }}</el-tag>
                    </el-form-item>
                    <el-form-item label="物料大类" prop="materialclass">
                        <el-tag>{{ dataForm.materialclass }}</el-tag>
                    </el-form-item>
                    <el-form-item label="物料属性" prop="materialarr">
                        <el-tag>{{ dataForm.materialarr }}</el-tag>
                    </el-form-item>
                    <el-form-item label="规格型号全称" prop="model">
                        <el-tag>{{ dataForm.model }}</el-tag>
                    </el-form-item>
                    
                </el-col>
                <el-col :span="8">
                    <el-form-item label="默认仓库" prop="defaultwarehouse">
                        <el-tag>{{ dataForm.defaultwarehouse }}</el-tag>
                    </el-form-item>
                    <el-form-item label="计划部门" prop="planorg">
                        <el-tag>{{ dataForm.planorg }}</el-tag>
                    </el-form-item>
                    <el-form-item label="计划员" prop="planner">
                        <el-tag>{{ dataForm.planner }}</el-tag>
                    </el-form-item>
                    <el-form-item label="采购员" prop="purperson">
                        <el-tag>{{ dataForm.purperson }}</el-tag>
                    </el-form-item>
                    <el-form-item label="供应商" prop="supply">
                        <el-tag>{{ dataForm.supply }}</el-tag>
                    </el-form-item>
                    <el-form-item label="收货欠收比率" prop="shqsbl">
                        <el-tag>{{ dataForm.shqsbl }}</el-tag>
                    </el-form-item>
                    <el-form-item label="收货超收比率" prop="shcsbl">
                        <el-tag>{{ dataForm.shcsbl }}</el-tag>
                    </el-form-item>
                    
                </el-col>
                <el-col  :span="8">
                    <el-form-item label="军民品属性_名称" prop="jm">
                        <el-tag>{{ dataForm.jm }}</el-tag>
                    </el-form-item>
                    <el-form-item label="图号/采购技术协议编号" prop="picturenumber">
                        <el-tag>{{ dataForm.picturenumber }}</el-tag>
                    </el-form-item>
                    <el-form-item label="材料牌号" prop="materialtrademark">
                        <el-tag>{{ dataForm.materialtrademark }}</el-tag>
                    </el-form-item>
                    <el-form-item label="基本计量单位" prop="baseunit">
                        <el-tag>{{ dataForm.baseunit }}</el-tag>
                    </el-form-item>
                    <el-form-item label="密度" prop="md">
                        <el-tag>{{ dataForm.md }}</el-tag>
                    </el-form-item>
                    <el-form-item label="单位体积毛重" prop="dwmjmz">
                        <el-tag>{{ dataForm.dwmjmz }}</el-tag>
                    </el-form-item>
                    <el-form-item label="领料限额超允差（%）" prop="num4Type">
                        <el-tag>{{ dataForm.fissinhightlimit }}</el-tag>
                    </el-form-item>
                </el-col>
            </el-row>  
            
            <el-row>
                <el-col :span="8">
                    <el-form-item label="提前期" prop="fleadtime">
                        <el-tag>{{ dataForm.fleadtime }}</el-tag>
                    </el-form-item>
                    <el-form-item label="是否虚拟库_名称" prop="isvirtual">
                        <el-tag>{{ dataForm.isvirtual }}</el-tag>
                    </el-form-item>
                    <el-form-item label="是否批次管理" prop="islot">
                        <!-- <el-tag>{{ dataForm.islot }}</el-tag> -->
                        <el-tag v-if="dataForm.islot === '1'">是</el-tag>
                        <el-tag v-if="dataForm.islot === '0'">否</el-tag>
                    </el-form-item>
                    <el-form-item label="是否条码管理" prop="isqrman">
                        <!-- <el-tag>{{ dataForm.isqrman }}</el-tag> -->
                        <el-tag v-if="dataForm.isqrman === '1'">是</el-tag>
                        <el-tag v-if="dataForm.isqrman === '0'">否</el-tag>
                    </el-form-item>
                </el-col>
               <el-col :span="8">
                    <el-form-item label="保质期" prop="bzq">
                        <el-tag>{{ dataForm.bzq }}</el-tag>
                    </el-form-item>
                    <el-form-item label="是否实物代管_名称" prop="isphysicallocation">
                        <el-tag>{{ dataForm.isphysicallocation }}</el-tag>
                    </el-form-item>
                    <el-form-item label="是否使用批号管理" prop="isphman">
                        <!-- <el-tag>{{ dataForm.isphman }}</el-tag> -->
                        <el-tag v-if="dataForm.isphman === '1'">是</el-tag>
                        <el-tag v-if="dataForm.isphman === '0'">否</el-tag>
                    </el-form-item>
                    <el-form-item label="是否码单管理" prop="ismdman">
                        <!-- <el-tag>{{ dataForm.ismdman }}</el-tag> -->
                        <el-tag v-if="dataForm.ismdman === '1'">是</el-tag>
                        <el-tag v-if="dataForm.ismdman === '0'">否</el-tag>
                    </el-form-item>
                </el-col>
                <el-col :span="8">
                    <el-form-item label="是否保质期管理" prop="isbzqgl">
                        <!-- <el-tag>{{ dataForm.isbzqgl }}</el-tag> -->
                        <el-tag v-if="dataForm.isbzqgl === '1'">是</el-tag>
                        <el-tag v-if="dataForm.isbzqgl === '0'">否</el-tag>
                    </el-form-item>
                    <el-form-item label="是否采购检验" prop="purcheck">
                        <!-- <el-tag>{{ dataForm.purcheck }}</el-tag> -->
                        <el-tag v-if="dataForm.purcheck === '1'">是</el-tag>
                        <el-tag v-if="dataForm.purcheck === '0'">否</el-tag>
                    </el-form-item>
                    <el-form-item label="是否不控制数量" prop="bkssl">
                        <!-- <el-tag>{{ dataForm.bkssl }}</el-tag> -->
                        <el-tag v-if="dataForm.bkssl === '1'">是</el-tag>
                        <el-tag v-if="dataForm.bkssl === '0'">否</el-tag>
                    </el-form-item>
                    <el-form-item label="数据状态" prop="datastauts">
                        <!-- <el-tag>{{ dataForm.datastauts }}</el-tag> -->
                        <el-tag v-if="dataForm.datastauts === '1'">启用</el-tag>
                        <el-tag v-if="dataForm.datastauts === '0'">未启用</el-tag>
                    </el-form-item>
                </el-col>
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
        /**旧物资编码**/
        oldnumber: '',
        /**材料牌号**/
        materialtrademark: '',
        /**基本计量单位**/
        baseunit: '',
        /**物料所属旧分类编码**/
        materialgroup: '',
        /**计划员**/
        planner: '',
        /**默认仓库**/
        defaultwarehouse: '',
        /**军民品属性_名称**/
        jm: '',
        /**图号/采购技术协议编号**/
        picturenumber: '',
        /**计划部门**/
        planorg: '',
        /**是否采购检验**/
        purcheck: '',
        /**物料大类**/
        materialclass: '',
        /**物料属性**/
        materialarr: '',
        /**物料全称**/
        name: '',
        /**物料编码**/
        newnumber: '',
        /**规格型号全称**/
        model: '',
        /**是否虚拟库_名称**/
        isvirtual: '',
        /**是否实物代管_名称**/
        isphysicallocation: '',
        /**供应商**/
        supply: '',
        /**采购员**/
        purperson: '',
        /**收货欠收比率**/
        shqsbl: '',
        /**是否批次管理**/
        islot: '',
        /**密度**/
        md: '',
        /**是否条码管理**/
        isqrman: '',
        /**是否码单管理**/
        ismdman: '',
        /**收货超收比率**/
        shcsbl: '',
        /**保质期**/
        bzq: '',
        /**是否使用批号管理**/
        isphman: '',
        /**是否不控制数量**/
        bkssl: '',
        /**是否保质期管理**/
        isbzqgl: '',
        /**单位体积毛重**/
        dwmjmz: '',
        /**提前期**/
        fleadtime: '',
        /**领料限额超允差（%）**/
        fissinhightlimit: '',
        /**数据状态**/
        datastauts: '',
      },
    };
  },
  methods: {
    init(id, categoryId) {
        this.visible = true

        this.appHttp({
          url: this.appHttp.adornAppUrl("/material/" + id),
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