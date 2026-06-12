<template>
  <article>
    <vxe-table
      slot="body"
      border
      align="center"
      size="small"
      show-overflow
      highlight-current-row
      highlight-current-column
      :data="dataList">

      <vxe-table-column type="seq" width="60" title="序号"></vxe-table-column>
       <vxe-table-column field="singleNo" title="单件号"></vxe-table-column>
      <vxe-table-column field="step_seq" title="工步号"></vxe-table-column>
      <vxe-table-column field="op_desope" title="工步"></vxe-table-column>
      <vxe-table-column field="ma_desmac" title="设备"></vxe-table-column>
      <vxe-table-column field="la_seq" title="检验序号"></vxe-table-column>
      <vxe-table-column field="JY_Info" title="检验要求"></vxe-table-column>
      <vxe-table-column field="cs_status" title="自检值"></vxe-table-column>
      <vxe-table-column field="cs_result" title="自检结果"></vxe-table-column>
      <vxe-table-column field="c_status" title="专检值"></vxe-table-column>
      <vxe-table-column field="c_result" title="专检结果"></vxe-table-column>
    </vxe-table>
  </article>
</template>

<script>
export default {
  name: "ProblemManageRouterResult",
  data() {
    return {
      laId: "",
      singleNo: "",
      op_desope: "",
      dataList: [],
    };
  },
  components: {},

  watch: {},

  created() {},
  mounted() {
    this.laId = this.$route.query.laId;
    console.log(this.laId)
    this.singleNo = this.$route.query.singleNo;
    this.getInfo();
  },

  methods: {
    getInfo() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/getProcessCheckInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          singleNo: this.singleNo,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.dataList = data.info.maps
        }
        
      });
    },
   
  },
};
</script>
<style  scoped>
</style>>
</style>
