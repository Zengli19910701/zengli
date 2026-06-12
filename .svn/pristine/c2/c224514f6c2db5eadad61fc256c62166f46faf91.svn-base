<template>
  <article class="bac">
    <single-page>
      <!-- <div slot="header">
        <vxe-toolbar
          style="height: 38px; margin-right: 1%"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
        </vxe-toolbar>
      </div> -->
      <div slot="header" class="plist">
        <el-form
          :inline="true"
          :model="formDataList"
          label-width="88px"
          :rules="dataRule"
          style="margin:10px 0px 0px 10px"
        >
          <el-form-item label="工号名称" prop="GH">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.GH"
              placeholder="请输入工号名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="零件名称" prop="MNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.MNAME"
              placeholder="请输入零件名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="单件编号" prop="ERPCODE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ERPCODE"
              placeholder="请输入单件编号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="批次号" prop="OLCODICE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.OLCODICE"
              placeholder="请输入批次号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="零件图号" prop="TH">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.TH"
              placeholder="请输入零件图号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="库位编码" prop="PSNAME">
            <el-select
              clearable
              v-model="formDataList.PSNAME"
              filterable
              default-first-option
              placeholder="请先选择库位编码"
              size="small"
              :filter-method="filterCheckps"
              collapse-tags
            >
              <el-option
                v-for="item in psNameData30"
                :key="item.PSNAMEN"
                :label="item.PSNAMEN"
                :value="item.PSNAMEN"
              >
              </el-option>
              <el-option
                v-if="psNameData30.length === 30 && psNameData.length > 30"
                value="tip"
                disabled
              >
                <span class="gray">只显示前30条数据,更多请输入查询</span>
              </el-option>
            </el-select>
          </el-form-item>
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            class="button"
            @click="onSubmit"
            style="background-color:#409Eff;color:#fff;margin-left:40px;margin-bottom:10px"
            >查 询
          </el-button>
          <br />
          <div class="box1s"></div>
          <br />
          <el-form-item label="备注" prop="PSNOTE" style="">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.PSNOTE"
              placeholder="请输入备注"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="移入库位" prop="PSNAMER">
            <el-select
              clearable
              v-model="formDataList.PSNAMER"
              filterable
              default-first-option
              placeholder="请选择移入库位"
              size="small"
              :filter-method="filterCheckps"
              collapse-tags
            >
              <el-option
                v-for="item in psNameData30"
                :key="item.PSNAMEN"
                :label="item.PSNAMEN"
                :value="item.PSNAMEN"
              >
              </el-option>
              <el-option
                v-if="psNameData30.length === 30 && psNameData.length > 30"
                value="tip"
                disabled
              >
                <span class="gray">只显示前30条数据,更多请输入查询</span>
              </el-option>
            </el-select>
          </el-form-item>
          <el-button
            type="primary"
            class="button2"
            size="mini"
            @click="saveList()"
            style="margin-left:40px;"
            >入库
          </el-button>
          <el-button
            type="primary"
            class="button2"
            size="mini"
            style="margin-left: 32px"
            @click="outList()"
            >出库
          </el-button>
        </el-form>
      </div>

    <div slot="body">
      <vxe-toolbar
      style="padding:10px 10px 0px 0px"
       custom print export :refresh="{ query: this.getDataList }">
        </vxe-toolbar>

      <vxe-table
        slot="body"
        align="center"
        size="mini"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataList"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
      >
        <vxe-table-column type="checkbox" width="60" />
        <vxe-table-column
          title="id"
          field="id"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column type="seq" title="序号" width="60"></vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="cocodice"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单件编号"
          field="erpcode"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="arcodice"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="mname"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="批次号"
          field="olcodice"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="库位编码"
          field="psname"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="库存数量"
          field="qty"
          :show-overflow-tooltip="true"
        >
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

<script>
export default {
  name: "batchTransfer",
  data() {
    return {
      psNoteData: [],
      psNameData: [],
      psNameData30: [],
      formDataList: {
        GH: "",
        MNAME: "",
        ERPCODE: "",
        OLCODICE: "",
        TH: "",
        PSNAME: "",
        PSNAMER: "",
        PSNOTE: "",
      },
      dataList: [],
      //勾选传到后台的数据
      paramss: [],
      paramssid: "",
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
        PSNAMER: [
          { required: true, message: "移入库位不能为空", trigger: "blur" },
        ],
      },
    };
  },
  created() {
    // this.getDataList();
    this.getpsNameData();
  },
  methods: {
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      this.paramssid = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramssid.push(val.records[i].id);
      }
      this.paramss = val.records;
    },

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
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareInventory/getlist"),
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
            this.total = data.page.total;
            console.log(JSON.stringify(this.dataList));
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

    getpsNameData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareInventory/getpsNameData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: "11",
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNameData = data.map.psNamelist;
            this.psNameData30 = data.map.psNamelist.slice(0, 30);
            console.log("33333333333:" + JSON.stringify(this.psNameData));
          } else {
            this.psNameData = [];
            this.psNameData30 = [];
          }
        } else {
          this.psNameData = [];
          this.psNameData30 = [];
        }
      });
    },

    filterCheckps(query = "") {
      var list = this.psNameData.filter((item) => {
        return item.PSNAMEN && item.PSNAMEN.includes(query);
      });
      if (list.length > 30) {
        this.psNameData30 = list.slice(0, 30);
      } else {
        this.psNameData30 = list;
      }
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
    },

    saveList() {
      if (this.paramss.length == 0) {
        alert("请选择要移库的记录");
        return;
      }
      if (this.formDataList.PSNAMER.length == 0) {
        alert("移入库位为空！");
        return;
      }
      this.dataListLoading = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //console.log("111111111：" + this.userInfo);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareInventory/saveList"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          idlist: JSON.stringify(this.paramssid),
          psname: this.formDataList.PSNAMER,
          bz: this.formDataList.PSNOTE,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          alert(data.msg);
        } else {
          this.getDataList();
          alert(data.msg);
        }
        //this.dataListLoading = false;
      });
      this.paramss = [];
      this.paramssid = [];
    },

    outList() {
      if (this.paramss.length == 0) {
        alert("请选择要出库的记录");
        return;
      }
      this.dataListLoading = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //console.log("111111111：" + this.userInfo);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareInventory/outList"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          idlist: JSON.stringify(this.paramssid),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          alert(data.msg);
        } else {
          this.getDataList();
          alert(data.msg);
        }
        //this.dataListLoading = false;
      });
      this.paramss = [];
      this.paramssid = [];
    },
  },
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

.el-collapse-item__header {
  font-size: 12px;
  color: gray;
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
  width: 80px;
}
.button3 {
  color: black;
  border-color: rgb(179, 179, 179);
  background-color: #fff;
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
.box1s {
  /* ↑ */
  border-top: 0.5px solid rgb(199, 196, 196);
}
</style>