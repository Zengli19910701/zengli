<template>
  <el-dialog
    :title="'新增'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1280px"
    append-to-body
  >
    <project-query
      ref="getProjectData"
      @getData="getProjectInfo"
    ></project-query>
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="100px"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="批次号" prop="smnum">
            <el-input
              v-model="dataForm.olCodice"
              disabled
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工号编码" prop="projectno">
            <el-input v-model="dataForm.projectno" placeholder="请选择">
              <el-button
                slot="append"
                icon="el-icon-search"
                @click="openProjects"
              ></el-button
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工号名称" prop="projectname">
            <el-input
              v-model="dataForm.projectname"
              placeholder="工号名称"
              :disabled="true"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注">
            <el-input
              type="text"
              v-model="dataForm.olNote"
              placeholder="备注"
            ></el-input> </el-form-item
        ></el-col>
      </el-row>
      <el-row>
        <el-col :span="4">
          <el-form-item label="零件编码">
            <el-input v-model="dataForm.arudm" disabled>
            </el-input> </el-form-item
        ></el-col>
        <el-col :span="4">
          <el-form-item label="零件名称">
            <el-input v-model="dataForm.ardesart" placeholder="零件名称">
            </el-input> </el-form-item
        ></el-col>
        <el-col :span="5">
          <el-form-item label="零件图号">
            <el-input v-model="dataForm.arcodice" placeholder="零件图号">
            </el-input> </el-form-item
        ></el-col>
        <el-col :span="5">
          <el-form-item label="交货期" prop="codtconfprv">
            <el-date-picker
              v-model="dataForm.codtconfprv"
              type="date"
              placeholder="请选择日期"
            >
            </el-date-picker></el-form-item
        ></el-col>
        <el-col :span="4">
          <el-form-item label="数量" prop="olQta">
            <el-input
              v-model="dataForm.olQta"
              placeholder="数量"
              type="number"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="2">
          <el-button
            round
            plain
            type="primary"
            @click="addHandLJ"
            style="margin-left: 18%"
            >新 增</el-button
          >
        </el-col>
      </el-row>

      <vxe-table
        align="center"
        size="small"
        show-overflow
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :data="dataForm.dataListlj"
        @cell-click="getLJEvent"
        ref="ljTable"
        height="100px"
        max-height="200px"
        :scroll-y="{ enabled: true }"
      >
        <vxe-table-column
          title="批次号"
          field="olcodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="零件编码"
          field="arudm"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="零件名称"
          field="ardesart"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="数量"
          field="qty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="交货期"
          field="codtconfprv"
          align="center"
          :formatter="FormData"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="主承制部门"
          field="deptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="80"
          title="操  作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-delete"
              label="移 除"
              @click="removedLJ(scope.row)"
              >移 除
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
      <el-row>
        <br />
      </el-row>
      <el-row>
        <el-col :span="5">
          <el-form-item label="工序名称">
            <el-select v-model="dataForm.processnum" size="mini">
              <el-option
                v-for="(item, fnumber) in gxlist"
                :key="fnumber"
                :label="item.fname"
                :value="item.fnumber"
                @click.native="gxClick(item.fname)"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
        <el-col :span="5">
          <el-form-item label="主制部门">
            <el-select
              v-model="dataForm.deptnum"
              @change="getwclist"
              size="mini"
            >
              <el-option
                v-for="(item, code) in deptlist"
                :key="code"
                :label="item.name"
                :value="item.code"
                @click.native="deptClick(item.name)"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="5">
          <el-form-item label="工作中心">
            <el-select v-model="dataForm.wcnum" size="mini">
              <el-option
                v-for="(item, wcno) in wclist"
                :key="wcno"
                :label="item.wcname"
                :value="item.wcno"
                @click.native="wcClick(item.wcname)"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
        <el-col :span="5">
          <el-form-item label="定额工时" prop="degs">
            <el-input
              v-model="dataForm.degs"
              placeholder="定额工时"
              type="number"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="2">
          <el-button
            round
            plain
            type="primary"
            @click="addHand"
            style="margin-left: 120%"
            >新 增</el-button
          >
        </el-col>
      </el-row>
      <vxe-table
        align="center"
        size="small"
        show-overflow
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :data="dataForm.dataList"
        ref="newTable"
      >
        <vxe-table-column
          title="工序号"
          field="sequence"
          align="center"
          :show-overflow-tooltip="true"
          min-width="2%"
        />
        <vxe-table-column
          title="工序编码"
          field="processnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="工序名称"
          field="processname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="主制部门编码"
          field="deptnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="主制部门名称"
          field="deptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="工作中心编码"
          field="wcnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="工作中心名称"
          field="wcname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="定额工时"
          field="degs"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="80"
          title="操  作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-delete"
              label="移 除"
              @click="removed(scope.row)"
              >移 除
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >保存</el-button
      >
      <el-button
        type="primary"
        icon="el-icon-circle-close"
        @click="visible = false"
        >关闭</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
import projectQuery from "../../../basic/projectInfo/components/projectQuery";
export default {
  name: "addManuOrderInfo",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataForm: {
        smnum: "",
        projectno: "",
        projectname: "",
        olNote: "",
        arudm: "",
        ardesart: "",
        arcodice: "",
        codtconfprv: "",
        olQta: "",
        deptname: "",
        processnum: "",
        processname: "",
        deptnum: "",
        deptname: "",
        wcnum: "",
        wcname: "",
        degs: "",
        dataList: [],
        dataListlj: [],
      },
      gxlist: [],
      deptlist: [],
      wclist: [],
      dataRule: {
        projectno: [
          { required: true, message: "工号编码不能为空", trigger: "blur" },
        ],
        projectname: [
          { required: true, message: "工号名称不能为空", trigger: "blur" },
        ],
      },
      selectedLJ: "",
    };
  },

  components: { projectQuery },
  methods: {
    //处理弹框
    initSet(departname) {
      //初始化
      this.dataForm.dataListlj = [];
      this.dataForm.dataList = [];
      this.gxlist = [];
      this.deptlist = [];
      this.dataForm.projectno = "";
      this.dataForm.projectname = "";
      this.dataForm.olNote = "";

      this.dataForm.arudm = "";
      this.dataForm.ardesart = "";
      this.dataForm.arcodice = "";
      this.dataForm.codtconfprv = "";

      this.dataForm.processnum = "";
      this.dataForm.deptnum = "";
      this.dataForm.wcnum = "";

      this.visible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].resetFields();
        //获取当前日期
        let dt = new Date();
        var year = dt.getFullYear();
        var month = dt.getMonth() + 1;
        var strday = dt.getDate();
        if (month < 10) month = "0" + month;
        if (strday < 10) strday = "0" + strday;
        //获取随机数
        var rd = Math.floor(Math.random() * 1000);

        //设置生产订单号默认值
        this.dataForm.olCodice =
          "SDPLAN" + year + month + strday + ("000" + rd).substr(-3);
        //设置零件编码
        this.dataForm.arudm =
          "03WMES" + year + month + strday + ("000" + rd).substr(-3);
        //设置部门默认值
        this.dataForm.deptname = departname;
        //设置数量,重量默认值
        this.dataForm.olQta = 1;

        //获取工序，主制部门
        this.appHttp({
          url: this.appHttp.adornAppUrl("manuOrder/getGxDeptList"),
          method: "get",
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            //console.log("data:" + JSON.stringify(data));
            var gx = { fnumber: "0", fname: "--请选择--" };
            var dept = { code: "0", name: "--请选择--" };

            this.gxlist.push(gx);
            this.gxlist = this.gxlist.concat(data.map.bplist);

            this.deptlist.push(dept);
            this.deptlist = this.deptlist.concat(data.map.bdlist);
          } else {
            this.gxlist = [];
            this.deptlist = [];
          }
          this.dataListLoading = false;
        });
      });
    },
    //表头校验是否通过
    isValidate() {
      let isV = true;
      if (this.$refs["dataForm"] != undefined) {
        this.$refs["dataForm"].validate((valid) => {
          isV = valid;
        });
      }
      return isV;
    },

    //table显示时，格式化时间类型
    FormData({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var dt = new Date(cellValue);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        var hh = dt.getHours();
        var mm = dt.getMinutes();
        var ss = dt.getSeconds();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d + " " + hh + ":" + mm + ":" + ss;
      }
    },

    //分录校验是否通过
    checkFl() {
      var msg = "";
      var flag = 0;
      if (this.dataForm.dataList.length == 0) {
        flag++;
        msg = "请至少录入一条工艺信息!";
      } else {
        for (var i = 0; i < this.dataForm.dataList.length; i++) {
          var dt = this.dataForm.dataList[i];
          if (
            dt.processnum == "0" ||
            typeof dt.processnum == "undefined" ||
            dt.processnum.includes("请选择")
          ) {
            flag++;
            msg += "第" + (i + 1) + "行请选择工序名称!";
          }
          if (
            dt.deptnum == "0" ||
            dt.deptnum.includes("请选择") ||
            typeof dt.deptnum == "undefined"
          ) {
            flag++;
            msg += "第" + (i + 1) + "行请选择主制部门!";
          }
          if (
            dt.wcnum == "0" ||
            dt.wcnum.includes("请选择") ||
            typeof dt.wcnum == "undefined"
          ) {
            flag++;
            msg += "第" + (i + 1) + "行请选择工作中心!";
          }
          if (dt.degs == 0 || typeof dt.degs == "undefined") {
            flag++;
            msg = "第" + (i + 1) + "行请录入定额工时!";
          }
        }
      }

      if (flag > 0) {
        this.$message.warning(msg);
        return false;
      } else {
        return true;
      }
    },

    //新增零件信息
    addHandLJ() {
      this.dataForm.arudm = this.dataForm.arudm.split(" ").join("");
      var msg = "";
      if (
        typeof this.dataForm.arudm == "undefined" ||
        this.dataForm.arudm == ""
      ) {
        msg += "请输入零件编码后再新增。";
      } else if (
        typeof this.dataForm.ardesart == "undefined" ||
        this.dataForm.ardesart == ""
      ) {
        msg += "请输入零件名称后再新增。";
      } else if (
        typeof this.dataForm.arcodice == "undefined" ||
        this.dataForm.arcodice == ""
      ) {
        msg += "请输入零件图号后再新增。";
      } else if (
        typeof this.dataForm.olQta == "undefined" ||
        this.dataForm.olQta == 0
      ) {
        msg += "数量不能为空或0。";
      } else if (
        typeof this.dataForm.codtconfprv == "undefined" ||
        this.dataForm.codtconfprv == 0
      ) {
        msg += "请输入交货期后再新增。";
      }

      if (msg.length > 1) {
        this.$message.warning(msg);
        return;
      } else {
        var newRow = {
          arudm: this.dataForm.arudm,
          ardesart: this.dataForm.ardesart,
          arcodice: this.dataForm.arcodice,
          qty: this.dataForm.olQta,
          codtconfprv: this.dataForm.codtconfprv,
          deptname: this.dataForm.deptname,
          isnew: 1,
          olcodice: this.dataForm.olCodice.concat("_01"),
        };
        for (var i = 0; i < this.dataForm.dataListlj.length; i++) {
          var ljbm = this.dataForm.dataListlj[i].arudm;
          if (this.dataForm.arudm == ljbm) {
            return;
          }
        }
        this.dataForm.dataListlj.push(newRow);
      }
    },

    //移除一个零件信息
    removedLJ(row) {
      let index = this.dataForm.dataListlj.indexOf(row);
      if (index != -1) {
        this.dataForm.dataListlj.splice(index, 1);
      }
    },

    //点击一行零件信息
    getLJEvent({ row }) {
      this.selectedLJ = row.olcodice;
      // console.log("selectedLJ:" + this.selectedLJ);
      //根据零件信息获取生产任务中已有的任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuProcess/getProcessByPici"),
        method: "get",
        params: this.appHttp.adornParams({
          olcodice: this.selectedLJ,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("row.xzwcnum:" + JSON.stringify(row.xzwcnum));
          this.dataForm.dataList = data.dtlist;
        } else {
          this.$message.error(data.info);
        }
      });
    },

    //获取点击的工序名称
    gxClick(val) {
      this.dataForm.processname = val;
    },

    //获取点击的主制部门名称
    deptClick(val) {
      this.dataForm.deptname = val;
    },

    //获取点击的工作中心名称
    wcClick(val) {
      this.dataForm.wcname = val;
    },
    //新增一行工艺信息
    addHand() {
      var msg = "";
      if (typeof this.selectedLJ == "undefined" || this.selectedLJ == "") {
        msg = "请先点选要添加工艺的零件信息，否则工艺无法绑定。";
        this.$message.warning(msg);
        return;
      }

      if (
        typeof this.dataForm.processnum == "undefined" ||
        this.dataForm.processnum == ""
      ) {
        msg += "请输入工序名称后再新增。";
      } else if (
        typeof this.dataForm.deptnum == "undefined" ||
        this.dataForm.deptnum == ""
      ) {
        msg += "请输入主制部门后再新增。";
      } else if (
        typeof this.dataForm.wcnum == "undefined" ||
        this.dataForm.wcnum == ""
      ) {
        msg += "请输入工作中心后再新增。";
      } else if (
        typeof this.dataForm.degs == "undefined" ||
        this.dataForm.degs == 0
      ) {
        msg += "定额工时不能为空或0。";
      }

      if (msg.length > 1) {
        this.$message.warning(msg);
        return;
      } else {
        var seq = this.dataForm.dataList.length;
        var newRow = {
          sequence: (seq + 1) * 10,
          processnum: this.dataForm.processnum,
          processname: this.dataForm.processname,
          deptnum: this.dataForm.deptnum,
          deptname: this.dataForm.deptname,
          wcnum: this.dataForm.wcnum,
          wcname: this.dataForm.wcname,
          degs: this.dataForm.degs,
          isnew: 1,
          ljnum: this.selectedLJ,
        };
        this.dataForm.dataList.push(newRow);
      }
    },

    //移除一个工艺信息
    removed(row) {
      let index = this.dataForm.dataList.indexOf(row);
      if (index != -1) {
        this.dataForm.dataList.splice(index, 1);
      }
    },

    //打开项目信息查询页面
    openProjects() {
      this.$nextTick(() => {
        this.$refs.getProjectData.refresh();
      });
    },

    //获得子页面选择的项目信息
    getProjectInfo(val) {
      this.dataForm.projectno = val.projectNo;
      this.dataForm.projectname = val.projectName;

      //根据项目信息获取生产任务中已有的零件信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuOrder/getApartByPro"),
        method: "get",
        params: this.appHttp.adornParams({
          pronum: this.dataForm.projectno,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("row.xzwcnum:" + JSON.stringify(row.xzwcnum));
          this.dataForm.dataListlj = data.dtlist;
        } else {
          this.$message.error(data.info);
        }
      });
    },

    //部门下拉框选择部门后更新工作中心列表
    getwclist() {
      this.wclist = [];
      //获取部门下的工作中心信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess/wcInfoByDept"),
        method: "get",
        params: this.appHttp.adornParams({
          deptnum: this.dataForm.deptnum + "00",
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("row.xzwcnum:" + JSON.stringify(row.xzwcnum));
          var wc = { wcno: "0", wcname: "--请选择--" };
          this.wclist.push(wc);
          this.wclist = this.wclist.concat(data.wcList);
        }
      });
    },

    // 表单提交
    dataFormSubmit() {
      if (!this.isValidate()) {
        this.$message.error("请填写完整后再提交。");
        return;
      }
      if (!this.checkFl()) {
        return;
      }
      this.isSubmitDisable = true;

      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuOrder"),
        method: "post",
        data: this.appHttp.adornParams({
          dataform: this.dataForm,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.info,
            type: "success",
            duration: 1500,
          });
          this.visible = false;
          this.$emit("refresh");
          //this.$parent.refresh();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.info);
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>
