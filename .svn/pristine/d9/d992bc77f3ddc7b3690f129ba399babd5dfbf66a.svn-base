<template>
  <article>
    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" :model="formDataList" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="工号名称">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.coDescom"
                  placeholder="输入工号名称"
                  @keyup.enter.native="getDataList"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="批次号">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.olCodice"
                  placeholder="输入批次号"
                  @keyup.enter.native="getDataList"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件图号">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.rcArcodice"
                  placeholder="输入零件图号"
                  @keyup.enter.native="getDataList"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.arDesart"
                  placeholder="输入零件名称"
                  @keyup.enter.native="getDataList"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="设备名称">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.maDesmac"
                  placeholder="输入设备名称"
                  @keyup.enter.native="getDataList"
                >
                </el-input>
              </el-form-item>
              <el-button
                type="primary"
                icon="el-icon-search"
                round
                @click="getDataList()"
                :disabled="ti === '1'"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-bottom: 6px;
                  margin-left: 40px;
                "
                >查 询
              </el-button>

              <el-button
                round
                plain
                type="primary"
                style="margin-left: 25px"
                :disabled="ti === '1'"
                @click="exportAll()"
                >导出所有数据
              </el-button>
              <el-button
                round
                plain
                type="primary"
                @click="sendHour()"
                :disabled="ti === '1'"
                >发送补报
              </el-button>
            </div>
          </div>
        </el-form>
        <br />
      </div>
      <vxe-table
        slot="body"
        align="center"
        size="mini"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :cell-style="cellStyle"
        :loading="dataListLoading"
        :data="dataList"
        border
        ref="pgTable"
        :edit-config="{ trigger: 'click', mode: 'row' }"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
      >
        <vxe-table-column type="checkbox" width="50" />
        <vxe-table-column
          title="状态"
          field="laStato"
          min-width="4%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="laId"
          field="laId"
          :visible="false"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="fbgxzgs"
          field="fbgxzgs"
          :visible="false"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="maCodice"
          field="maCodice"
          :visible="false"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="coDescom"
          min-width="8%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="rcArcodice"
          min-width="12%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="arDesart"
          min-width="8%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          min-width="6%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序名称"
          field="opDesope"
          min-width="7%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备"
          field="maDesmac"
          min-width="10%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="批次号"
          field="olCodice"
          min-width="6%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>

        <vxe-table-column
          title="数量"
          field="laQntprv"
          min-width="4%"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>

        <vxe-table-column
          title="定额工时"
          field="cpRaTime"
          min-width="4%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="实际开始时间"
          field="FactStart"
          min-width="6%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计实际结束时间"
          field="FactEnd"
          min-width="6%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="可报工时"
          field="kebaogh"
          min-width="4%"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="本次补报"
          field="bubaogh"
          header-align="center"
          min-width="5%"
          :edit-render="{}"
          :show-overflow-tooltip="true"
        >
          <template #edit="{ row }">
            <vxe-input v-model="row.bubaogh" type="text"></vxe-input>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="补报人"
          header-align="center"
          field="bbr"
          min-width="5%"
          :edit-render="{}"
          :show-overflow-tooltip="true"
        >
          <template #edit="{ row }">
            <vxe-select
              v-model="row.bbr"
              clearable
              transfer
              filterable
              type="text"
              size="mini"
            >
              <vxe-option
                v-for="item in row.maCodicemap"
                :key="item.DI_CODDIP"
                :label="item.DI_NOMINA"
                :value="item.DI_CODDIP"
              >
              </vxe-option>
            </vxe-select>
          </template>
        </vxe-table-column>
      </vxe-table>
    </single-page>
  </article>
</template>

<script>
export default {
  name: "hourFill",
  data() {
    return {
      formDataList: {
        coDescom: "",
        olCodice: "",
        rcArcodice: "",
        arDesart: "",
        maDesmac: "",
      },
      ti: "0",
      dataList: [],
      option: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      //勾选传到后台的数据
      paramss: [],
      paramsslaid: "",
      paramsstime: "",
      paramssman: "",
      // current: 1,
      // size: 10,
      // total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  created() {
    //this.getDataList();
  },
  methods: {
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      this.paramsslaid = [];
      this.paramsstime = [];
      this.paramssman = [];
      for (let i = 0; i < val.records.length; i++) {
        // this.paramss.push(val.records[i]);
        this.paramsslaid.push(val.records[i].laId);
        this.paramsstime.push(val.records[i].bubaogh);
        this.paramssman.push(val.records[i].bbr);
      }
      this.paramss = val.records;
    },
    cellStyle({ row, rowIndex, column, columnIndex }) {
      if (columnIndex === 1) {
        if (row.laStato === "加工开始") {
          return {
            color: "Gold",
          };
        }
        if (row.laStato === "已派工") {
          return {
            color: "green",
          };
        }
        if (row.laStato === "已领取") {
          return {
            color: "Plum",
          };
        }
        if (row.laStato === "暂停") {
          return {
            color: "Snow3",
          };
        }
        if (row.laStato === "提交首检") {
          return {
            color: "Peru",
          };
        }
        if (row.laStato === "首检不通过") {
          return {
            color: "Purple",
          };
        }
        if (row.laStato === "提交专检") {
          return {
            color: "Magenta",
          };
        }
        if (row.laStato === "正在专检") {
          return {
            color: "Snow4",
          };
        }
        if (row.laStato === "任务完成") {
          return {
            color: "ForesGreen",
          };
        }
      }
    },

    getDataList() {
      //this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //this.formDataList.user = this.userInfo.user.userName;
      this.dataList = [];
      this.dataListLoading = true;
      this.formDataList.coDescom = this.formDataList.coDescom.replace(
        /\s*/g,
        ""
      );
      this.formDataList.olCodice = this.formDataList.olCodice.replace(
        /\s*/g,
        ""
      );
      this.formDataList.rcArcodice = this.formDataList.rcArcodice.replace(
        /\s*/g,
        ""
      );
      this.formDataList.maDesmac = this.formDataList.maDesmac.replace(
        /\s*/g,
        ""
      );
      this.formDataList.arDesart = this.formDataList.arDesart.replace(
        /\s*/g,
        ""
      );
      var json = JSON.stringify(this.formDataList);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/hourFill"),
        method: "get",
        params: this.appHttp.adornParams({
          fsearchModel: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList = data.map.allInfoList;
            console.log("this.dataList:" + JSON.stringify(this.dataList));
          } else {
            this.dataList = [];
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },

    //获取文件名称
    getFilename() {
      var dt = new Date();
      var y = dt.getFullYear();
      var m = dt.getMonth() + 1;
      var d = dt.getDate();
      var hh = dt.getHours();
      var mm = dt.getMinutes();
      var ss = dt.getSeconds();
      if (m < 10) m = "0" + m;
      if (d < 10) d = "0" + d;
      this.filename = "工时补报" + y + m + d + hh + mm + ss;
    },

    //导出所有数据
    exportAll() {
      if (this.total > 8000) {
        var msg = "导出数据量超过8000，请联系管理员处理!";
        this.$message.warning(msg);
        return;
      }
      this.ti = "1";
      this.getFilename();
      this.dataListLoading = true;
      this.btnabled = true;
      this.formDataList.coDescom = this.formDataList.coDescom.replace(
        /\s*/g,
        ""
      );
      this.formDataList.olCodice = this.formDataList.olCodice.replace(
        /\s*/g,
        ""
      );
      this.formDataList.rcArcodice = this.formDataList.rcArcodice.replace(
        /\s*/g,
        ""
      );
      this.formDataList.arDesart = this.formDataList.arDesart.replace(
        /\s*/g,
        ""
      );
      this.formDataList.maDesmac = this.formDataList.maDesmac.replace(
        /\s*/g,
        ""
      );
      var searchjson = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //获取派工任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/hourFill/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          search: searchjson,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined && data.page.length > 0) {
            // this.dataList = data.page.records;
            // this.total = data.page.total;
            //导出到Excel
            const list = data.page;
            this.$refs.pgTable.exportData({
              //默认勾选源
              filename: this.filename,
              //是否显示头部
              isHeader: true,
              //是否显示尾部
              isFooter: true,
              //原数据是否显示，有则不渲染表格，无则渲染表格
              original: false,
              type: "xml",
              data: list,
              isMerge: true,
              message: true,
            });
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.btnabled = false;
        this.dataListLoading = false;
        this.ti = "0";
      });
    },

    sendHour() {
      //console.log("123456paramss" + JSON.stringify(this.paramss));
      if (this.paramss.length == 0) {
        alert("请选择要补报的信息");
        return;
      }
      //console.log("123456paramss" + JSON.stringify(this.paramss));
      // for (var p in this.paramss) {
      //   if (
      //     this.paramss[p].bubaogh === "" ||
      //     this.paramss[p].bubaogh === null ||
      //     this.paramss[p].bubaogh === "0" ||
      //     this.paramss[p].bubaogh > this.paramss[p].kebaogh
      //   ) {
      //     // console.log("111");
      //     alert("补报工时填写有误！");
      //     return;
      //   }
      //   if (this.paramss[p].bbr === "" || this.paramss[p].bbr === null) {
      //     alert("补报人为空！");
      //     return;
      //   }
      // }
      this.ti = "1";
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/hourFill/sendHour"),
        method: "get",
        params: this.appHttp.adornParams({
          paramsslaid: JSON.stringify(this.paramsslaid),
          paramsstime: JSON.stringify(this.paramsstime),
          paramssman: JSON.stringify(this.paramssman),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
        this.getDataList();
        // this.paramss = [];
        // this.dataListLoading = false;
        this.ti = "0";
      });
      this.paramss = [];
      this.paramsslaid = [];
      this.paramsstime = [];
      this.paramssman = [];
    },
  },
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}
</style>