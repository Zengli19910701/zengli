<template>
  <el-dialog
    :title="'检验模板'"
    :visible.sync="visible"
    width="1020px"
    append-to-body>
    <vxe-table
      align="center"
      size="small"
      show-overflow
      highlight-current-row
      highlight-current-column
      resizable
      row-key
      :loading="dataListLoading"
      :data="modList"
      ref="models"
      @cell-click="getModInfos">
      <vxe-table-column
        title="模板编码"
        field="modelcode"
        align="center"
        :show-overflow-tooltip="true"/>
      <vxe-table-column
        title="模板名称"
        field="modelname"
        align="center"
        :show-overflow-tooltip="true"/>
      <vxe-table-column
        title="图 号"
        field="arcodice"
        align="center"
        :show-overflow-tooltip="true"/>
      <vxe-table-column
        title="工序编码"
        field="opcodice"
        align="center"
        :show-overflow-tooltip="true"/>
      <vxe-table-column
        title="创建人"
        field="creater"
        align="center"
        :show-overflow-tooltip="true"/>
      <vxe-table-column
        title="创建时间"
        field="createtime"
        align="center"
        :show-overflow-tooltip="true"
        min-width="6%"
        :formatter="FormData"/>
    </vxe-table>

    <vxe-table
      align="center"
      size="small"
      show-overflow
      highlight-current-row
      highlight-current-column
      resizable
      row-key
      :loading="dataListLoading"
      :data="modInfoList"
      ref="modelInfos">
      <vxe-table-column
        title="检验类型"
        field="ty"
        align="center"
        :show-overflow-tooltip="true">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.ty == 1" effect="dark">定量</el-tag>
          <el-tag v-if="scope.row.ty == 0" effect="dark">定性</el-tag>
        </template>
      </vxe-table-column>
      <vxe-table-column
        title="检验顺序"
        field="seq"
        align="center"
        :show-overflow-tooltip="true"/>
      <vxe-table-column
        title="检验要求"
        field="requires"
        align="center"
        :show-overflow-tooltip="true"/>
      <vxe-table-column
        title="检验备注"
        field="jybz"
        align="center"
        :show-overflow-tooltip="true"/>
      <vxe-table-column
        title="最大值"
        field="maxval"
        align="center"
        :show-overflow-tooltip="true"
        min-width="4%"/>
      <vxe-table-column
        title="最小值"
        field="minval"
        align="center"
        :show-overflow-tooltip="true"
        min-width="6%"/>
    </vxe-table>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" icon="el-icon-check" @click="choosed()"
        >选择
      </el-button>
      <el-button
        type="primary"
        icon="el-icon-circle-close"
        @click="visible = false"
        >关闭
      </el-button>
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "modellist",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataListLoading: false,
      modList: [],
      modInfoList: [],
      laId: "",
      osId: "",
      selectedId: "",
    };
  },
  methods: {
    //table显示时，格式化时间类型
    FormData({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var dt = new Date(cellValue);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d;
      }
    },

    //处理弹框
    init(laId, osId) {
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

    //点击模板列表，获取详细模板详细
    getModInfos({ row }) {
      this.selectedId = row.id;
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/getCheckModInfoList"),
        method: "get",
        params: this.appHttp.adornParams({
          id: this.selectedId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.modInfoList = data.maps;
        }
      });
    },

    //
    choosed() {
      if (this.selectedId == "" || typeof this.selectedId == "undefined") {
        this.$message.warning("未选择任何模板。");
        this.visible = false;
      } else {
        this.$confirm("操作后不可恢复，是否确认选择该模板？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }).then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("taskOperate/setCheckMod"),
            method: "get",
            params: this.appHttp.adornParams({
              laId: this.laId,
              id: this.selectedId,
              osId: this.osId,
            }),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.$emit("refreshDataList");
              this.$message.success(data.info);
              this.visible = false;
            } else {
              this.$message.error(data.info);
            }
          });
        });
      }
    },

    //JS代码格式化时间类型
    formatData(value) {
      if (value != null && value != "") {
        var dt = new Date(value);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d;
      }
    },
  },
};
</script>
