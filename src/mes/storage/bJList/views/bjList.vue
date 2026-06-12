<template>
  <article>
    <add-or-update ref="addOrUpdate" @refreshDataList="refresh"></add-or-update>
    <single-page>
      <div
        slot="header"
        style="padding-top: 16px; margin-left: 14px"
        class="plist"
      >
        <el-form :inline="true" :model="formDataList" label-width="88px">
          <el-form-item label="工号名称" prop="PROJECTNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.PROJECTNAME"
              placeholder="请输入工号名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料编码" prop="HIDEFLAG">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.HIDEFLAG"
              placeholder="请输入物料编码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料名称" prop="REMARK">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.REMARK"
              placeholder="请输入物料名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="ERP条码" prop="ERPCODE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ERPCODE"
              placeholder="请输入ERP条码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="规格型号" prop="ARDESART">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ARDESART"
              placeholder="请输入规格型号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="库位名称" prop="PSNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.PSNAME"
              placeholder="请输入库位名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          &nbsp;&nbsp;&nbsp;&nbsp;<el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            class="button"
            @click="onSubmit"
            style="
              background-color: #409eff;
              color: #fff;
              margin-left: 20px;
              margin-bottom: 10px;
            "
            >查 询
          </el-button>
          <el-button
            round
            plain
            type="primary"
            @click="exportAll()"
            style="margin-left: 25px"
            >导出所有数据
          </el-button>
        </el-form>
      </div>

      <div slot="body">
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
          ref="pgTable"
          :loading="dataListLoading"
          :data="dataList"
          @cell-click="getDataList1"
        >
          <vxe-table-column
            title="kcid"
            field="kcid"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="工号名称"
            field="codescom"
            :show-overflow-tooltip="true"
            min-width="5%"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="ERP条码"
            field="erpcode"
            :show-overflow-tooltip="true"
            min-width="5%"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="零部件图号"
            field="arcodice"
            :show-overflow-tooltip="true"
            min-width="12%"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="零件名称"
            field="partname"
            :show-overflow-tooltip="true"
            min-width="12%"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="物料名称"
            field="mname"
            :show-overflow-tooltip="true"
            width="85px"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="物料编码"
            field="mnum"
            :show-overflow-tooltip="true"
            width="85px"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="规格型号"
            field="ggxh"
            :show-overflow-tooltip="true"
            min-width="5%"
          >
          </vxe-table-column>
          <vxe-table-column
            title="材料牌号"
            field="clph"
            :show-overflow-tooltip="true"
            min-width="5%"
          >
          </vxe-table-column>
          <vxe-table-column
            title="总数量"
            field="qty"
            :show-overflow-tooltip="true"
            min-width="5%"
          >
          </vxe-table-column>
          <vxe-table-column
            title="剩余数量"
            field="sdqty"
            :show-overflow-tooltip="true"
            min-width="5%"
          >
          </vxe-table-column>
          <vxe-table-column
            title="单价"
            field="dj"
            :show-overflow-tooltip="true"
            min-width="5%"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="总价"
            field="jg"
            :show-overflow-tooltip="true"
            min-width="5%"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="是否锁定"
            field="issd"
            align="center"
            sortable
            min-width="3%"
            :show-overflow-tooltip="true"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.issd === '否'" type="warning">否</el-tag>
              <el-tag v-if="scope.row.issd === '是'" type="success">是</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="库位名称"
            field="psdesc"
            :show-overflow-tooltip="true"
            min-width="5%"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            title="计量单位"
            field="jldw"
            :show-overflow-tooltip="true"
            min-width="5%"
          >
          </vxe-table-column>
          <vxe-table-column
            title="保质期到期时间"
            field="bzqdqsj"
            :show-overflow-tooltip="true"
            min-width="6%"
            sortable
          >
          </vxe-table-column>
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="90"
            title="操作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                title="锁定"
                icon="el-icon-lock"
                @click="addkw(scope.row)"
                >锁定
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
          slot="footer"
          perfect
          size="small"
          @page-change="currentChangeHandle"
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
        ></vxe-pager>
        <br />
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
          :loading="dataListLoading1"
          :data="dataList1"
          :edit-config="{
            trigger: 'click',
            model: 'row',
          }"
          ><vxe-table-column
            type="seq"
            title="序号"
            width="150"
          ></vxe-table-column>
          <vxe-table-column
            title="id"
            field="id"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="kcid"
            field="kcid"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="sdman"
            field="sdman"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="锁定工号"
            field="sdcocoidce"
            align="center"
            :show-overflow-tooltip="true"
            min-width="4%"
            sortable
          />
          <vxe-table-column
            title="锁定数量"
            field="sdqty"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
            sortable
          />
          <vxe-table-column
            title="锁定人"
            field="name"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
            sortable
          />
          <vxe-table-column
            title="锁定时间"
            field="sdtime"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
            sortable
          />
          <vxe-table-column
            title="解锁数量"
            field="jsqty"
            align="center"
            :show-overflow-tooltip="true"
            min-width="4%"
            :edit-render="{
              name: 'input',
            }"
          />
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="150"
            title="操作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-unlock"
                label="解锁"
                @click="RowUp(scope.row)"
                >解锁
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
      </div>
      <div slot="footer">
        <vxe-pager
          slot="footer"
          perfect
          size="small"
          @page-change="currentChangeHandle1"
          :current-page="current1"
          :page-size="size1"
          :total="total1"
          :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total',
          ]"
        ></vxe-pager>
      </div>
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../components/bjListSD";

export default {
  name: "bjList",
  data() {
    return {
      formDataList: {
        PROJECTNAME: "",
        ERPCODE: "",
        ARDESART: "",
        HIDEFLAG: "",
        REMARK: "",
        PSNAME: "",
      },
      dataList: [],
      dataList1: [],
      dataListLoading: false,
      dataListLoading1: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      current1: 1,
      size1: 6,
      total1: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  components: {
    addOrUpdate,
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
    // 每页数
    sizeChangeHandle1(val) {
      this.size1 = val;
      this.current1 = 1;
      this.getDataList1();
    },
    //分页改变
    currentChangeHandle1({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current1 = currentPage;
        this.getDataList1();
      } else {
        this.sizeChangeHandle1(pageSize);
      }
    },

    refresh() {
      this.current = 1;
      this.getDataList();
      this.dataList1 = [];
    },

    addkw(row) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(row.qty, row.sdqty, row.kcid);
      });
    },

    RowUp(row) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.userInfo.user.userName != "69892") {
        if (row.sdman != this.userInfo.user.userName) {
          this.$message.error("非本人锁定，不能解锁");
          return;
        }
      }
      if (row.jsqty < 0) {
        this.$message.error("请将数据填写完整");
        return;
      }
      // if (row.jsqty > row.sdqty || row.jsqty < 1) {
      //   this.$message.error("锁定数量填写有误");
      //   return;
      // }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/sdulock"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.id,
          jsqty: row.jsqty,
          sdqty: row.sdqty,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          // this.getDataList1();
          this.getDataList();
          this.dataList1 = [];
          this.$message({
            message: data.msg,
            type: "success",
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/bpbjList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          userId: this.userInfo.user.userName,
          fsearchModel: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            console.log(
              "1111111this.dataList:" + JSON.stringify(this.dataList)
            );
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
          this.total = 0;
        }
        this.dataListLoading = false;
      });
    },

    getDataList1({ row }) {
      this.dataList1 = [];
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/manulist"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          id: row.kcid,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList1 = data.page.records;
            this.total1 = data.page.total;
            console.log(
              "1111111this.dataList1:" + JSON.stringify(this.dataList)
            );
          } else {
            this.dataList1 = [];
            this.total1 = 0;
          }
        } else {
          this.dataList1 = [];
          this.total1 = 0;
        }
        this.dataListLoading1 = false;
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
      this.filename = "库存查询" + y + m + d + hh + mm + ss;
    },

    //导出所有数据
    exportAll() {
      if (this.total > 8000) {
        var msg = "导出数据量超过8000，请联系管理员处理!";
        this.$message.warning(msg);
        return;
      }

      this.getFilename();
      this.dataListLoading = true;
      this.btnabled = true;
      this.formDataList.PROJECTNAME = this.formDataList.PROJECTNAME.replace(
        /\s*/g,
        ""
      );
      this.formDataList.ERPCODE = this.formDataList.ERPCODE.replace(/\s*/g, "");
      this.formDataList.ARDESART = this.formDataList.ARDESART.replace(
        /\s*/g,
        ""
      );
      this.formDataList.HIDEFLAG = this.formDataList.HIDEFLAG.replace(
        /\s*/g,
        ""
      );
      this.formDataList.REMARK = this.formDataList.REMARK.replace(/\s*/g, "");
      this.formDataList.PSNAME = this.formDataList.PSNAME.replace(/\s*/g, "");

      var searchjson = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //获取派工任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/getAlltoExcel"),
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
      });
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
      this.dataList1 = [];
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
  margin-left: 1%;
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