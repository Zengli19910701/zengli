<template>
  <article class="bac">
    <div style="height: 20px"></div>
    <single-page>
      <div slot="header">
        <el-row>
          <el-form :model="dataForm1" label-width="80px">
            <el-col :span="8">
              <el-form-item label="单件条码:" prop="ERP_Code">
                <el-input
                  clearable
                  v-model="dataForm1.ERP_Code"
                  placeholder="请扫单件条码"
                  @blur="blur1"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="批量条码:" prop="ERP_CodeP">
                <el-input
                  clearable
                  v-model="dataForm1.ERP_CodeP"
                  placeholder="请扫批量条码"
                  @blur="blur2"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-form>
        </el-row>
        <el-row>
          <el-form :model="dataForm3" label-width="80px">
            <el-col :span="8">
              <el-form-item label="工艺备注:" prop="cp_attribute">
                <el-input
                  class="input"
                  disabled
                  style="font-color: red"
                  v-model="dataForm3.cp_attribute"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="工艺路线:" prop="olCodiceStr">
                <el-input
                  class="input"
                  disabled
                  type="textarea"
                  v-model="dataForm3.olCodiceStr"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-form>
        </el-row>
        <el-row>
          <el-form :model="dataForm4" label-width="80px">
            <el-col :span="8">
              <el-form-item label="派工备注:" prop="delegateRemark">
                <el-input
                  class="input"
                  disabled
                  type="textarea"
                  v-model="dataForm4.delegateRemark"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="零件备注:" prop="partRemark">
                <el-input
                  class="input"
                  disabled
                  type="textarea"
                  v-model="dataForm4.partRemark"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-form>
        </el-row>
        <el-button
          round
          plain
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="askForPS"
          style="margin-left: 82%"
          >呼叫配送
        </el-button>
        <el-button
          round
          plain
          class="button2"
          type="primary"
          icon="el-icon-receiving"
          size="mini"
          @click="save"
          style="margin-left: 30px"
          >齐套确认
        </el-button>
        <br /><br />
      </div>

      <vxe-table
        slot="body"
        border
        align="center"
        size="small"
        show-overflow
        highlight-current-row
        highlight-current-column
        :data="dataList"
        @cell-dblclick="dbhandle"
      >
        <vxe-table-column
          type="seq"
          width="60"
          align="center"
          title="序号"
        ></vxe-table-column>
        <vxe-table-column field="smnum" title="批次号"></vxe-table-column>
        <vxe-table-column field="singlenum" title="单件号"></vxe-table-column>
        <vxe-table-column field="orderno" title="单件序号"></vxe-table-column>
        <vxe-table-column field="mno" title="零件图号"></vxe-table-column>
        <vxe-table-column field="mname" title="零件名称"></vxe-table-column>
        <vxe-table-column field="kw" title="所在库位"></vxe-table-column>
        <vxe-table-column field="moveman" title="转运人"></vxe-table-column>
        <vxe-table-column field="ischeck" title="是否已扫"></vxe-table-column>
        <vxe-table-column field="pssta" title="配送状态"></vxe-table-column>
        <vxe-table-column title="电子跟道卡" width="150" align="center">
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="查看"
              icon="el-icon-view"
              @click="progressCheckHandle(scope.row)"
              >查看
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
    </single-page>
  </article>
</template>

<script>
import Utils from "@/utils.js";

export default {
  name: "ProblemManageRouter",
  inject: ["reload", "closeCurrentTab"],
  data() {
    return {
      id: "",
      smnum: "",
      gxseq: "",
      dataForm1: {
        ERP_CodeP: "",
        ERP_Code: "",
      },
      dataForm3: {
        cp_attribute: "",
        olCodiceStr: "",
      },
      dataForm4: {
        delegateRemark: "",
        partRemark: "",
      },
      Man_Code: [],
      dataForm6: [],
      dataList: [],
      dataListLoading: false,
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      data1: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
    };
  },
  components: {},

  watch: {},

  created() {},
  mounted() {
    this.id = this.$route.query.id;
    this.smnum = this.$route.query.smnum;
    this.gxseq = this.$route.query.gxseq;
    this.getInfo();
  },

  methods: {
    getInfo() {
      // this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/taskOperate/preInfos"),
        method: "get",
        params: this.appHttp.adornParams({
          id: this.id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.instance !== undefined) {
            console.log(
              "manuDJList:" + JSON.stringify(data.instance.manuDJList)
            );
            this.dataForm3.cp_attribute = data.instance.gybz;
            this.dataForm3.olCodiceStr = data.instance.gylx;
            this.dataForm4.delegateRemark = data.instance.pgbz;
            this.dataForm4.partRemark = data.instance.ljbz;
            this.dataForm6 = JSON.parse(JSON.stringify(data.instance.cyry));
            this.dataList = data.instance.manuDJList;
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
    //单件扫码
    blur1() {
      if (
        typeof this.dataForm1.ERP_Code == "undefined" ||
        this.dataForm1.ERP_Code == ""
      ) {
        var msg = "请录入条码或扫码。";
        this.$message.warning(msg);
        return;
      }

      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/setERPCode"),
        method: "get",
        params: this.appHttp.adornParams({
          ty: "1",
          cod: this.dataForm1.ERP_Code,
          smnum: this.smnum,
          gxseq: this.gxseq,
          laid: this.id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message.success(data.info);
          this.dataList = [];
          this.getInfo();
        } else {
          this.$message.error(data.info);
        }
      });
    },

    //批量扫码
    blur2() {
      if (
        typeof this.dataForm1.ERP_CodeP == "undefined" ||
        this.dataForm1.ERP_CodeP == ""
      ) {
        var msg = "请录入条码或扫码。";
        this.$message.warning(msg);
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/setERPCode"),
        method: "get",
        params: this.appHttp.adornParams({
          ty: "2",
          cod: this.dataForm1.ERP_CodeP,
          smnum: this.smnum,
          gxseq: this.gxseq,
          laid: this.id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message.success(data.info);
          this.dataList = [];
          this.getInfo();
        } else {
          this.$message.error(data.info);
        }
      });
    },
    //呼叫配送任务
    askForPS() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/setpstime"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.id,
          ty: "YCL",
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message.success(data.msg);
          this.dataList = [];
          this.getInfo();
        } else {
          this.$message.error(data.msg);
        }
      });
    },

    //保存
    save() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("taskOperate/DGsave"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.save === 1) {
            this.$message.success("√ 所有的单件准备完成！");
            Utils.$emit("Process");
            this.closeCurrentTab();
          } else {
            this.$message.warning("× 单件未全部准备完成！");
          }
        } else {
          this.$message.error(data.msg);
        }
      });
    },

    // 双击打开电子更道卡
    dbhandle({ row }) {
      this.progressCheckHandle(row);
    },
    progressCheckHandle(row) {
      this.data.title = "电子跟道卡";
      this.data.path = row.singlenum + Math.floor(Math.random() * 100) + 1;
      this.data.name = this.data.path;
      this.data.url =
        "station/operator/problemManage/components/ProblemManageRouterCart";
      this.$router.createDynamicRoute(
        this.data,
        { singlenum: row.singlenum, id: this.id },
        true
      );
    },
  },
};
</script>
<style  scoped>
.button2 {
  color: #fff;
  background-color: #2d6be9;
  /* width: 90px; */
}
</style>
