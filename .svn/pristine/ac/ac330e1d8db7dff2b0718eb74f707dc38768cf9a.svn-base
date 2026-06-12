<template>
  <div style="padding: 16px">
    <el-tabs v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="单件齐套" name="0" style="min-height: 600px">
        <tab-djqt ref="tabdjqt"></tab-djqt>
      </el-tab-pane>
      <el-tab-pane label="刀工具配送" name="1" style="min-height: 600px">
        <tab-dgj ref="tabdgj"></tab-dgj>
      </el-tab-pane>
      <el-tab-pane label="机加零件配送" name="2" style="min-height: 600px">
        <tab-jj ref="tabjj"></tab-jj>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
​
<script>
import tabDjqt from "./ProblemManageRouter";
import tabDgj from "./ProblemManageDGJ";
import tabJj from "./ProblemManageJJ";

export default {
  name: "zbTabs",
  data() {
    return {
      id: "",
      smnum: "",
      gxseq: "",
      //buttonFlag: "0",
      activeName: "0",
    };
  },
  components: {
    tabDjqt,
    tabDgj,
    tabJj,
  },

  mounted() {
    this.id = this.$route.query.id;
    this.smnum = this.$route.query.smnum;
    this.gxseq = this.$route.query.gxseq;
  },

  methods: {
    handleClick(tab, event) {
      // console.log("tab:" + tab + ",event:" + event);
    },
  },
};
</script>