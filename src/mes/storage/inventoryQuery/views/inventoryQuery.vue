<template>
  <div style="padding: 16px">
    <el-tabs v-model="button.buttonFlag1" type="card" @tab-click="scopeChange">
      <el-tab-pane label="库存查询" name="0" style="min-height: 600px">
        <inventoryQuery1
          ref="inventoryQuery1"
          :msg.sync="button"
        ></inventoryQuery1>
        <!-- :msg.sync="buttonFlag" -->
      </el-tab-pane>
      <el-tab-pane label="出入库记录查询" name="1" style="min-height: 600px">
        <inventoryQuery2 ref="inventoryQuery2"></inventoryQuery2>
      </el-tab-pane>
      <el-tab-pane label="刀具回收单查询" name="2" style="min-height: 600px">
        <inventoryQuery3 ref="inventoryQuery3"></inventoryQuery3>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
​
<script>
import inventoryQuery1 from "../components/inventoryQuery1";
import inventoryQuery2 from "../components/inventoryQuery2";
import inventoryQuery3 from "../components/inventoryQuery3";

export default {
  name: "inventoryQuery",
  data() {
    return {
      //buttonFlag: "0",
      button: {
        buttonFlag1: "0",
        erpcode: "",
        psname: "",
      },
    };
  },
  components: {
    inventoryQuery1,
    inventoryQuery2,
    inventoryQuery3,
  },
  watch: {
    button() {
      this.$refs.inventoryQuery1.setButtonFlag2(this.button.buttonFlag1);
      this.$refs.inventoryQuery2.setButtonFlag(
        this.button.buttonFlag1,
        this.button.erpcode,
        this.button.psname
      );
    },
    deep: true,
  },
  created() {},
  methods: {
    scopeChange() {
      //this.buttonFlag=this.button.buttonFlag1
      this.$refs.inventoryQuery1.setButtonFlag(this.button.buttonFlag1);
      this.$refs.inventoryQuery2.setButtonFlag(
        this.button.buttonFlag1,
        this.button.erpcode,
        this.button.psname
      );
      this.$refs.inventoryQuery3.setButtonFlag(this.button.buttonFlag1);
    },
  },
};
</script>