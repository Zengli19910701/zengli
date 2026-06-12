<template>
  <article>
    <!-- 弹窗-->
    <ddetielwin ref="ddetielwin" @refresh="refresh"></ddetielwin>
    <single-page>
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :model="formDataList" :inline="true" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="物料类别" prop="PSTYPE">
                <el-select
                  v-model="formDataList.PSTYPE"
                  clearable
                  filterable
                  default-first-option
                  placeholder="选择物料类别"
                  size="small"
                >
                  <el-option label="机加零件" value="ZPLJ"></el-option>
                  <el-option label="配套件" value="ZPPT"></el-option>
                  <el-option label="刀具工装" value="ZPDGJ"></el-option>
                  <el-option label="原材料" value="YCL"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="工号名称" prop="COCODICE">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.COCODICE"
                  placeholder="输入工号名称"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件图号" prop="ARCODICE">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.ARCODICE"
                  placeholder="输入图号"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称" prop="ARDERT">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.ARDERT"
                  placeholder="输入名称"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="批次号" prop="OLCODICE">
                <el-input
                  class="textinput"
                  clearable
                  v-model="formDataList.OLCODICE"
                  placeholder="输入批次号"
                >
                </el-input>
              </el-form-item>

              <el-button
                type="primary"
                icon="el-icon-search"
                round
                @click="onSubmit"
                style="
                  background-color: #409eff;
                  color: #fff;
                  margin-left: 40px;
                  margin-bottom: 10px;
                "
                >查 询
              </el-button>

              <!-- <div style="display:inline-block;float:right">
          <vxe-toolbar
            custom
            print
            export
            :refresh="{ query: this.getDataList }"
          ><template v-slot:tools>
              </template>
          </vxe-toolbar></div> -->
            </div>
          </div>
        </el-form>
      </div>

      <div slot="body">
        <vxe-toolbar
          style="padding: 10px 10px 0px 0px"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        ></vxe-toolbar>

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
          @cell-click="getDataList1"
        >
          <!-- <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column> -->
          <vxe-table-column
            type="seq"
            title="序号"
            width="60"
          ></vxe-table-column>
          <vxe-table-column
            title="id"
            field="id"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="rowtype"
            field="rowtype"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="laId"
            field="laId"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="psCode"
            field="psCode"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="createman"
            field="createman"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="createtime"
            field="createtime"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="department"
            field="department"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="配送状态"
            field="status"
            align="center"
            :show-overflow-tooltip="true"
            min-width="4%"
          />
          <vxe-table-column
            title="任务状态"
            field="labelname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            title="配送类型"
            field="psType"
            align="center"
            min-width="6%"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.psType === 'ZPLJ'" effect="dark"
                >机加零件</el-tag
              >
              <el-tag
                v-if="scope.row.psType === 'ZPPT'"
                effect="dark"
                type="info"
                >配套件</el-tag
              >
              <el-tag
                v-if="scope.row.psType === 'ZPDGJ'"
                effect="dark"
                type="success"
                >刀具工装</el-tag
              ><el-tag
                v-if="scope.row.psType === 'YCL'"
                effect="dark"
                type="warning"
                >原材料</el-tag
              >
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="批次号"
            field="olcodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
            sortable
          />
          <vxe-table-column
            title="工号名称"
            field="codescom"
            align="center"
            :show-overflow-tooltip="true"
            min-width="7%"
          />
          <vxe-table-column
            title="零件图号"
            field="arcodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="9%"
            sortable
          />
          <vxe-table-column
            title="零件名称"
            field="ardesart"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="工序号"
            field="opcodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
            sortable
          />
          <vxe-table-column
            title="工序名称"
            field="opdesope"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="设备名称"
            field="madesmac"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
            sortable
          />
          <vxe-table-column
            title="计划开始时间"
            field="jhks"
            align="center"
            :show-overflow-tooltip="true"
            min-width="9%"
            sortable
          />
          <vxe-table-column
            title="呼叫时间"
            field="hujiaodate"
            align="center"
            :show-overflow-tooltip="true"
            min-width="9%"
            sortable
          />
          <vxe-table-column
            title="呼叫人"
            field="dinomina"
            align="center"
            :show-overflow-tooltip="true"
            min-width="4%"
          />
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="100"
            title="操  作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-truck"
                label="配 送"
                @click="sendList(scope.row)"
                >配 送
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

        <div style="">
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
            :data="dataList1"
            @cell-click="clickraw"
            :edit-config="{
              trigger: 'click',
              model: 'row',
            }"
            ><vxe-table-column
              type="seq"
              title="序号"
              width="60"
            ></vxe-table-column>
            <vxe-table-column
              title="id"
              field="id"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              title="wsId"
              field="wsId"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              title="物料名称"
              field="arDesart"
              align="center"
              :show-overflow-tooltip="true"
              min-width="4%"
            />
            <vxe-table-column
              title="物料编码"
              field="arcodice"
              align="center"
              :show-overflow-tooltip="true"
              min-width="5%"
            />
            <vxe-table-column
              title="工程编码"
              field="projectno"
              align="center"
              :show-overflow-tooltip="true"
              min-width="5%"
            />
            <vxe-table-column
              title="批次号"
              field="olcodice"
              align="center"
              :show-overflow-tooltip="true"
              min-width="6%"
            />
            <vxe-table-column
              title="零件图号"
              field="drawno"
              align="center"
              :show-overflow-tooltip="true"
              min-width="5%"
            />
            <vxe-table-column
              title="规格型号"
              field="materialSpec"
              align="center"
              :show-overflow-tooltip="true"
              min-width="5%"
            />
            <vxe-table-column
              title="材料牌号"
              field="bomClph"
              align="center"
              :show-overflow-tooltip="true"
              min-width="4%"
            />
            <vxe-table-column
              title="需求数量"
              field="qtyPs"
              align="center"
              :show-overflow-tooltip="true"
              min-width="3%"
            />
            <vxe-table-column
              title="设备编号"
              field="macodice"
              align="center"
              :show-overflow-tooltip="true"
              min-width="4%"
            />
            <vxe-table-column
              title="物料条码"
              header-align="center"
              field="erpcode"
              min-width="5%"
              :edit-render="{}"
              :show-overflow-tooltip="true"
            >
              <template #edit="{ row }">
                <vxe-select
                  v-model="row.erpcode"
                  clearable
                  transfer
                  filterable
                  type="text"
                  size="mini"
                >
                  <vxe-option
                    v-for="item in row.codelist"
                    :key="item.erpCode"
                    :label="item.erpCode"
                    :value="item.erpCode"
                  >
                  </vxe-option>
                </vxe-select>
              </template>
            </vxe-table-column>
            <!-- <vxe-table-column
        title="物料条码"
        field="erpcode"
        align="center"
        :show-overflow-tooltip="true"
        min-width="6%"
        :edit-render="{
          name: 'select',
          options: codelist,
          optionProps: { value: 'erpCode', label: 'erpCode' },
        }"
      /> -->
            <vxe-table-column
              title="出库数量"
              field="outqty"
              align="center"
              :show-overflow-tooltip="true"
              min-width="4%"
              :edit-render="{
                name: 'input',
              }"
            />
            <vxe-table-column
              title="出库库位"
              field="psname"
              align="center"
              :show-overflow-tooltip="true"
              min-width="6%"
              :edit-render="{
                name: 'select',
                options: kwlist,
                optionProps: { value: 'psName', label: 'psdesc' },
              }"
            />
            <vxe-table-column
              title="出库接收人"
              field="fsman"
              align="center"
              :show-overflow-tooltip="true"
              min-width="4%"
              :edit-render="{
                name: 'select',
                options: jsrlist,
                optionProps: { value: 'personid', label: 'personname' },
              }"
            />
            <!-- <vxe-table-column
        title="出库站点"
        field="zd"
        align="center"
        :show-overflow-tooltip="true"
        min-width="3%"
        :edit-render="{
          name: 'input',
        }"
      /> -->
            <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              width="100"
              title="操  作"
            >
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-receiving"
                  label="出 库"
                  :disabled="!scope.row.wsId == ''"
                  @click="RowUp(scope.row)"
                  >出 库
                </el-button>
              </template>
            </vxe-table-column>
          </vxe-table>
        </div>
      </div>
    </single-page>
  </article>
</template>

<script>
import ddetielwin from "../components/ddetielwin";

export default {
  name: "Distribution",
  data() {
    return {
      dataList: [],
      dataList1: [],
      // wsid: "",
      formDataList: {
        PSTYPE: "",
        COCODICE: "",
        ARCODICE: "",
        ARDERT: "",
        OLCODICE: "",
      },
      rowpstype: "",
      codelist: [],
      kwlist: [],
      jsrlist: [],
      idnow: "",
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 6,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      dataListSelectionsName: "",
    };
  },
  components: {
    ddetielwin,
  },

  created() {
    //console.log("created");
    // this.getDataList();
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
    // // 表格checkBox多选
    // selectionChangeHandle(val) {
    //   this.dataListSelectionsId = [];
    //   this.dataListSelectionsName = [];
    //   for (let i = 0; i < val.records.length; i++) {
    //     this.dataListSelectionsId.push(val.records[i].id);
    //     this.dataListSelectionsName.push(val.records[i].laId);
    //   }
    // },
    refresh() {
      this.getDataList();
      this.dataList1 = [];
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
      this.dataList1 = [];
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.dataListSelectionsId = [];
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //获取任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Distribution/getList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          searchModel1: json,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log(JSON.stringify(data.page.records));
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            this.dataListLoading = false;
          } else {
            this.dataList = [];
            this.total = 0;
            this.dataListLoading = false;
          }
        } else {
          this.dataList = [];
          this.dataListLoading = false;
        }
      });
      // this.dataListLoading = false;
    },

    getDataList1({ row }) {
      this.dataList1 = [];
      this.rowpstype = "";
      this.rowpstype = row.rowtype;
      console.log("rowpstype:" + row.rowtype);
      console.log("row.id:" + row.id);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //获取任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Distribution/manulist"),
        method: "get",
        params: this.appHttp.adornParams({
          id: row.id,
          userId: this.userInfo.user.userName,
          rowpstype: this.rowpstype,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.idnow = row.id;
          //console.log(JSON.stringify(data.page.records));
          console.log("data.instance1111111:" + JSON.stringify(data.instance));
          this.dataList1 = data.instance;
          //获取物料条码
          // this.codelist = [];
          // this.appHttp({
          //   url: this.appHttp.adornAppUrl("/Distribution/codeInfo"),
          //   method: "get",
          //   params: this.appHttp.adornParams({
          //     arCodice: row.arcodice,
          //     projectno: row.projectno,
          //     userId: this.userInfo.user.userName,
          //     olcodice: row.olcodice,
          //     rowpstype:this.rowpstype
          //   }),
          // }).then(({ data }) => {
          //   if (data && data.code === 40000) {
          //     this.codelist = data.wcList;
          //     console.log("22222222222222:" + JSON.stringify(data.wcList));
          //     // var wc = {
          //     //   erpCode: "0",
          //     //   wcname: "---请选择---",
          //     // };
          //     // this.wclist.push(wc);
          //     this.codelist = this.codelist.concat(data.wcList);
          //   }
          // });
        } else {
          this.dataList1 = [];
        }
      });
      //this.dataListLoading = false;
    },

    getDataList2(id) {
      this.dataList1 = [];
      //console.log("11111111111111111:" + row.id);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //获取任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Distribution/manulist"),
        method: "get",
        params: this.appHttp.adornParams({
          id: id,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log(JSON.stringify(data.page.records));
          console.log("data.instance1111111:" + JSON.stringify(data.instance));
          this.dataList1 = data.instance;
          // //获取物料条码
          // this.codelist = [];
          // this.appHttp({
          //   url: this.appHttp.adornAppUrl("/Distribution/codeInfo"),
          //   method: "get",
          //   params: this.appHttp.adornParams({
          //     arCodice: row.arcodice,
          //     projectno: row.projectno,
          //     userId: this.userInfo.user.userName,
          //     olcodice: row.olcodice,
          //   }),
          // }).then(({ data }) => {
          //   if (data && data.code === 40000) {
          //     this.codelist = data.wcList;
          //     console.log("22222222222222:" + JSON.stringify(data.wcList));
          //     // var wc = {
          //     //   erpCode: "0",
          //     //   wcname: "---请选择---",
          //     // };
          //     // this.wclist.push(wc);
          //     this.codelist = this.codelist.concat(data.wcList);
          //   }
          // });
        } else {
          this.dataList1 = [];
        }
      });
      //this.dataListLoading = false;
    },

    clickraw({ row }) {
      //获取库位、接收人
      //this.codelist = [];
      // if (Object.keys(this.codelist).length !== 0) {
      //   //console.log("33333333333333:" + JSON.stringify(this.codelist));
      //   return;
      // }
      if (row.erpcode == null || row.erpcode == "") {
        return;
      }
      this.kwlist = [];
      this.jsrlist = [];
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Distribution/codeInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          arCodice: row.arcodice,
          projectno: row.projectno,
          erpcode: row.erpcode,
          macodice: row.macodice,
          userId: this.userInfo.user.userName,
          olcodice: row.olcodice,
          rowpstype: this.rowpstype,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //this.kwlist = data.maplist.kwList;
          var kw = {
            psName: "0",
            psdesc: "---请选择---",
          };
          this.kwlist.push(kw);
          this.kwlist = this.kwlist.concat(data.maplist.kwList);
          // this.jsrlist = data.maplist.jsrlist;
          var jsr = {
            personid: "0",
            personname: "---请选择---",
          };
          this.jsrlist.push(jsr);
          this.jsrlist = this.jsrlist.concat(data.maplist.jsrlist);
          //console.log("22222222222222:" + JSON.stringify(data.maplist.kwList));
        }
      });
    },

    // //修改结束，保存数据
    // savePG({ row }) {
    //   //判断是否录入库位、接收人
    //   if (typeof row.psname == "undefined" || row.psname == "0") {
    //     var msg = "请选择库位!";
    //     this.$message.warning(msg);
    //     return;
    //   }
    //   if (typeof row.fsman == "undefined" || row.fsman == "0") {
    //     var msg = "请选择出库接收人!";
    //     this.$message.warning(msg);
    //     return;
    //   }
    //   this.appHttp({
    //     url: this.appHttp.adornAppUrl("/Distribution/savepre"),
    //     method: "get",
    //     params: this.appHttp.adornParams({
    //       arCodice: row.arcodice,
    //       projectno: row.projectno,
    //       erpcode: row.erpcode,
    //       userId: this.userInfo.user.userName,
    //       olcodice: row.olcodice,
    //       zd: row.zd,
    //       psname: row.psname,
    //       fsman: row.fsman,
    //       outqty: row.outqty,
    //       drawno: row.drawno,
    //       id: row.id,
    //     }),
    //   }).then(({ data }) => {
    //     if (data && data.code === 40000) {
    //       row.wsId = data.maplist.wsid;
    //       console.log("666666666this.wsid:" + row.wsId);
    //       this.getDataList1();
    //       //this.getDataList();
    //     } else {
    //       this.messageBox && this.messageBox.close();
    //       this.messageBox = this.$message.error(data.msg);
    //     }
    //   });
    // },

    RowUp(row) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //判断是否录入库位、接收人
      if (typeof row.psname == "undefined" || row.psname == "0") {
        var msg = "请选择库位!";
        this.$message.warning(msg);
        return;
      }
      if (typeof row.fsman == "undefined" || row.fsman == "0") {
        var msg = "请选择出库接收人!";
        this.$message.warning(msg);
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Distribution/Submitinfo"),
        method: "get",
        params: this.appHttp.adornParams({
          arCodice: row.arcodice,
          projectno: row.projectno,
          erpcode: row.erpcode,
          userId: this.userInfo.user.userName,
          olcodice: row.olcodice,
          // zd: row.zd,
          psname: row.psname,
          fsman: row.fsman,
          outqty: row.outqty,
          drawno: row.drawno,
          id: row.id,
          rowpstype: this.rowpstype,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList2(this.idnow);
          this.$message({
            message: data.msg,
            type: "success",
          });
          // row.wsId = data.maplist.wsid;
          //console.log("666666666this.wsid:" + row.wsId);
          // this.getDataList1();
          // this.messageBox && this.messageBox.close();
          // this.messageBox = this.$message({
          //   message: data.msg,
          //   type: "success",
          //   duration: 1500,
          // });
          //this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    //table显示时，格式化时间类型
    // FormData({ cellValue }) {
    //   if (cellValue != null && cellValue != "") {
    //     var dt = new Date(cellValue);
    //     var y = dt.getFullYear();
    //     var m = dt.getMonth() + 1;
    //     var d = dt.getDate();
    //     if (m < 10) m = "0" + m;
    //     if (d < 10) d = "0" + d;
    //     return y + "-" + m + "-" + d;
    //   }
    // },
    //JS代码格式化时间类型
    // formatData(value) {
    //   if (value != null && value != "") {
    //     var dt = new Date(value);
    //     var y = dt.getFullYear();
    //     var m = dt.getMonth() + 1;
    //     var d = dt.getDate();
    //     if (m < 10) m = "0" + m;
    //     if (d < 10) d = "0" + d;
    //     return y + "-" + m + "-" + d;
    //   }
    // },

    // //按钮查看
    // handleTableRow(row) {
    //   this.openInfo(row);
    // },
    // // 双击查看
    // dbhandle({ row }) {
    //   this.openInfo(row);
    // },

    // openInfo(row) {
    //   //console.log("row:" + JSON.stringify(row));
    //   // console.log("event:" + JSON.stringify(event.label));
    //   // console.log("column:" + JSON.stringify(column));
    //   this.$nextTick(() => {
    //     this.$refs.ddetielwin.init(row);
    //   });
    // },

    sendList(row) {
      var ids = row.id;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.$confirm("操作后不可恢复，是否确认已满足配送条件？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/Distribution/sendList"),
          method: "get",
          params: this.appHttp.adornParams({
            id: ids,
            userId: this.userInfo.user.userName,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: data.msg,
              type: "success",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
        this.getDataList();
        this.dataList1 = [];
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
</style>
