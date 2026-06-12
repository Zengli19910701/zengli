<template>
  <div>
    <div>
      <!-- <div slot="header">
        <vxe-toolbar style="height: 42px; margin-right: 2%;padding-top:2%" 
        custom print export>
        </vxe-toolbar>
      </div> -->
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form
          :inline="true"
          :model="formDataList"
          label-width="88px"
          style="margin-left:15px"
        >
         <div style="display: flex">
           <div style="text-align: left; flex: 1">
          <el-form-item label="物料类别" prop="wllb">
            <el-select
              v-model="formDataList.wllb"
              clearable
              filterable
              default-first-option
              placeholder="请选择物料类别"
              size="small"
              @change="selectwllb"

            >
              <el-option label="设备备件" value="9"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="备件名称" prop="MNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.MNAME"

              placeholder="请输入备件名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="规格型号" prop="GGXH">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.GGXH"
              placeholder="请输入规格型号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="条码/二维码" prop="ERPCODE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ERPCODE"
              placeholder="请输入条码/二维码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="存放地点" prop="PSNOTE">
            <el-select
              clearable
              v-model="formDataList.PSNOTE"
              filterable
              default-first-option
              placeholder="请选择存放地点"
              size="small"
            >
              <el-option
                v-for="item in psNoteData"
                :key="item.PSNOTEW"
                :label="item.PSNOTEW"
                :value="item.PSNOTEW"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <!-- <br />&nbsp; &nbsp; -->
          <el-form-item label="库位编码" prop="PSNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.PSNAME"
              placeholder="请输入库位编码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="序列号" prop="XLH">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.XLH"
              placeholder="请输入序列号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="备件类型" prop="BJLX">
            <el-select
              v-model="formDataList.BJLX"
              clearable
              filterable
              default-first-option
              placeholder="请选择备件类型"
              size="small"
              @change="selectwllb"
            >
              <el-option label="机械" value="机械"></el-option>
              <el-option label="电器" value="电器"></el-option>
              <el-option label="液压" value="液压"></el-option>
              <el-option label="数控" value="数控"></el-option>
              <el-option label="低值易耗" value="低值易耗"></el-option>
              <el-option label="其他" value="其他"></el-option>
            </el-select>
          </el-form-item>
          &nbsp; &nbsp;&nbsp;
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            class="button"
            @click="onSubmit"
            :disabled="ti === '1'"
            style="background-color:#409Eff;color:#fff;margin-left:20px"
            >查 询

          </el-button>
          <el-button
            type="primary"
            class="button2"
            size="mini"
            @click="savePL()"
            :disabled="ti === '1'"
            style="margin-left: 1%;margin-bottom:10px"
            >批量保存
          </el-button>
          </div>
        </div>
        </el-form>

        <div class="slot">
          <vxe-toolbar
            style="
              margin-left: 1%;
              margin-right: 1%;
              padding: 10px 10px 0px 0px;
            "
            custom
            print
            export
          >
          </vxe-toolbar>
          <vxe-table
            style="margin-left: 1%; margin-right: 1%"
            align="center"
            size="mini"
            show-overflow
            export-config
            highlight-current-row
            highlight-current-column
            @checkbox-change="selectionChangeHandle"
            @checkbox-all="selectionChangeHandle"
            resizable
            row-key
            border
            :loading="dataListLoading"
            :edit-config="{ trigger: 'click', mode: 'row' }"
            :data="dataList"
            :print-config="{}"
          >
            <vxe-table-column type="checkbox" width="40" />
            <vxe-table-column
              title="id"
              field="id"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              type="seq"
              title="序号"
              width="60"
            ></vxe-table-column>
            <vxe-table-column
              title="whid"
              field="whid"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              field="erpcode"
              title="条码/二维码"
              sortable
              min-width="7%"
            ></vxe-table-column>
            <vxe-table-column
              field="mname"
              title="备件名称"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="bjlx"
              title="备件类型"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="virtualGGXH"
              title="规格型号"
              min-width="6%"
            ></vxe-table-column>
            <vxe-table-column
              field="xlh"
              title="序列号"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="bjcj"
              title="厂家"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="whname"
              title="库房"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="psname"
              title="库位"
              sortable
              min-width="8%"
            ></vxe-table-column>
            <vxe-table-column
              field="createdate"
              title="最后入库日期"
              sortable
              min-width="7%"
            ></vxe-table-column>
            <vxe-table-column
              field="qty"
              title="库存数量"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              title="出库数量"
              field="outqty"
              min-width="5%"
              :edit-render="{}"
              :show-overflow-tooltip="true"
            >
              <template #edit="{ row }">
                <vxe-input v-model="row.outqty" type="text"></vxe-input>
              </template>
            </vxe-table-column>
            <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              width="90"
              title="操 作"
            >
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="text"
                  title="保存"
                  icon="el-icon-receiving"
                  @click="addPre(scope.row)"
                  >保存
                </el-button>
              </template>
            </vxe-table-column></vxe-table
          ><vxe-pager
            style="margin-left: 1%; margin-right: 1%"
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
      </div>
    </div>
    <div class="bac" style="margin-right: 1%; margin-top: 1%">
      <el-form
        :inline="true"
        :model="formDataList1"
        style="padding-top: 15px; padding-left: 10px"
        label-width="78px"
      >
        <el-form-item label="接收人" required>
          <!-- prop="FSUSER" -->
          <el-input
            class="textinput"
            clearable
            v-model="formDataList1.FSUSER"
            @change="getFSUserData"
            style="width: 120px"
            placeholder="请刷卡"
          >
          </el-input>
          <el-input
            class="textinput"
            readonly
            v-model="formDataList1.FSUSERN"
            style="width: 140px; margin-right: 60px"
          >
          </el-input>
          <el-input
            class="textinput"
            v-if="false"
            v-model="formDataList1.CODE"
            style="width: 1px"
          >
          </el-input> </el-form-item
        >&nbsp; &nbsp;&nbsp;&nbsp;
        <el-form-item label="设备编码" prop="DEVICE">
          <el-select
            clearable
            v-model="formDataList1.DEVICE"
            filterable
            default-first-option
            placeholder="请选择设备编码"
            size="small"
            style="width: 86%"
          >
            <el-option
              v-for="item in DEVICEData"
              :key="item.DEVICEID"
              :label="item.DEVICEIDN"
              :value="item.DEVICEID"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="BZ">
          <el-input
            class="textinput"
            clearable
            v-model="formDataList1.BZ"
            style="width: 160px"
            placeholder="请输入出库备注"
          >
          </el-input>
        </el-form-item>
        <el-button
          type="primary"
          class="button2"
          size="mini"
          @click="preSubmit()"
          style="margin-left: 1.5%;margin-bottom:10px"
          :disabled="ti === '1'"
          >提交出库单
        </el-button>
      </el-form>
      <vxe-table
        style="margin-left: 1%; margin-right: 1%"
        align="center"
        size="mini"
        show-overflow
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        border
        :loading="dataListLoading1"
        :data="dataList1"
      >
        <vxe-table-column type="seq" title="序号" width="60"></vxe-table-column>
        <vxe-table-column
          title="wsid"
          field="wsid"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="mnum"
          field="mnum"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          field="erpcode"
          title="条码/二维码"
        ></vxe-table-column>
        <vxe-table-column field="mname" title="备件名称"></vxe-table-column>
        <vxe-table-column field="bjlx" title="备件类型"></vxe-table-column>
        <vxe-table-column field="ggxh" title="规格型号"></vxe-table-column>
        <vxe-table-column field="xlh" title="序列号"></vxe-table-column>
        <vxe-table-column field="clph" title="厂家"></vxe-table-column>
        <vxe-table-column
          field="whname"
          title="库房"
          sortable
        ></vxe-table-column>
        <vxe-table-column
          field="psname"
          title="库位"
          sortable
        ></vxe-table-column>
        <vxe-table-column field="qty" title="出库数量"></vxe-table-column>
        <vxe-table-column
          field="createdate"
          title="业务日期"
          sortable
        ></vxe-table-column>
        <vxe-table-column field="createuser" title="经办人"></vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="90"
          title="操 作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="撤销"
              icon="el-icon-refresh-left"
              @click="deleteHandle(true, scope.row.wsid, scope.row.erpcode)"
              >撤销
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
      <br />
    </div>
  </div>
</template>

<script>
export default {
  name: "materialOutsbbj",
  data() {
    return {
      psNoteData: [],
      FSUserData: [],
      DEVICEData: [],
      psNoteable: false,
      tempID: "",
      formDataList: {
        wllb: "9",
        MNAME: "",
        ARCODICE: "",
        GGXH: "",
        ERPCODE: "",
        PSNOTE: "",
        PSNAME: "",
        XLH: "",
        BJLX: "",
      },
      formDataList1: {
        FSUSER: "",
        FSUSERN: "",
        CODE: "",
        OUTSTATUS: "10",
        BZ: "",
        DEVICE: "",
      },
      //勾选传到后台的数据
      paramss: [],
      paramssid: "",
      paramssqty: "",
      paramssrealqty: "",
      ti: "0",
      department: true,
      dataList: [],
      dataList1: [],
      dataListLoading: false,
      dataListLoading1: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      // dataRule: {
      //   // FSUSER: [{ required: true, message: "", trigger: "" }],
      //   DEVICE: [
      //     { required: true, message: "设备编号不能为空", trigger: "blur" },
      //   ],
      //   // TOOL: [
      //   //   { required: true, message: "转运工具不能为空", trigger: "blur" },
      //   // ],
      // },
    };
  },
  created() {
    //console.log("23242454555555555555555555");
    this.getDataList1();
    this.getpsNoteData();
    this.getDEVICEData();
  },
  methods: {
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      this.paramssid = [];
      this.paramssqty = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramssid.push(val.records[i].id);
        this.paramssqty.push(val.records[i].outqty);
      }
      this.paramss = val.records;
    },
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
      this.getDataList1();
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
        this.getDataList1();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    getDataList() {
      this.dataList = [];
      this.dataList1 = [];
      this.dataListLoading = true;
      this.ti = "1";
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      console.log(this.userInfo);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            console.log("12345611111" + JSON.stringify(this.dataList));
            this.total = data.page.total;
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
          this.total = 0;
        }
        this.dataListLoading = false;
        this.ti = "0";
      });
    },

    getDataList1() {
      this.dataList1 = [];
      this.dataListLoading1 = true;
      this.ti = "1";
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/preList"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList1 = data.map.preList;
            this.department = data.map.depart;
          } else {
            this.dataList1 = [];
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading1 = false;
        this.ti = "0";
      });
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
      this.getDataList1();
    },

    preSubmit() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.formDataList1.CODE.length == 0) {
        alert("请将数据填写完整");
        return;
      }
      this.ti = "1";
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/Submitpreinfo"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          tempID: this.tempID,
          TOPOSITION: "",
          FSUSER: this.formDataList1.CODE,
          OUTSTATUS: this.formDataList1.DEVICE,
          TOOL: "",
          BZ: this.formDataList1.BZ,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.tempID = data.map.tempID;
          this.getDataList1();
          this.getDataList();
          alert(data.map.meg);
        } else {
          this.tempID = data.map.tempID;
          this.getDataList1();
          this.getDataList();
          alert(data.map.meg);
        }
        this.ti = "0";
        this.dataListLoading = false;
        this.dataListLoading1 = false;
      });
      this.formDataList1.FSUSER = "";
      this.formDataList1.FSUSERN = "";
      this.formDataList1.BZ = "";
      this.formDataList1.OUTSTATUS = "10";
      this.formDataList1.DEVICE = "";
    },

    addPre(row) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      console.log("111111111row：" + JSON.stringify(row));
      if (row.qty < row.outqty) {
        alert("出库数量大于库存数量！");
        return;
      }
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      this.ti = "1";
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/addToprelist"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          ARCODICE: row.mnum,
          qty: row.outqty,
          wllb: row.whid,
          psName: row.psname,
          erpCode: row.erpcode,
          COCODICE: "无",
          PROJECTNUMBER: "",
          OLCodice: "无",
          xlh: row.xlh,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.msg == "保存成功!") {
            this.getDataList1();
            this.getDataList();
          } else {
            this.getDataList();
            this.getDataList1();
            alert(data.msg);
          }
        }
        this.ti = "0";
        // this.dataListLoading = false;
        // this.dataListLoading1 = false;
      });
    },

    savePL() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.paramss.length == 0) {
        alert("请选择要批量保存的记录");
        return;
      }
      this.ti = "1";
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/addToprelistpl"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          idlist: JSON.stringify(this.paramssid),
          outqtylist: JSON.stringify(this.paramssqty),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.msg == "保存成功!") {
            this.getDataList1();
            this.getDataList();
          } else {
            this.getDataList1();
            alert(data.msg);
          }
        }
        this.ti = "0";
        // this.dataListLoading = false;
        // this.dataListLoading1 = false;
      });
      this.paramss = [];
      this.paramssid = [];
      this.paramssqty = [];
    },

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      console.log("44444444444:" + this.formDataList1.FSUSER);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          usercard: this.formDataList1.FSUSER,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.formDataList1.FSUSERN = data.map.fsusern;
            this.formDataList1.CODE = data.map.code;
          } else {
            this.formDataList1.FSUSERN = "";
            this.formDataList1.CODE = "";
          }
        } else {
          this.formDataList1.FSUSERN = "";
          this.formDataList1.CODE = "";
        }
      });
    },

    getDEVICEData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/getDEVICEData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.DEVICEData = data.map.devicelist;
            console.log(
              "yyyyyyyyyyyyyyyyyyyy:" + JSON.stringify(this.DEVICEData)
            );
          } else {
            this.DEVICEData = [];
          }
        } else {
          this.DEVICEData = [];
        }
      });
    },

    getpsNoteData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/getNoteData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: this.formDataList.wllb,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNoteData = data.map.psNotelist;
            console.log(
              "yyyyyyyyyyyyyyyyyyyy:" + JSON.stringify(this.psNoteData)
            );
          } else {
            this.psNoteData = [];
          }
        } else {
          this.psNoteData = [];
        }
      });
    },

    selectwllb(val) {
      this.wllb = val;
      this.formDataList.PSNOTE = "";
      this.psNoteData = [];
      this.getpsNoteData();
    },
    selectpsNote(val) {
      this.PSNOTE = val;
      //this.getpsNameData();
    },
    selectOUTSTATUS(val) {
      this.OUTSTATUS = val;
    },
    selectFSUser(val) {
      this.FSUSER = val;
    },

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
      let ids = id;
      let names = name;

      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对条码为&nbsp ${names} &nbsp的物料进行撤销操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/materialOut"),
            method: "delete",
            data: this.appHttp.adornParams(ids),
          }).then((result) => {
            let data = result.data;
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: "操作成功",
                type: "success",
                //duration: 1500,
                onClose: () => {},
              });
              this.getDataList1();
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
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
/* .button {
  color: #2d6be9;
  background-color: #eaf0fc;
  border-color: #eaf0fc;
  width: 80px;
} */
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