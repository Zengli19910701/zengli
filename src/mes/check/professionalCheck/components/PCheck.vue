<template>
  <article>
    <div style="height: 20px"></div>
    <add-first-check  ref="addFirstCheck"  @refreshDataList="getInfo"></add-first-check>
    <single-page>
      <div slot="header">
        <el-form :inline="true" :model="form">
          <div style="display: flex;">
            <div style="text-align: left;flex: 1;">
              <el-form-item>
                <el-button size="mini" type="primary" @click="insRow()">新增检验要求
                </el-button>
              </el-form-item>
              <el-form-item>
                <el-button size="mini" type="primary" @click="delInfo()">删除
                </el-button>
              </el-form-item>
            </div>
            <div style="text-align: right;">
              <el-form-item>
                <el-button size="mini"  type="primary" @click="saveInfo()" style="margin-right: 15px;">保存
                </el-button>
              </el-form-item>
            </div>
          </div>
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
          :checkbox-config="{trigger:'row'}"
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
          :edit-config="{ trigger: 'click', mode: 'row' }"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle">
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left">
        </vxe-table-column>
        <vxe-table-column
            title="序号"
            type="seq"
            width="50px"
            fixed="left">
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
              title="检验要求备注"
              field="jybz"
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
                    v-for="item in option2"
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
                effect="dark">合格
                </el-tag>
              <el-tag
                v-else-if="scope.row.selfstatus === '不合格'"
                type="warning"
                effect="dark">不合格
                </el-tag>
            </template>
          </vxe-table-column>
        </vxe-colgroup>
        <vxe-colgroup title="专检结果">
          <vxe-table-column
            title="专检测量值"
            field="val"
            :edit-render="{}"
            :show-overflow-tooltip="true">
            <template #edit="{ row }">
              <vxe-input v-model="row.val" type="number"></vxe-input>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="专检结果备注"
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
            title="专检结果"
            field="status"
            :show-overflow-tooltip="true">
            <template slot-scope="scope">
              <el-tag
                v-if="scope.row.status === '合格'"
                type="success"
                effect="dark">合格
              </el-tag>
              <el-tag
                v-else-if="scope.row.status === '不合格'"
                type="warning"
                effect="dark">不合格
                </el-tag>
            </template>
          </vxe-table-column>
        </vxe-colgroup>
        </vxe-table>
        <div style="height: 10px;">
        </div>
        <div>
          <el-form :inline="true" :model="form">
            <div style="text-align: right;">
              <el-form-item label="炉批号">
                <el-input
                  v-model="pici"
                  style="width: 160px"
                  size="small">
                </el-input>
              </el-form-item>
              <el-form-item>
                <el-button size="mini" type="primary" @click="dialogTable">检验量具插入
                </el-button>
              </el-form-item>
            </div>
          </el-form>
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
              <vxe-table-column
                title="序号"
                type="seq"
                width="50px"
                fixed="left">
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
                    @click="deleteHandle(scope.row.id)">删除
                  </el-button>
                </template>
              </vxe-table-column>
            </vxe-table>
            <div style="height: 100px">
            </div>
          </el-dialog>
        </div>
      </div>
    </single-page>
  </article>
</template>

<script>
import Utils from '@/utils.js';
import AddFirstCheck from "./addFirstCheck";
export default {
  name: "ProblemManageZJHand",
  inject: ['reload','closeCurrentTab'],
  data() {
    return {
      ErpCode:'',
      laId: '',
      pici:'',
      form: {
        requires: '',
        checkResult: '',
        resultStatus: '',
      },
      //弹框于否
      dialogTableVisable: false,
      //符号下拉框
      option2: [],
      List: [
        { label: "合格", value: "合格" },
        { label: "不合格", value: "不合格" },
      ],
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      //删除id集合
      dataListSelectionslpid: [],
      dataListLoading: true,
      dataList: [],
      dataList2:[],
      paramss: [],
    };
  },
  components: {AddFirstCheck},

  watch: {},

  created() {},

  mounted() {
    this.laId = this.$route.query.laId;
    this.osId = this.$route.query.osId;
    this.getInfo();
  },

  methods: {
    getInfo() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/pcheck"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
          osId: this.osId
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.dataList = data.info.maps;
          this.pici = data.info.pici;
          this.option2 = data.info.lable;
        }
        this.dataListLoading = false;
      });
    },
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss=[];
      for (let i = 0; i < val.records.length; i++) {
        this.paramss.push(val.records[i]);
      }
    },

    insRow() {
      this.$nextTick(() => {
        this.$refs.addFirstCheck.init(this.laId, this.osId);
      });
      // this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      // this.appHttp({
      //   url: this.appHttp.adornAppUrl("/checkInfo/checkTJ"),
      //   method: "get",
      //   params: this.appHttp.adornParams({
      //     laId: this.laId,
      //     osId: this.osId,
      //     userName: this.userInfo.user.userName,
      //     requires: this.form.requires,
      //     checkResult: this.form.checkResult,
      //     resultStatus: this.form.resultStatus,
      //   }),
      // }).then(({ data }) => {
      //   if (data && data.code === 40000) {
      //     alert(data.info)
      //     this.getInfo();
      //   }else{
      //     alert("添加失败！")
      //   }
      // });
    },

    delInfo() {
      if (this.paramss.length === 0) {
        this.$message.warning("请选择删除数据!");
        return;
      }
      for (var p in this.paramss) {
        if (this.paramss[p].resource === '0') {
            this.$message.warning("无法删除工艺指定检验数据!");
            return;
          }
        if(this.paramss[p].selfstatus != null || this.paramss[p].selfstatus != undefined){
          this.$message.warning("无法删除已自检数据!");
            return;
        }
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/checkSC"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss: JSON.stringify(this.paramss),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getInfo();
          this.$message.success("删除成功！");
        }else{
          this.$message.error("删除失败！");
        }
      });
    },

    saveInfo() {
      if (this.dataList.length === 0) {
        this.$message.warning("请选择数据！");
        return;
      }
      for (var p in this.dataList) {
        if (this.dataList[p].ty == 1) {
          if (
            this.dataList[p].val === "" || this.dataList[p].val === null  || this.dataList[p].val === undefined
          ) {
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
            if (
            this.dataList[p].status === "" || this.dataList[p].status === null || this.dataList[p].status === undefined
            ) {
              this.$message.warning("检验项为定量测量，请填写测量值！");
              return;
            }
          }
        } else if (this.dataList[p].ty === 0) {
          if (this.dataList[p].aaa == 0) {
            this.dataList[p].status = "合格";
          } else if (this.dataList[p].aaa === 1) {
            this.dataList[p].status = "不合格";
          }
          if (
            this.dataList[p].status === "" || this.dataList[p].status === null || this.dataList[p].status === undefined
          ) {
            this.$message.warning("检验项为定性测量，请填写检验结果!");
            return;
          }
        }
        
      }
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/saveInfozj"),
        method: "get",
        params: this.appHttp.adornParams({
          'paramss': JSON.stringify(this.dataList),
          'userId': this.userInfo.user.userName,
          'pici':this.pici
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          Utils.$emit('demo');
          this.removeTabHandle();
        }
      });
    },

    removeTabHandle(){
      this.closeCurrentTab()
    },
 
    valuew({ row }) {
      if (row.aaa === "合格") {
        row.status = "合格";
      } else if (row.aaa === "不合格") {
        row.status = "不合格";
      }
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
  },
};
</script>
<style  scoped>
</style>





