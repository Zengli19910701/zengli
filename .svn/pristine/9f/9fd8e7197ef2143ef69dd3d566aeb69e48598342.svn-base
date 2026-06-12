<template>
  <article>
    <single-page>
      <div slot="header">
        <div style="margin-top: 10px;">
          <el-form :inline="true">
            <el-form-item label="工号:">
              <el-input
                v-model="projectName"
                readonly="true">
              </el-input>
            </el-form-item>
            <el-form-item label="零件图号:">
              <el-input
                v-model="arCodice"
                readonly="true">
              </el-input>
            </el-form-item>
            <el-form-item label="零件名称:">
              <el-input
                v-model="arDesart"
                readonly="true">
              </el-input>
            </el-form-item>
            <el-form-item label="工序号/工序名称：">
              <el-input
                v-model="laCodseq"
                readonly="true">
              </el-input>
            </el-form-item>
            <el-form-item label="单件号：">
              <el-input
                v-model="singleNo"
                readonly="true">
              </el-input>
            </el-form-item>
            
          </el-form>
          <el-form :inline="true" :model="form">
            <!-- <el-form-item label="炉批号">
              <el-input
                v-model="form.pici"
                style="width: 160px"
                size="small">
              </el-input>
            </el-form-item> -->
            <el-form-item>
              <el-button size="mini" type="primary" @click="dialogTable"
                >检验量具插入</el-button>
            </el-form-item>
            <el-form-item>
              <el-button size="mini" type="primary" @click="saveInfo()"
                >保存</el-button>
            </el-form-item>
            <el-form-item>
              <el-button
                size="mini"
                type="primary"
                @click="GO()"
                :disabled="disabled"
                >通过</el-button>
            </el-form-item>
            <el-form-item>
              <el-button
                size="mini"
                type="primary"
                @click="NOGO()"
                :disabled="disabled"
                >不通过</el-button>
            </el-form-item>
          </el-form>
        </div>
        <el-dialog :visible.sync="dialogTableVisable" width="60%">
          量具条码：
          <el-input
            v-model="ErpCode"
            placeholder="请输入量具条码"
            style="width: 200px"
            @keyup.enter.native="keyupEn">
          </el-input>
          <vxe-table
            align="center"
            size="small"
            show-overflow
            highlight-current-row
            highlight-current-column
            resizable
            row-key
            :data="dataList2">
            <vxe-table-column title="序号" type="seq" width="50px" fixed="left">
            </vxe-table-column>
            <vxe-table-column
              title="量具条码"
              field="checkmcode"
              :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
              title="量具名称"
              field="madesmac"
              :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
              title="规格"
              field="gg"
              :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
              title="型号"
              field="xh"
              :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
              title="检定周期"
              field="checkperiod"
              :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
              title="上次检定时间"
              field="lastcheckdate"
              :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
              title="下次检定时间"
              field="nextcheckdate"
              :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              title="删除"
              width="70px">
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="primary"
                  @click="deleteHandle(scope.row.id)"
                  >删除
                </el-button>
              </template>
            </vxe-table-column>
          </vxe-table>
          <div style="height: 100px"></div>
        </el-dialog>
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
          @checkbox-all="selectionChangeHandle">
          <vxe-table-column title="序号" type="seq" width="50px" fixed="left">
          </vxe-table-column>
          <vxe-table-column
            title="工序/工步"
            field="laCodseq"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-colgroup title="检验要求">
            <vxe-table-column
            title="检验性质"
            field="ty"
            :show-overflow-tooltip="true">
            <template slot-scope="scope">
              <label v-if="scope.row.ty == 1">定量</label>
              <label v-if="scope.row.ty == 0">定性</label>
            </template>
          </vxe-table-column>
            <vxe-table-column
            title="检验内容"
            field="requires"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="符号"
            field="symbol"
            :edit-render="{}"
            :show-overflow-tooltip="true">
            <template #edit="{ row }">
              <vxe-select v-model="row.symbol" clearable transfer size="mini">
                <vxe-option
                  v-for="item in optionSymbol"
                  :key="item.value"
                  :label="item.label"
                  :value="item.label">
                </vxe-option>
              </vxe-select>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="最大值"
            field="maxval"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="最小值"
            field="minval"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          </vxe-colgroup>
          <vxe-colgroup title="自检结果">
            <vxe-table-column
            title="自检测量值"
            field="selfval"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="自检备注"
            field="selfrst"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="自检结果"
            field="selfstatus"
            :show-overflow-tooltip="true">
            <template slot-scope="scope"> 
              <el-tag
                v-if="scope.row.selfstatus === '合格'"
                type="success"
                effect="dark"
                >合格</el-tag>
              <el-tag
                v-else-if="scope.row.selfstatus === '不合格'"
                type="warning"
                effect="dark"
                >不合格</el-tag>
            </template>
          </vxe-table-column>
          </vxe-colgroup>
          <vxe-colgroup title="首检结果">
            <vxe-table-column
            title="首检测量值"
            field="val"
            :edit-render="{}"
            :show-overflow-tooltip="true">
            <template #edit="{ row }">
              <vxe-input v-model="row.val" type="number"></vxe-input>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="首检备注"
            field="result"
            :edit-render="{}"
            :show-overflow-tooltip="true">
            <template #edit="{ row }">
              <vxe-input v-model="row.result" type="text"></vxe-input>
            </template>
          </vxe-table-column>
          <vxe-table-column
            width="100px"
            title="合格"
            field="aaa"
            :edit-render="{}"
            :show-overflow-tooltip="true">
            <template #edit="{ row }">
              <vxe-select
                v-model="row.aaa"
                type="text"
                :options="List"
                @change="valuew({ row })"
                clearable
                transfer
                size="mini">
              </vxe-select>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="首检结果"
            field="status"
            :show-overflow-tooltip="true">
            <template slot-scope="scope">
              <el-tag
                v-if="scope.row.status === '合格'"
                type="success"
                effect="dark"
                >合格</el-tag>
              <el-tag
                v-else-if="scope.row.status === '不合格'"
                type="warning"
                effect="dark"
                >不合格</el-tag>
            </template>
          </vxe-table-column>
          </vxe-colgroup>
        </vxe-table>
      </div>
    </single-page>
  </article>
</template>

<script>
import Utils from "@/utils.js";

export default {
  name: "FastCheckInfo",
  inject: ["reload", "closeCurrentTab"],
  data() {
    return {
      url: "http://localhost:8081/technology/image/技术管理岗位1440×900",
      //弹框与否
      dialogTableVisable: false,
      //提交首检按钮
      disabled: true,
      //量具参数
      ErpCode: "",
      value: "",
      laId: "",
      osId: "",
      psId: "",
      projectName: '',
      arCodice: '',
      arDesart: '',
      laCodseq: '',
      singleNo: '',
      form: {
        JY_Info: "",
        checkResult: "",
        resultStatus: "",
        pici: "",
      },
      option1: [],
      optionSymbol: [],
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      dataListSelectionslpid: [],
      dataListLoading: true,
      dataList: [],
      dataList2: [],
      List: [
        { label: "合格", value: "合格" },
        { label: "不合格", value: "不合格" },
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
    this.osId = this.$route.query.osId;
    this.psId = this.$route.query.psId;
    this.projectName = this.$route.query.projectName;
    this.arCodice = this.$route.query.arCodice;
    this.arDesart = this.$route.query.arDesart;
    this.laCodseq = this.$route.query.laCodseq;
    this.singleNo = this.$route.query.singleNo;
    this.getInfo();
  },

  methods: {
    getInfo() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/queryFirstCheckInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          osId: this.osId,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.maps;
            // this.form.pici = data.map.pici;
            this.optionSymbol = data.page.lable;
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      // this.paramss=[];
      // this.dataListSelectionslpid = [];
      // for (let i = 0; i < val.records.length; i++) {
      //   this.dataListSelectionslpid.push(val.records[i].lp_Id);
      //   this.paramss.push(val.records[i]);
      // }
    },
    saveInfo() {
      if (this.dataList.length === 0) {
        this.$message.warning("暂无数据保存！");
        return;
      }
      for (var p in this.dataList) {
        if (this.dataList[p].ty === 1) {
          if (this.dataList[p].val === "" || this.dataList[p].val === null || this.dataList[p].val === undefined) {
            this.$message.warning("检验项为定量测量，请填写测量值！");
            return;
          } else {
            if (
              this.dataList[p].val >= this.dataList[p].minval &&
              this.dataList[p].val <= this.dataList[p].maxval
            ) {
              this.dataList[p].status = "合格";
            } else {
              this.dataList[p].status = "不合格";
            }
          }
        } else if (this.dataList[p].ty === 0) {
          if (
            (this.dataList[p].aaa == "" || this.dataList[p].aaa == undefined) &&
            (this.dataList[p].status == "" ||
              this.dataList[p].status == undefined)
          ) {
            this.$message.warning("检验项为定性测量，请填写检验结果！");
            return;
          } else {
            if (this.dataList[p].aaa === "合格") {
              this.dataList[p].status = "合格";
            } else if (this.dataList[p].aaa === "不合格") {
              this.dataList[p].status = "不合格";
            }
          }
        }
      }
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/firstSave"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          osId: this.osId,
          userName: this.userInfo.user.userName,
          dataList: JSON.stringify(this.dataList),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getInfo();
        } else {
          this.$message.error("保存失败！");
        }
      });
      this.disabled = false;
    },
    GO() {
      //校验单件是否检验合格
      for (var p in this.dataList) {
        if (this.dataList[p].status === "" || this.dataList[p].status === null || this.dataList[p].status === undefined) {
            this.$message.warning("请填首检结果!");
            return;
          }else if(this.dataList[p].status == '不合格'){
            this.$message.warning("首检不合格，无法通过!");
            return;
          }
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/interface"),
        method: "get",
        params: this.appHttp.adornParams({
          osId: this.osId,
          laId: this.laId,
          psId: this.psId,
          userName: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          Utils.$emit("demo");
          this.closeCurrentTab();
        } else {
          this.$message.error("操作失败！");
        }
      });
    },
    NOGO() {
      //校验是否村在不合格检验项目
      var pass = false;
      for (var p in this.dataList) {
        if (this.dataList[p].status === "" || this.dataList[p].status === null || this.dataList[p].status === undefined) {
            this.$message.warning("请填首检结果!");
            return;
          }else if(this.dataList[p].status == '不合格'){
            pass = true;
          }
      }
      if(pass == false){
        this.$message.warning("检验项结果均为合格，无法进行不通过处理!");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/nogo"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          osId: this.osId,
          psId: this.psId,
          userName: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          Utils.$emit("demo");
        } else {
          this.$message.error("操作失败！");
        }
      });
    },
    dialogTable() {
      this.dialogTableVisable = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/getCheckMachineList"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          osId: this.osId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.dataList2 = data.info;
          this.ErpCode = "";
        }
      });
    },

    keyupEn() {
      if (this.ErpCode === "") {
        this.$message.warning("请填写量具编号！");
        return;
      }
      this.dialogTableVisable = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/saveCheckMachine"),
        method: "get",
        params: this.appHttp.adornParams({
          ErpCode: this.ErpCode,
          laId: this.laId,
          osId: this.osId,
          userName: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message({
            message: "新增成功！",
            type: "success",
          });
          this.dialogTable();
        }
      });
    },
    deleteHandle(id) {
      if (confirm("确定要删除这条数据吗！")) {
        this.visible = false;
        this.appHttp({
          url: this.appHttp.adornAppUrl("/checkInfo/deleteCM"),
          method: "get",
          params: this.appHttp.adornParams({
            id: id,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.$message({
              message: "删除成功！",
              type: "success",
            });
            this.dialogTable();
          }
        });
      }
    },
    valuew({ row }) {
      if (row.aaa === "合格") {
        row.status = "合格";
      } else if (row.aaa === "不合格") {
        row.status = "不合格";
      }
    },
  },
};
</script>
<style  scoped>
</style>


