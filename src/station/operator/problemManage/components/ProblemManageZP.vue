<template>
  <div>
    <div class="bac">  
      <br />
      &nbsp;&nbsp; &nbsp;<el-button
        type="primary"
        round
        size="mini"
        class="button2"
        @click="onSubmit"
        >提交预览
      </el-button>
      <br /><br />
      <vxe-table
        style="width: 1590px; margin-left: 1%"
        align="center"
        size="mini"
        show-overflow
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        border
        :loading="dataListLoading"
        :edit-config="{ trigger: 'click', mode: 'row' }"
        :data="dataList"
      >
        <vxe-table-column type="checkbox" width="60" />
        <vxe-table-column field="ol_codice" title="物料名称"></vxe-table-column>
        <vxe-table-column
          field="Sczb_Dj_id"
          title="零件图号"
        ></vxe-table-column>
        <vxe-table-column field="order_no" title="规格型号"></vxe-table-column>
        <vxe-table-column field="order_no" title="材料牌号"></vxe-table-column>
        <vxe-table-column field="ps_desc" title="数量"></vxe-table-column>
        <vxe-table-column
          title="配送数量"
          field="cs_Info"
          :edit-render="{}"
          :show-overflow-tooltip="true"
        >
          <template #edit="{ row }">
            <vxe-input v-model="row.cs_Info" type="text"></vxe-input>
          </template>
        </vxe-table-column> </vxe-table
      ><vxe-pager
        style="margin-right: 24px"
        slot="footer"
        perfect
        size="small"
        :current-page="current"
        :page-size="size"
        :total="total"
        :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]"
        @page-change="currentChangeHandle"
      ></vxe-pager>
    </div>
    <div class="bac" style="margin-left: 1%; margin-top: 1%">
      <br />
      &nbsp;&nbsp; &nbsp;<el-button
        type="primary"
        class="button2"
        size="mini"
        @click="dataFormSubmit(scope.row)"
        >配送
      </el-button>
      &nbsp;&nbsp;<el-button
        type="primary"
        class="button2"
        size="mini"
        @click="dataFormSubmit(scope.row)"
        >删除 </el-button
      ><br /><br />
      <vxe-table
        style="width: 1590px; margin-left: 1%"
        align="center"
        size="mini"
        show-overflow
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        border
        :loading="dataListLoading"
        :data="dataList"
      >
        <vxe-table-column type="checkbox" width="60" />
        <vxe-table-column field="ol_codice" title="物料名称"></vxe-table-column>
        <vxe-table-column
          field="Sczb_Dj_id"
          title="零件图号"
        ></vxe-table-column>
        <vxe-table-column field="order_no" title="规格型号"></vxe-table-column>
        <vxe-table-column field="order_no" title="材料牌号"></vxe-table-column>
        <vxe-table-column field="ps_desc" title="数量"></vxe-table-column>
        <vxe-table-column field="MoveMan" title="配送数量"> </vxe-table-column>
      </vxe-table>
      <vxe-pager
        style="margin-right: 24px"
        slot="footer"
        perfect
        size="small"
        :current-page="current"
        :page-size="size"
        :total="total"
        :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]"
        @page-change="currentChangeHandle"
      ></vxe-pager>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProblemManageZP",
  data() {
    return {
      hour: "123",
      formDataList: {
        coDescom: "",
        rcCodice: "",
        arCodice: "",
        arDesart: "",
        a: "",
        b: "",
      },
      dataList: [
        { ol_codice: "11", Sczb_Dj_id: "11", order_no: "11" },
        { ol_codice: "11", Sczb_Dj_id: "11", order_no: "11" },
        { ol_codice: "11", Sczb_Dj_id: "11", order_no: "11" },
        { ol_codice: "11", Sczb_Dj_id: "11", order_no: "11" },
        { ol_codice: "11", Sczb_Dj_id: "11", order_no: "11" },
        { ol_codice: "11", Sczb_Dj_id: "11", order_no: "11" },
        { ol_codice: "11", Sczb_Dj_id: "11", order_no: "11" },
        { ol_codice: "11", Sczb_Dj_id: "11", order_no: "11" },
      ],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  methods: {},
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

.el-button--mini,
.el-button--mini.is-round {
  padding: 7px 1px;
}
.button {
  color: #2d6be9;
  background-color: #eaf0fc;
  border-color: #eaf0fc;
  width: 80px;
}
.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 90px;
}
.bac {
  background-color: white;
  margin-top: 1%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.textinput {
  width: 170px;
}
</style>