<template>
  <article class="bac">
    <single-page>
      <div slot="header">
        <el-form :inline="true" :model="formDataList" style="padding-top: 15px">
          <el-form-item label="工号：">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.coDescom"
              placeholder="请输入工号"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-form-item label="批次号：">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.olCodice"
              placeholder="请输入批次号"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-form-item label="零件图号：">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.rcArcodice"
              placeholder="请输入零件图号"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-form-item label="零件名称：">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.arDesart"
              placeholder="请输入零件名称"
            >
            </el-input> </el-form-item
          >&nbsp;
          <el-form-item label="设备：">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.maDesmac"
              placeholder="请输入设备名称"
            >
            </el-input> </el-form-item
          >&nbsp; &nbsp;
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            class="button"
            @click="getDataList()"
            style="padding-top: 8px"
            >查询 </el-button
          >&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp;
          &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp;
          &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp;
          <el-button
            type="primary"
            class="button2"
            size="mini"
            @click="sendHour()"
            >发送补报
          </el-button>
          <!-- <el-button style="weigth" size="small"  type="primary" @click="onSubmit"
            >查询</el-button
          > -->
        </el-form>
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
        :edit-config="{ trigger: 'click', mode: 'row' }"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
      >
        <vxe-table-column type="checkbox" width="60" />
        <vxe-table-column
          title="状态"
          field="laStato"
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
          title="maCodice"
          field="maCodice"
          :visible="false"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号"
          field="coDescom"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="批次号"
          field="olCodice"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="rcArcodice"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="arDesart"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="数量"
          field="laQntprv"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="orderNo"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序名称"
          field="opDesope"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>

        <vxe-table-column
          title="定额工时"
          field="cpRaTime"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备"
          field="maDesmac"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="实际开始时间"
          field="FactStart"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计实际结束时间"
          field="FactEnd"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="可报工时"
          field="kebaogh"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="本次补报"
          field="bubaogh"
          :edit-render="{}"
          :show-overflow-tooltip="true"
        >
          <template #edit="{ row }">
            <vxe-input v-model="row.bubaogh" type="text"></vxe-input>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="补报人"
          field="di_nomina"
          :edit-render="{}"
          :show-overflow-tooltip="true"
        >
          <template #edit="{ row }">
            <vxe-select
              v-model="row.di_nomina"
              clearable
              transfer
              type="text"
              size="mini"
            >
              <vxe-option
                v-for="item in row.maCodicemap"
                :key="item.di_coddip"
                :label="item.di_nomina"
                :value="item.di_nomina"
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
      dataList: [],
      option: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      //勾选传到后台的数据
      paramss: [],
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
  methods: {
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramss.push(val.records[i]);
      }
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
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.formDataList.user = this.userInfo.user.userName;
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/hourFill"),
        method: "get",
        params: this.appHttp.adornParams({
          fsearchModel: json,
          userName: this.userInfo.user.userName,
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

    sendHour() {
      //console.log("123456paramss" + JSON.stringify(this.paramss));
      // this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.paramss.length == 0) {
        alert("请选择要补报的信息");
        return;
      }
      console.log("123456paramss" + JSON.stringify(this.paramss));
      for (var p in this.paramss) {
        if (
          this.paramss[p].bubaogh === "" ||
          this.paramss[p].bubaogh === null ||
          this.paramss[p].bubaogh === "0" ||
          this.paramss[p].bubaogh > this.paramss[p].kebaogh
        ) {
          // console.log("111");
          alert("补报工时填写有误！");
          return;
        }
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/hourFill/sendHour"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss: JSON.stringify(this.paramss),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          alert(data.info);
        }
      });
    },
  },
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