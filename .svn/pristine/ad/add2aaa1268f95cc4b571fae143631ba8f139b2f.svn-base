<template>
  <el-dialog :visible.sync="dialogTableVisable" width="60%">
    量具条码：
    <el-input
      v-model="ERP_Code"
      placeholder="请输入量具条码"
      style="width: 200px"
      @keyup.enter.native="keyupEn"
    ></el-input>
    <vxe-table
      align="center"
      size="small"
      show-overflow
      highlight-current-row
      highlight-current-column
      resizable
      row-key
      :data="dataList2"
    >
      <vxe-table-column
        title="序号"
        type="seq"
        width="50px"
        fixed="left"
      ></vxe-table-column>
      <vxe-table-column
        title="量具条码"
        field="ERP_Code"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
      <vxe-table-column
        title="量具名称"
        field="ma_desmac"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
      <vxe-table-column
        title="规格"
        field="wl_tool_gg"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
      <vxe-table-column
        title="型号"
        field="wl_tool_xh"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
      <vxe-table-column
        title="检定周期"
        field="checkperiod"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
      <vxe-table-column
        title="上次检定时间"
        field="LASTCHECKDATE"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
      <vxe-table-column
        title="下次检定时间"
        field="NEXTCHECKDATE"
        :show-overflow-tooltip="true"
      >
      </vxe-table-column>
      <vxe-table-column
        fixed="right"
        header-align="center"
        align="center"
        title="删除"
        width="60px"
      >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="primary"
            @click="deleteHandle(scope.row.ID)"
            >删除</el-button
          >
        </template>
      </vxe-table-column>
    </vxe-table>
    <div style="height: 100px"></div>
  </el-dialog>
</template>

<script>
export default {
  name: "LJInfos",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      //检验量具插入
      dataList2: [],
    };
  },
  methods: {
    //处理弹框
    init(laId, osId) {
      // console.log("userInfo:" + JSON.stringify(this.userInfo));
      this.visible = true;
      this.laId = laId;
      this.osId = osId;
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/getCheckModList"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.modList = data.maps;
        }
      });
    },
  },
};
</script>