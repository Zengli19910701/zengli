<template>
  <el-dialog
    :title="'新增内协申请单'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1280px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="150px"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="内协申请单号" prop="nxreqnum">
            <el-tag>{{ dataForm.nxreqnum }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="申请日期" prop="reqdate">
            <el-tag>{{ dataForm.reqdate }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="单据状态" prop="status">
            <el-tag>{{ dataForm.status }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="申请部门" prop="reqdept">
            <el-tag>{{ dataForm.reqdept }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="申请人" prop="reqer">
            <el-tag>{{ dataForm.reqer }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="协作部门" prop="xzdept">
            <el-select
              v-model="dataForm.xzdept"
              filterable
              clearable
              placeholder="请选择协作部门"
              @change="deptSelected"
            >
              <el-option
                v-for="item in deptlist"
                :key="item.deptno"
                :label="item.deptname"
                :value="item.deptno"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
      </el-row>
      <vxe-table
        align="center"
        size="small"
        show-overflow
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataForm.dataList"
        ref="nxTable"
        @cell-click="editActivedEvent"
        :edit-config="{
          trigger: 'click',
          model: 'cell',
        }"
        :edit-rules="tableRules"
      >
        <vxe-table-column
          title="工序号"
          field="laCodseq"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="工序名称"
          field="opname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="订单号"
          field="olCodice"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="协作工作中心"
          field="xzwcnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :edit-render="{
            name: 'select',
            options: wclist,
            optionProps: { value: 'wcno', label: 'wcname' },
          }"
        />
        <vxe-table-column
          title="协作设备"
          field="xzdev"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
          :edit-render="{
            name: 'select',
            options: devlist,
            optionProps: { value: 'devnum', label: 'devname' },
          }"
        />
        <vxe-table-column
          title="计划开始时间"
          field="laDtinprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="计划结束时间"
          field="laDtfiprv"
          align="center"
          min-width="8%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="数量"
          field="laQntprv"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="定额工时"
          field="cpRaTime"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
      </vxe-table>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        icon="el-icon-receiving"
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
export default {
  name: "addNxRequestBill",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      deptlist: [],
      wclist: [],
      devlist: [],
      dataListLoading: false,
      userInfo: "",
      dataForm: {
        nxreqnum: "",
        reqdate: "",
        status: "",
        reqdept: "",
        deptcode: "",
        reqer: "",
        reqerNum: "",
        xzdept: "",
        xzdeptname: "",
        dataList: [],
      },
      dataRule: {
        xzdept: [
          { required: true, message: "协作部门不能为空", trigger: "blur" },
        ],
      },
      tableRules: {
        xzwcnum: [
          { required: true, message: "协作工作中心不能为空", trigger: "blur" },
        ],
        xzdev: [
          { required: true, message: "协作设备不能为空", trigger: "blur" },
        ],
      },
    };
  },
  methods: {
    //处理弹框
    initSet(reqnum, dept, deptcode, reqlist) {
      // console.log("sessionStorage:" + JSON.stringify(sessionStorage));
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //console.log("reqlist:" + JSON.stringify(reqlist));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm.nxreqnum = reqnum;
      this.dataForm.reqdate = this.formatData(new Date());
      this.dataForm.status = "新增";
      this.dataForm.reqdept = dept;
      this.dataForm.deptcode = deptcode;
      this.dataForm.reqer = this.userInfo.user.realName;
      this.dataForm.reqerNum = this.userInfo.user.userName;
      this.dataForm.dataList = reqlist;
      this.dataListLoading = false;

      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess/getNxDept"),
        method: "get",
        params: this.appHttp.adornParams({
          wcnum: "",
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log(JSON.stringify(data.deptlist));
          this.deptlist = data.deptlist;
          //row.xzdept = this.deptlist[0].deptno;
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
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

    //选择协作部门
    deptSelected(value) {
      //console.log("deptSelected.value:" + value);
      if (value == null || value == "") {
        this.wclist = [];
        this.devlist = [];
        return;
      }
      let obj = {};
      obj = this.deptlist.find((item) => {
        return item.deptno === value;
      });
      // console.log("deptSelected.obj:" + JSON.stringify(obj));
      this.dataForm.xzdeptname = obj.deptname;
      //修改部门后，重新绑定工作中心和设备
      this.wclist = [];
      this.devlist = [];
    },
    //表单校验是否通过
    isValidate() {
      let isV = true;
      if (this.$refs["dataForm"] != undefined) {
        this.$refs["dataForm"].validate((valid) => {
          isV = valid;
        });
      }
      if (isV) {
        if (this.$refs["nxTable"] != undefined) {
          this.$refs["nxTable"].validate((tbvalid) => {
            isV = tbvalid;
          });
        }
      }
      return isV;
    },

    //分录校验是否通过
    checkFl() {
      var msg = "";
      var flag = 0;
      if (this.dataForm.dataList.length == 0) {
        flag++;
        msg = "请至少录入一条内协信息!";
      } else {
        for (var i = 0; i < this.dataForm.dataList.length; i++) {
          var dt = this.dataForm.dataList[i];
          if (
            dt.xzwcnum == "" ||
            typeof dt.xzwcnum == "undefined" ||
            dt.xzwcnum == null
          ) {
            flag++;
            msg += "第" + (i + 1) + "行请选择协作工作中心!";
          }
          if (
            dt.xzdev == "" ||
            dt.xzdev == null ||
            typeof dt.xzdev == "undefined"
          ) {
            flag++;
            msg += "第" + (i + 1) + "行请选择协作设备!";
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
        url: this.appHttp.adornAppUrl("/manuNX"),
        method: "post",
        data: this.appHttp.adornParams({
          dataform: this.dataForm,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
          this.visible = false;
          this.$emit("refresh");
          //this.$parent.refresh();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },

    //监听单元格编辑事件
    editActivedEvent({ row, column }) {
      if (typeof column.title === "undefined") return;
      if (column.title.includes("协作工作中心")) {
        //获取部门下的工作中心信息
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuProcess/getNxWC"),
          method: "get",
          params: this.appHttp.adornParams({
            deptno: this.dataForm.xzdept,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            //console.log("row.xzwcnum:" + JSON.stringify(row.xzwcnum));
            this.wclist = data.wclist;
            if (typeof row.xzwcnum == "undefined" || row.xzwcnum === null) {
              row.xzwcnum = this.wclist[0].wcno;
            }
          }
        });
      } else if (column.title.includes("协作设备")) {
        //获取工作中心下的设备信息
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuProcess/devInfoByWC"),
          method: "get",
          params: this.appHttp.adornParams({
            wcnum: row.xzwcnum,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            // console.log(
            //   "row.xzwcnum:" + row.xzwcnum + ",data:" + JSON.stringify(data)
            // );
            this.devlist = data.devlist;
            if (this.devlist.length > 0 && typeof row.xzdev == "undefined") {
              row.xzdev = this.devlist[0].devnum;
            }
          }
        });
      }
    },
  },
};
</script>
