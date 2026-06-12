<template>
  <div>
    <div class="bac">
      <div slot="header">
        <vxe-toolbar
          style="height: 42px; padding-right: 10px"
          custom
          print
          export
        
        >
        </vxe-toolbar>
      </div>
      <div>
        <el-form
          :inline="true"
          :model="formDataList"
          label-width="87px"
          style="padding-top: 15px"
        >
          &nbsp; &nbsp;
          <el-form-item label="物料类别" prop="wllb">
            <el-select
              v-model="formDataList.wllb"
              clearable="true"
              filterable="true"
              default-first-option="true"
              placeholder="请选择物料类别"
              size="small"
              @change="selectwllb"
              style="width: 90%"
            >
              <el-option label="材料" value="4"></el-option>
              <el-option label="成品/配套件" value="6"></el-option>
              <el-option label="成品件" value="7"></el-option>
              <el-option label="刀具工装" value="8"></el-option>
              <el-option label="设备备件" value="9"></el-option>
              <el-option label="半成品" value="11"></el-option>
              <el-option label="废品" value="14"></el-option>
              <el-option label="售后备件" value="17"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="项目号" prop="COCODICE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.COCODICE"
              style="width: 90%"
              placeholder="请输入项目号"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料名称" prop="MNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.MNAME"
              style="width: 90%"
              placeholder="请输入物料名称"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="图号" prop="ARCODICE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ARCODICE"
              style="width: 90%"
              placeholder="请输入图号"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="规格型号" prop="GGXH">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.GGXH"
              style="width: 90%"
              placeholder="请输入规格型号"
            >
            </el-input> </el-form-item
          ><br />
          &nbsp; &nbsp;<el-form-item label="条码/二维码" prop="ERPCODE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ERPCODE"
              style="width: 90%"
              placeholder="请输入条码/二维码"
            >
            </el-input> </el-form-item
          ><el-form-item label="批次号" prop="OLCODICE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.OLCODICE"
              style="width: 90%"
              placeholder="请输入批次号"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="存放地点" prop="PSNOTE">
            <el-select
              clearable="true"
              v-model="formDataList.PSNOTE"
              filterable="true"
              default-first-option="true"
              placeholder="请先选择物料类别"
              size="small"
              @change="selectpsNote"
              :disabled="psNoteable"
              style="width: 90%"
            >
              <el-option
                v-for="item in psNoteData"
                :key="item.PSNOTE"
                :label="item.PS_NOTE"
                :value="item.PSNOTE"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="库位编码">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.PSNAME"
              style="width: 90%"
              placeholder="请输入库位编码"
            >
            </el-input>
          </el-form-item>
          &nbsp; &nbsp;&nbsp;
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            class="button"
            @click="onSubmit"
            style="padding-top: 8px"
            >查询
          </el-button>
        </el-form>

        <vxe-table
          style="margin-left: 1%;margin-right: 1%"
          align="center"
          size="mini"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          border
          :loading="dataListLoading"
          :edit-config="{ trigger: 'click', mode: 'row' }"
          :data="dataList"
        >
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
            title="olcodice"
            field="olcodice"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="arcodice"
            field="arcodice"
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
          <vxe-table-column field="cocodice" title="项目号"></vxe-table-column>
          <vxe-table-column
            field="orderwms"
            title="入库单号"
          ></vxe-table-column>
          <vxe-table-column field="mname" title="物料名称"></vxe-table-column>
          <vxe-table-column
            field="virtualGGXH"
            title="图号/规格型号"
          ></vxe-table-column>
          <vxe-table-column field="whname" title="库房"></vxe-table-column>
          <vxe-table-column field="psname" title="库位"></vxe-table-column>
          <vxe-table-column
            field="createdate"
            title="最后入库日期"
          ></vxe-table-column>
          <vxe-table-column field="qty" title="库存数量"></vxe-table-column>
          <vxe-table-column
            title="出库数量"
            field="outqty"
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
            title="操作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                title="保存"
                @click="addPre(scope.row)"
                >保存
              </el-button>
            </template>
          </vxe-table-column></vxe-table
        ><vxe-pager
          style="margin-left: 1%;margin-right: 1%"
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
    <div class="bac" style="margin-left: 1%; margin-top: 1%">
      <el-form
        :inline="true"
        :rules="dataRule"
        :model="formDataList1"
        label-width="87px"
        style="padding-top: 15px"
      >
        &nbsp; &nbsp;<el-form-item label="出库目的地" prop="TOPOSITION">
          <el-input
            class="textinput"
            clearable
            v-model="formDataList1.TOPOSITION"
            style="width: 90%"
            placeholder="请输入出库目的地"
          >
          </el-input> </el-form-item
        ><el-form-item label="接收人" prop="FSUSER">
          <el-select
            v-model="formDataList1.FSUSER"
            clearable="true"
            filterable="true"
            default-first-option="true"
            placeholder="请选择入库接收人"
            size="small"
            @change="selectFSUser"
            style="width: 90%"
          >
            <el-option
              v-for="item in FSUserData"
              :key="item.FSUSER"
              :label="item.FSUSERN"
              :value="item.FSUSER"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="业务类型" prop="OUTSTATUS">
          <el-select
            v-model="formDataList1.OUTSTATUS"
            clearable="true"
            filterable="true"
            default-first-option="true"
            placeholder="请选择业务类型"
            size="small"
            @change="selectOUTSTATUS"
            style="width: 90%"
          >
            <el-option label="发料出库" value="10"></el-option>
            <el-option label="流转出库" value="8"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="转运工具" prop="TOOL">
            <el-select
              clearable
              v-model="formDataList1.TOOL"
              filterable
              default-first-option
              placeholder="请选择转运工具"
              size="small"
              @change="selectTOOL"
              style="width: 90%"
            >
              <el-option label="手推车" value="手推车"></el-option>
              <el-option label="平板车" value="平板车"></el-option>
              <el-option label="电瓶车" value="电瓶车"></el-option>
              <el-option label="叉车" value="叉车"></el-option>
              <el-option label="行车" value="行车"></el-option>
              <el-option label="值班车" value="值班车"></el-option>
              <el-option label="人工" value="人工"></el-option>
              <el-option label="其他" value="其他"></el-option>
            </el-select>
          </el-form-item>
        <el-button
          type="primary"
          class="button2"
          size="mini"
          @click="preSubmit()"
          style="margin-left: 1.5%"
          >提交入库单
        </el-button></el-form
      >
      <vxe-table
        style="margin-left: 1%;margin-right: 1%"
        align="center"
        size="mini"
        show-overflow
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        border
        :loading="dataListLoading"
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
        <vxe-table-column field="cocodice" title="项目号"></vxe-table-column>
        <vxe-table-column field="olcodice" title="批次号"></vxe-table-column>
        <vxe-table-column field="mname" title="物料名称"></vxe-table-column>
        <vxe-table-column
          field="virtualGGXH"
          title="图号/规格型号"
        ></vxe-table-column>
        <vxe-table-column field="whname" title="库房"></vxe-table-column>
        <vxe-table-column field="psname" title="库位"></vxe-table-column>
        <vxe-table-column field="qty" title="出库数量"></vxe-table-column>
        <vxe-table-column
          field="createdate"
          title="业务日期"
        ></vxe-table-column>
        <vxe-table-column field="createuser" title="经办人"></vxe-table-column>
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
              title="撤销"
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
  name: "materialOut",
  data() {
    return {
      psNoteData: [],
      FSUserData: [],
      psNoteable: false,
      formDataList: {
        wllb: "",
        COCODICE: "",
        MNAME: "",
        ARCODICE: "",
        GGXH: "",
        ERPCODE: "",
        PSNOTE: "",
        OLCODICE: "",
        PSNAME: "",
      },
      formDataList1: {
        TOPOSITION: "",
        FSUSER: "",
        OUTSTATUS: "",
        TOOL:""
      },
      dataList: [],
      dataList1: [],
      dataListLoading: false,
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
      dataRule: {
        FSUSER: [
          { required: true, message: "接收人不能为空", trigger: "blur" },
        ],
        OUTSTATUS: [
          { required: true, message: "业务类型不能为空", trigger: "blur" },
        ],
        TOOL: [
          { required: true, message: "转运工具不能为空", trigger: "blur" },
        ],
      },
    };
  },
  created() {
    console.log("23242454555555555555555555");
    this.getDataList1();
    this.getFSUserData();
    this.getpsNoteData();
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

    getDataList() {
      this.dataList = [];
      this.dataList1 = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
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
          if (data.map !== undefined) {
            this.dataList = data.map.InfoList;
            this.total = data.map.total;
            // this.dataList1 = data.map.preList;
            console.log(
              "1111111this.dataList:" + JSON.stringify(this.dataList)
            );
            console.log(
              "2222222this.dataList1:" + JSON.stringify(this.dataList1)
            );
          } else {
            this.dataList = [];
            this.total = 0;
            // this.dataList1 = [];
          }
        } else {
          this.dataList = [];
          this.total = 0;
          // this.dataList1 = [];
        }
        this.dataListLoading = false;
      });
    },

    getDataList1() {
      this.dataList1 = [];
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
            console.log(
              "333333333this.dataList1:" + JSON.stringify(this.dataList1)
            );
          } else {
            this.dataList1 = [];
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },

    onSubmit() {
      this.getDataList();
    },

    preSubmit() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (
        this.formDataList1.FSUSER.length == 0 ||
        this.formDataList1.OUTSTATUS.length == 0
      ) {
        alert("请将数据填写完整");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/Submitpreinfo"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          TOPOSITION: this.formDataList1.TOPOSITION,
          FSUSER: this.formDataList1.FSUSER,
          OUTSTATUS: this.formDataList1.OUTSTATUS,
          TOOL:this.formDataList1.TOOL
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList1();
          alert(data.msg);
        }
      });
      // alert("保存");
    },

    addPre(row) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      console.log("111111111row：" + JSON.stringify(row));
      if (row.qty < row.outqty) {
        alert("出库数量大于库存数量！");
        return;
      }
      //console.log("123456paramss" + JSON.stringify(this.paramss));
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
          COCODICE: row.cocodice,
          PROJECTNUMBER: row.arcodice,
          OLCodice: row.olcodice,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList1();
          alert(data.msg);
        }
      });
    },

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialOut/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.FSUserData = data.map.FSUsernlist;
            console.log("44444444444:" + JSON.stringify(this.FSUserData));
          } else {
            this.FSUserData = [];
          }
        } else {
          this.FSUserData = [];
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
            console.log("22222222222:" + JSON.stringify(this.psNoteData));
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
      //this.psNoteable = false;
      this.formDataList.PSNOTE = "";
      //this.formDataList.PSNAME = "";
      this.psNoteData = [];
      //this.psNameable = [];
      this.getpsNoteData();
    },
    selectpsNote(val) {
      this.PSNOTE = val;
      // this.psNameable = false;
      // this.formDataList.PSNAME = "";
      this.getpsNameData();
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