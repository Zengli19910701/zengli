<template>
  <article>
    <!-- 弹窗-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="工号名称" prop="proname">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.proname"
                  placeholder="工号名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="订单编号" prop="olcodice">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.olcodice"
                  placeholder="订单编号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件图号" prop="arcodiec">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.arcodiec"
                  placeholder="零件图号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称" prop="ardesc">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.ardesc"
                  placeholder="零件名称"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="BOM序号" prop="bomseq">
                <el-input
                  class="textinput"
                  clearable
                  v-model="sesrchParas.bomseq"
                  placeholder="BOM序号"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="主制部门" prop="dept">
                <el-select
                  v-model="sesrchParas.dept"
                  filterable
                  clearable
                  placeholder="选择主制部门"
                >
                  <el-option
                    v-for="item in deptlist"
                    :key="item.code"
                    :label="item.name"
                    :value="item.name"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-button
                round
                type="primary"
                @click="queryData"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: 40px;
                "
                icon="el-icon-search"
                >查 询</el-button
              >
            </div>
          </div>
        </el-form>
      </div>

      <div slot="body">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
        </vxe-toolbar>
        <vxe-table
          slot="body"
          align="center"
          size="small"
          show-overflow
          :print-config="{}"
          :export-config="{}"
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
          @cell-dblclick="dbhandle"
        >
          <vxe-table-column
            title="订单状态"
            field="status"
            align="center"
            min-width="4%"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.status === '-3'">历史版本</el-tag>
              <el-tag v-if="scope.row.status === '-2'">变更中</el-tag>
              <el-tag v-if="scope.row.status === '0'">新增</el-tag>
              <el-tag v-if="scope.row.status === '1'">保存</el-tag>
              <el-tag v-if="scope.row.status === '2'">提交</el-tag>
              <el-tag v-if="scope.row.status === '3'">作废</el-tag>
              <el-tag v-if="scope.row.status === '4'">审核</el-tag>
              <el-tag v-if="scope.row.status === '5'">下达</el-tag>
              <el-tag v-if="scope.row.status === '6'">冻结</el-tag>
              <el-tag v-if="scope.row.status === '7'">关闭</el-tag>
              <el-tag v-if="scope.row.status === '8'">完工</el-tag>
              <el-tag v-if="scope.row.status === '9'">完成</el-tag>
              <el-tag v-if="scope.row.status === '10'">发布</el-tag>
              <el-tag v-if="scope.row.status === '11'">结案</el-tag>
              <el-tag v-if="scope.row.status === '12'">取消</el-tag>
              <el-tag v-if="scope.row.status === '13'">已处理</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="工号名称"
            field="projectname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          >
          </vxe-table-column>
          <vxe-table-column
            title="零件图号"
            field="arcodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="10%"
          />
          <vxe-table-column
            title="零件名称"
            field="ardesart"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="订单号"
            field="scnum"
            align="center"
            :show-overflow-tooltip="true"
            min-width="10%"
          />
          <vxe-table-column
            title="是否停工"
            field="tgflag"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          >
            <template slot-scope="scope">
              <el-tag
                v-if="scope.row.tgflag === '0' || scope.row.tgflag == undefined"
                effect="dark"
                >否</el-tag
              >
              <el-tag v-if="scope.row.tgflag === '1'" effect="dark">是</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="主承制部门"
            field="dname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />

          <vxe-table-column
            title="BOM序号"
            field="bomorder"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />

          <vxe-table-column
            title="数  量"
            field="qty"
            align="center"
            :show-overflow-tooltip="true"
            min-width="3%"
          />
          <vxe-table-column
            title="BOM路径"
            field="bomurl"
            align="center"
            :show-overflow-tooltip="true"
            min-width="10%"
          />
          <vxe-table-column
            title="二级部套编码"
            field="partnum"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="计划开始时间"
            field="scdtinprv"
            align="center"
            :formatter="FormData"
            :show-overflow-tooltip="true"
            min-width="10%"
          />
          <vxe-table-column
            title="计划结束时间"
            field="scdtcons"
            align="center"
            :formatter="FormData"
            :show-overflow-tooltip="true"
            min-width="10%"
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
                icon="el-icon-view"
                label="查 看"
                @click="handleTableRow(scope.row)"
                >查看
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>

        <vxe-pager
          slot="footer"
          perfect
          size="small"
          :current-page="current"
          :page-size="size"
          :total="total"
          :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total',
          ]"
          @page-change="currentChangeHandle"
        ></vxe-pager>
      </div>
    </single-page>
  </article>
</template>
​
<script>
import addOrUpdate from "../components/PlanOrderInfo";

export default {
  name: "PlanOrder",
  data() {
    return {
      dataList: [],
      deptlist: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 15,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataForm: {
        id: "",
        status: "",
        projectno: "",
        projectname: "",
        deptname: "",
        scnum: "",
        bomorder: "",
        arcodice: "",
        arudm: "",
        ardesart: "",
        qty: "",
        boatcheck: "",
        rounter: "",
        arweight: "",
        bomurl: "",
        partnum: "",
        objectcode: "",
        ctcodice: "",
        batchno: "",
        scdtinprv: "",
        scdtcons: "",
        lanum: "",
        bomnum: "",
        yxj: "",
        weights: "",
        remarks: "",
      },
      sesrchParas: {
        dept: "",
        proname: "",
        olcodice: "",
        arcodiec: "",
        ardesc: "",
        sta: "",
        bomseq: "",
      },
    };
  },
  components: {
    addOrUpdate,
  },

  created() {
    this.getDeptList();
  },
  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    refresh() {
      this.sesrchParas.dept = "";
      this.sesrchParas.proname = "";
      this.sesrchParas.olcodice = "";
      this.sesrchParas.arcodiec = "";
      this.sesrchParas.ardesc = "";
      this.sesrchParas.sta = "";
      this.sesrchParas.bomseq = "";
      this.getDataList();
      this.getDeptList();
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

    //获取部门信息列表
    getDeptList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("basDept/getDeptList"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.deptlist = data.deptlist;
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    deptClick(val) {},
    //点击查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },

    //JS代码格式化时间类型
    formatData(value) {
      if (value != null && value != "") {
        var dt = new Date(value);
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

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      //去除字符串中所有空格
      this.sesrchParas.dept = this.sesrchParas.dept.replace(/\s*/g, "");
      this.sesrchParas.proname = this.sesrchParas.proname.replace(/\s*/g, "");
      this.sesrchParas.olcodice = this.sesrchParas.olcodice.replace(/\s*/g, "");
      this.sesrchParas.arcodiec = this.sesrchParas.arcodiec.replace(/\s*/g, "");
      this.sesrchParas.ardesc = this.sesrchParas.ardesc.replace(/\s*/g, "");
      this.sesrchParas.bomseq = this.sesrchParas.bomseq.replace(/\s*/g, "");
      var searchjson = JSON.stringify(this.sesrchParas);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/planOrder"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: searchjson,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log(JSON.stringify(data.page.records));
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            // this.current = 1;
            if (this.dataList.length == 0) {
              this.current = 1;
            }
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
    // 双击查看
    dbhandle({ row }) {
      this.openInfo(row);
    },
    //按钮查看
    handleTableRow(row) {
      this.openInfo(row);
    },
    openInfo(row) {
      this.dataForm.id = row.id;
      this.dataForm.status = row.status;
      this.dataForm.projectno = row.projectno;
      this.dataForm.projectname = row.projectname;

      this.dataForm.deptname = row.dname;
      this.dataForm.scnum = row.scnum;
      this.dataForm.bomorder = row.bomorder;
      this.dataForm.arcodice = row.arcodice;

      this.dataForm.arudm = row.arudm;
      this.dataForm.ardesart = row.ardesart;
      this.dataForm.qty = row.qty;
      this.dataForm.boatcheck = row.boatcheck;

      this.dataForm.rounter = row.rounter;
      this.dataForm.arweight = row.arweight;
      this.dataForm.bomurl = row.bomurl;
      this.dataForm.partnum = row.partnum;

      this.dataForm.objectcode = row.objectcode;
      this.dataForm.ctcodice = row.ctcodice;
      this.dataForm.batchno = row.batchno;
      this.dataForm.scdtinprv = this.formatData(row.scdtinprv);

      this.dataForm.scdtcons = this.formatData(row.scdtcons);
      this.dataForm.lanum = row.lanum;
      this.dataForm.bomnum = row.bomnum;
      this.dataForm.yxj = row.yxj;

      this.dataForm.weights = row.weights;
      this.dataForm.remarks = row.remarks;

      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(this.dataForm);
      });
    },
  },
};
</script>
<style >
.vxe-toolbar .vxe-tools--operate,
.vxe-toolbar .vxe-tools--wrapper {
  margin-top: -16px;
}
.plist .el-form-item__label {
  margin-left: -15px;
}

.plist .el-form--inline .el-form-item__content {
  margin-right: -50px;
}

.plist .el-input__inner {
  padding-left: 5px;
  padding-right: 0px;
  width: 65%;
}

.plist .el-input__suffix {
  right: 56px;
}
</style>