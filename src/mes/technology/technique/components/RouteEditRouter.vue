<template>
  <article>
    <el-card>
      <el-row>
        <el-col :span="24">
          <el-tabs v-model="scope" type="card" @tab-click="scopeChange">
            <el-tab-pane label="工艺信息绑定" name="1">
              <product-process-edit ref="ProductProcessEdit" :verisonId="versionId"></product-process-edit>
            </el-tab-pane>
                        <el-tab-pane label="产品图纸" name="2">
                          <product-drawing ref="ProductDrawing"></product-drawing>
                        </el-tab-pane>
                        <el-tab-pane label="工艺图纸" name="3">
                          <technology-drawing ref="TechnologyDrawing"></technology-drawing>
                        </el-tab-pane>
<!--                        <el-tab-pane label="材料绑定" name="4">-->
<!--                          <material-binding ref="MaterialBinding"></material-binding>-->
<!--                        </el-tab-pane>-->
                        <el-tab-pane label="检验标准绑定" name="5">
                          <inspection-standard ref="InspectionStandard"></inspection-standard>
                        </el-tab-pane>
          </el-tabs>
        </el-col>
      </el-row>
      <div>
      </div>
    </el-card>
  </article>
</template>

<script>

import ProductProcessEdit from "./ProductProcessEdit";
import ProductDrawing from './ProductDrawing'
import TechnologyDrawing from './TechnologyDrawing'
// import MaterialBinding from './MaterialBinding'
import InspectionStandard from './InspectionStandardBind'

export default {
  name: "RouteEditRouter",
  data() {
    return {
      scope: '',
      versionId: '',
      editFlag: '',
      bomTree: [],
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      elCardStyle: {
        height: "100%",
      },

      rightHeaderStyle: {
        padding: "5px 10px",
        lineHeight: "40px",
      },
      rightHeaderHeight: 50,
    }
  },

  created() {
    this.scope = '1'
    this.versionId = this.$router.currentRoute.query.versionId;
    this.editFlag = this.$router.currentRoute.query.editFlag;
    this.$nextTick(()=>{
      this.$refs.ProductProcessEdit.init(this.versionId, this.editFlag);
    });

    },


  components: {
    ProductProcessEdit,
    ProductDrawing,
    TechnologyDrawing,
    // MaterialBinding,
    InspectionStandard
  },

  methods: {
    scopeChange() {
      if (this.scope === '1') {
        this.$refs.ProductProcessEdit.init(this.versionId, 0);
        } else if (this.scope === '2') {
          this.$refs.ProductDrawing.init(this.versionId);
        } else if (this.scope === '3') {
          this.$refs.TechnologyDrawing.init(this.versionId, this.editFlag);
        // } else if (this.scope == '4') {
        //   this.$refs.MaterialBinding.init(this.bomNodeId, this.hideFlag);
        } else if (this.scope === '5') {
          this.$refs.InspectionStandard.init(this.versionId, 0);
      }
    },
  }
}
</script>

<style scoped>

</style>