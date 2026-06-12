<template>
  <article>
    <div style="height: 20px"></div>
    <single-page>
      <div slot="header">
        <el-form :inline="true" :model="form">
          <el-form-item label="检验要求">
            <el-input
              v-model="form.JY_Info"
              style="width: 160px"
              size="small"
            ></el-input>
          </el-form-item>
          <el-form-item label="检验结果">
            <el-input
              v-model="form.checkResult"
              style="width: 160px"
              size="small"
            ></el-input>
          </el-form-item>
          <el-form-item label="">
            <el-select
              v-model="form.resultStatus"
              style="width: 160px"
              size="small"
            >
              <el-option value="合格">合格</el-option>
              <el-option value="不合格">不合格</el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="炉批号">
            <el-input
              v-model="form.pici"
              style="width: 160px"
              size="small"
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button
              size="mini"
              type="primary"
              @click="insRow()"
              :disabled="this.laStatus >= 30"
              >新增</el-button
            >
          </el-form-item>
          <el-form-item>
            <el-button
              size="mini"
              type="primary"
              @click="delInfo()"
              :disabled="this.laStatus >= 30"
              >删除</el-button
            >
          </el-form-item>
          <el-form-item>
            <el-button
              size="mini"
              type="primary"
              @click="saveInfo()"
              :disabled="this.laStatus >= 30"
              >保存</el-button
            >
          </el-form-item>
          <el-form-item>
            <el-button
              size="mini"
              type="primary"
              :disabled="disabled || this.laStatus >= 30"
              @click="lastCheck()"
              >提交首检</el-button
            >
          </el-form-item>
        </el-form>
      </div>
      <div slot="body">
        <vxe-table
          slot="body"
          align="center"
          size="small"
          style="width: 100%"
          show-overflow
          :print-config="{}"
          :export-config="{}"
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
          :edit-config="{ trigger: 'click', mode: 'row' }"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
        >
          <vxe-table-column
            type="checkbox"
            field="checkbox"
            width="50"
            fixed="left"
          ></vxe-table-column>
          <vxe-table-column
            title="序号"
            type="seq"
            width="50px"
            fixed="left"
          ></vxe-table-column>
          <vxe-table-column
            title="工序/工步"
            field="c_la_codseq"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="检验要求"
            field="JY_Info"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="工人首检测量值"
            field="fcs_Info"
            :edit-render="{}"
            :show-overflow-tooltip="true"
          >
            <template #edit="{ row }">
              <vxe-input v-model="row.fcs_Info" type="text"></vxe-input>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="工人备注/结果"
            field="fcs_Result"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            width="100px"
            title="是否合格"
            field="aaa"
            :edit-render="{}"
            :show-overflow-tooltip="true"
          >
            <template #edit="{ row }">
              <vxe-select
                v-model="row.aaa"
                type="text"
                :options="List"
                @change="valuew({ row })"
                clearable
                transfer
                size="mini"
              >
              </vxe-select>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="检验员首检测量值"
            field="ccs_Info"
            :edit-render="{}"
            :show-overflow-tooltip="true"
          >
            <template #edit="{ row }">
              <vxe-input v-model="row.fcs_Info" type="text"></vxe-input>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="检验员备注/结果"
            field="ccs_Result"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-colum type="checkbox" width="50"> </vxe-table-colum>
          <vxe-table-column
            title="是否合格"
            field="ccs_status"
            :show-overflow-tooltip="true"
          >
            <template slot-scope="scope">
              <el-tag
                v-if="scope.row.fcs_status === '合格'"
                type="success"
                effect="dark"
                >合格</el-tag
              >
              <el-tag
                v-else-if="scope.row.fcs_status === '不合格'"
                type="warning"
                effect="dark"
                >不合格</el-tag
              >
            </template>
          </vxe-table-column>
        </vxe-table>
      </div>
    </single-page>
  </article>
</template>

<script>
export default {
  name: "firstCheck",
  inject: ["reload"],
  data() {
    return {
      //提交首检按钮
      disabled: true,
      //查状态做判断用
      laStatus: "",
      value: "",
      laId: "",
      os_id: "",
      form: {
        JY_Info: "",
        checkResult: "",
        resultStatus: "",
        pici: "",
      },
      option1: [],
      option2: [],
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      dataListSelectionslpid: [],
      dataListLoading: true,
      dataList: [],
      List: [
        { label: "合格", value: "0" },
        { label: "不合格", value: "1" },
      ],
      //勾选的所有数据集合
      paramss: [],
    };
  },
  components: {},

  watch: {},

  created() {},
  mounted() {
    this.laId = this.$route.query.laId;
    this.os_id = this.$route.query.os_id;
    console.log(this.laId + "!!!" + this.os_id);
    this.getInfo();
  },

  methods: {
    getInfo() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/seleSJ"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          os_id: this.os_id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("dataList:" + JSON.stringify(this.dataList));
          this.dataList = data.info.maps;
          this.form.pici = data.info.pici;
          this.option2 = data.info.sql;
          this.laStatus = data.info.laStatus;
        }
        this.dataListLoading = false;
      });
    },
    // 表格checkBox多选
    selectionChangeHandle(val) {
      console.log(val.records);
      this.paramss = [];
      this.dataListSelectionslpid = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionslpid.push(val.records[i].lp_Id);
        this.paramss.push(val.records[i]);
      }
    },
    insRow() {
      console.log("111");
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/checkTJ"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          os_id: this.os_id,
          userName: this.userInfo.user.userName,
          JY_Info: this.form.JY_Info,
          checkResult: this.form.checkResult,
          resultStatus: this.form.resultStatus,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getInfo();
        }
      });
    },
    delInfo() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/checkSC"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          os_id: this.os_id,
          lpId: JSON.stringify(this.dataListSelectionslpid),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getInfo();
          alert(data.info);
        }
      });
    },
    saveInfo() {
      if (this.paramss.length === 0) {
        alert("请添加数据！");
        return;
      }
      for (var p in this.paramss) {
        if (this.paramss[p].SFTG == 1) {
          if (
            this.paramss[p].fcs_Info === "" ||
            this.paramss[p].fcs_Info === null
          ) {
            alert("请将数据填写完整！");
            return;
          } else {
            if (
              this.paramss[p].fcs_Info > this.paramss[p].JY_Info_min &&
              this.paramss[p].fcs_Info < this.paramss[p].JY_Info_max
            ) {
              this.paramss[p].fcs_status = "合格";
            } else {
              this.paramss[p].fcs_status = "不合格";
            }
          }
        } else if (this.paramss[p].SFTG == 0) {
          if (this.paramss[p].aaa === "0") {
            this.paramss[p].fcs_status = "合格";
          } else if (this.paramss[p].aaa === "1") {
            this.paramss[p].fcs_status = "不合格";
          }
        }
      }
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/laStatus"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          os_id: this.os_id,
          lpId: JSON.stringify(this.dataListSelectionslpid),
        }),
      }).then(({ data }) => {
        if (data.info == "30" && data.code === 40000) {
          alert("数据已提交，无法修改!");
        } else {
          if (this.pici == "") {
            alert("炉批号不能为空!");
          } else {
            this.appHttp({
              url: this.appHttp.adornAppUrl("/OperatorProblem/saveInfo"),
              method: "get",
              params: this.appHttp.adornParams({
                laId: this.laId,
                os_id: this.os_id,
                userName: this.userInfo.user.userName,
                paramss: JSON.stringify(this.paramss),
              }),
            }).then(({ data }) => {
              if (data && data.code === 40000) {
                this.getInfo();
                Utils.$emit("demo");
                alert(data.info);
              }
            });
          }
        }
      });
      this.disabled = false;
    },
    lastCheck() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/OperatorProblem/lastCheck"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          os_id: this.os_id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getInfo();
          alert(data.info);
        }
      });
    },
    valuew({ row }) {
      console.log("2121");
      if (row.aaa === "0") {
        row.fcs_status = "合格";
      } else if (row.aaa === "1") {
        row.fcs_status = "不合格";
      }
    },
  },
};
</script>
<style  scoped>
.el-button--mini,
.el-button--mini.is-round {
  padding: 7px 1px;
}
</style>


