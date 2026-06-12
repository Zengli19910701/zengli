<template>
  <single-page>
   
      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form
          :inline="true"
          :model="formDataList"
          label-width="88px"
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
              <el-option label="材料" value="4"></el-option>
              <el-option label="成品/配套件" value="6"></el-option>
              <el-option label="刀具工装" value="8"></el-option>
              <el-option label="设备备件" value="9"></el-option>
              <el-option label="半成品" value="11"></el-option>
              <el-option label="废品" value="14"></el-option>
              <el-option label="售后备件" value="17"></el-option>
            </el-select>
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
          <!-- <el-form-item label="库房" prop="WHID">
            <el-select
              v-model="formDataList.WHID"
              clearable
              filterable
              default-first-option
              placeholder="请选择库房"
              size="small"
              @change="selectWHID"
              
            >
              <el-option label="材料库" value="4"></el-option>
              <el-option label="成品/配套库" value="6"></el-option>
              <el-option label="成品库" value="7"></el-option>
              <el-option label="刀具工装库" value="8"></el-option>
              <el-option label="设备备件库" value="9"></el-option>
              <el-option label="半成品库" value="11"></el-option>
              <el-option label="废品库" value="14"></el-option>
              <el-option label="售后备件库" value="17"></el-option>
            </el-select>
          </el-form-item> -->
          <el-form-item label="库位编码" prop="PSNAME">
            <el-input
             
              clearable
              v-model="formDataList.PSNAME"
              
              placeholder="请输入库位编码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <!-- <el-form-item label="入库单号" prop="ORDERWMS">
            <el-input
             
              clearable
              v-model="formDataList.ORDERWMS"
              
              placeholder="请输入入库单号"
            >
            </el-input>
          </el-form-item> -->
          <el-form-item label="工号编码" prop="COCODICE">
            <el-input
             
              clearable
              v-model="formDataList.COCODICE"
              
              placeholder="请输入工号编码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="条码/二维码" prop="ERPCODE">
            <el-input
             
              clearable
              v-model="formDataList.ERPCODE"
              
              placeholder="请输入条码/二维码"
              @keyup.enter.native="onSubmit"
            >
            </el-input> </el-form-item
          >
          <el-form-item label="物料名称" prop="MNAME">
            <el-input
             
              clearable
              v-model="formDataList.MNAME"
              
              placeholder="请输入物料名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="图号" prop="TH">
            <el-input
             
              clearable
              v-model="formDataList.TH"
              
              placeholder="请输入图号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="规格型号" prop="GGXH">
            <el-input
             
              clearable
              v-model="formDataList.GGXH"
              
              placeholder="请输入规格型号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          &nbsp; &nbsp;&nbsp;
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            @click="onSubmit"
            style="background-color:#409Eff;color:#fff;margin-left:20px;margin-bottom:10px"
            >查 询
          </el-button>
          <!-- <div style="display:inline-block;float:right">     
      <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          
          <template v-slot:tools>
              </template>
        </vxe-toolbar></div> -->

                </div>
              </div>
        </el-form>
      </div>

    <div slot="body">
      <vxe-toolbar
      style="padding:10px 10px 0px 0px"
       custom print export :refresh="{ query: this.getDataList }">
        </vxe-toolbar>


        <vxe-table
      
          align="center"
          size="mini"
          slot="body"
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
            width="55"
          ></vxe-table-column>
          <vxe-table-column
            title="kcid"
            field="kcid"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="whid"
            field="whid"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="arcodice"
            field="arcodice"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="department"
            field="department"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            title="jldw"
            field="jldw"
            :visible="false"
          ></vxe-table-column>
          <vxe-table-column
            field="erpcode"
            title="条码/二维码"
            sortable
          ></vxe-table-column>
          <vxe-table-column
            field="cocodice"
            title="工号编码"
          ></vxe-table-column>
           <vxe-table-column
            field="projectname"
            title="工号名称"
          ></vxe-table-column>
          <!-- <vxe-table-column
            width="115px"
            field="orderwms"
            title="入库单号"
          ></vxe-table-column> -->
          <vxe-table-column field="mname" title="物料名称"></vxe-table-column>
          <vxe-table-column field="virtualGGXH" title="图号" min-width="4%"></vxe-table-column>
          <vxe-table-column field="ggxh" title="规格型号"></vxe-table-column>
          <vxe-table-column field="clph" title="材料牌号"></vxe-table-column>
          <vxe-table-column field="olcodice" title="批次号"></vxe-table-column>
          <vxe-table-column
            field="whname"
            title="库房"
            width="90px"
            sortable
          ></vxe-table-column>
          <vxe-table-column
            field="psname"
            title="库位"
            width="170px"
            sortable
          ></vxe-table-column>
          <vxe-table-column
            field="qty"
            title="库存数量"
            width="85px"
          ></vxe-table-column>
          <vxe-table-column
            title="盘点数量"
            width="85px"
            field="pdqty"
            :edit-render="{}"
            :show-overflow-tooltip="true"
          >
            <template #edit="{ row }">
              <vxe-input v-model="row.pdqty" type="text"></vxe-input>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="实际库位"
            field="pdpsname"
            :edit-render="{}"
            :show-overflow-tooltip="true"
          >
            <template #edit="{ row }">
              <vxe-input v-model="row.pdpsname" type="text"></vxe-input>
            </template>
          </vxe-table-column>
          <!-- <vxe-table-column
            width="95px"
            title="库位搜索框"
            field="pdpsname"
            :edit-render="{}"
            :show-overflow-tooltip="true"
          >
            <template #edit="{ row }">
              <vxe-input
                size="mini"
                v-model="selps"
                @blur="selectpsname"
                type="text"
              ></vxe-input>
            </template>
          </vxe-table-column>
          <vxe-table-column
            width="155px"
            title="实际库位"
            field="pdpsname"
            :edit-render="{}"
            :show-overflow-tooltip="true"
          >
            <template #edit="{ row }">
              <vxe-select
                filterable="true"
                clearable
                transfer
                v-model="row.pdpsname"
                size="mini"
              >
                <vxe-option
                  v-for="item in psNameData"
                  :key="item.PSNAMEN"
                  :label="item.PSNAMEN"
                  :value="item.PSNAMEN"
                >
                </vxe-option>
              </vxe-select>
            </template>
          </vxe-table-column> -->
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="80"
            title="操 作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                title="保存"
                icon="el-icon-receiving"
                @click="addOrUpdateHandle(scope.row)"
                >保存
              </el-button>
            </template>
          </vxe-table-column></vxe-table
        ><vxe-pager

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
</template>

<script>
export default {
  name: "wareInventory",
  data() {
    return {
      selps: "",
      psNameData: [],
      formDataList: {
        wllb: "",
        PSNOTE: "",
        PSNAME: "",
        ORDERWMS: "",
        COCODICE: "",
        ERPCODE: "",
        MNAME: "",
        GGXH: "",
        TH: "",
      },
      dataList: [],
      psNoteData: [],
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
    };
  },
  created() {
    //this.getpsNameData();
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
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareInventory"),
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
            //this.getpsNameData();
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
          // this.dataList1 = [];
        }
        this.dataListLoading = false;
      });
    },

    addOrUpdateHandle(row) {
      //console.log("1111111pdpsname:" + row.pdpsname);
      if (row.pdqty < 0) {
        alert("盘点数量不能小于零！");
        return;
      }
      this.dataListLoading = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareInventory/saveInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: row.whid,
          COCODICE: row.cocodice,
          PROJECTNUMBER: row.virtualGGXH,
          KCID: row.kcid,
          erpCode: row.erpcode,
          OLCodice: row.olcodice,
          qty: row.qty,
          pdqty: row.pdqty,
          psName: row.psname,
          pdpsname: row.pdpsname.replace(/\s*/g, ""),
          department: row.department,
          ARCODICE: row.arcodice,
          MNAME: row.mname,
          JLDW: row.jldw,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          alert(data.msg);
        }
        this.dataListLoading = false;
      });
    },

    selectwllb(val) {
      this.wllb = val;
      this.formDataList.PSNOTE = "";
      this.getpsNoteData();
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
            console.log("TTTTTTTTTTTTT:" + JSON.stringify(this.psNoteData));
          } else {
            this.psNoteData = [];
          }
        } else {
          this.psNoteData = [];
        }
      });
    },

    // selectpsname() {
    //   //selps
    //   this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    //   this.appHttp({
    //     url: this.appHttp.adornAppUrl("/wareInventory/selpsNameData"),
    //     method: "get",
    //     params: this.appHttp.adornParams({
    //       userId: this.userInfo.user.userName,
    //       wllb: this.formDataList.wllb,
    //       selps: this.selps,
    //     }),
    //   }).then(({ data }) => {
    //     if (data && data.code === 40000) {
    //       if (data.map !== undefined) {
    //         this.psNameData = data.map.psNamelist;
    //         console.log("555555555555:" + JSON.stringify(this.psNameData));
    //       } else {
    //         this.psNameData = [];
    //       }
    //     } else {
    //       this.psNameData = [];
    //     }
    //   });
    // },

    // getpsNameData() {
    //   this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    //   this.appHttp({
    //     url: this.appHttp.adornAppUrl("/wareInventory/getpsNameData"),
    //     method: "get",
    //     params: this.appHttp.adornParams({
    //       userId: this.userInfo.user.userName,
    //       wllb: this.formDataList.wllb,
    //     }),
    //   }).then(({ data }) => {
    //     if (data && data.code === 40000) {
    //       if (data.map !== undefined) {
    //         this.psNameData = data.map.psNamelist;
    //         console.log("33333333333:" + JSON.stringify(this.psNameData));
    //       } else {
    //         this.psNameData = [];
    //       }
    //     } else {
    //       this.psNameData = [];
    //     }
    //   });
    // },

    onSubmit() {
      this.current = 1;
      this.getDataList();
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