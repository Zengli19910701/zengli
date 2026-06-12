<template>
  <article v-if="buttonFlag === '2'">
    <single-page>
      <div slot="header" class="plist">
        <div >
          <el-form
            :inline="true"
            :model="formDataList"
            label-width="88px"
          >
           <div style="display: flex">
                <div style="text-align: left; flex: 1">
            <el-form-item label="工号名称" prop="PROJECTNAME">
              <el-input
                
                clearable
                v-model="formDataList.PROJECTNAME"
                placeholder="请输入工号名称"
                @keyup.enter.native="onSubmit"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="领料单号" prop="PICKINGNO">
              <el-input
                
                clearable
                v-model="formDataList.PICKINGNO"
                placeholder="请输入领料单号"
                @keyup.enter.native="onSubmit"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="物料编码" prop="HIDEFLAG">
              <el-input
                
                clearable
                v-model="formDataList.HIDEFLAG"
                placeholder="请输入物料编码"
                @keyup.enter.native="onSubmit"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="物料名称" prop="REMARK">
              <el-input
                
                clearable
                v-model="formDataList.REMARK"
                placeholder="请输入物料名称"
                @keyup.enter.native="onSubmit"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="规格型号" prop="TECVERSIONID">
              <el-input
                
                clearable
                v-model="formDataList.TECVERSIONID"
                placeholder="请输入规格型号"
                @keyup.enter.native="onSubmit"
              >
              </el-input> </el-form-item
            >
            <el-button
              type="primary"
              icon="el-icon-search"
              round
              @click="onSubmit"
              style="background-color:#409Eff;color:#fff;margin-left:40px"
              >查询
            </el-button>
            </div>
              </div>
              <br>
          </el-form>
          <vxe-table
            slot="body"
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
              title="plid"
              field="plid"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              field="projectname"
              title="工号名称"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="pickingno"
              title="领料单号"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="hideflag"
              title="物料编码"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="remark"
              title="物料名称"
            ></vxe-table-column>
            <vxe-table-column field="arcodice" title="图号"></vxe-table-column>
            <vxe-table-column
              field="tecversionid"
              title="规格型号"
            ></vxe-table-column>
            <vxe-table-column field="erpwar" title="ERP库房"></vxe-table-column>
            <vxe-table-column
              field="qty"
              title="数量"
              width="75px"
            ></vxe-table-column>
            <vxe-table-column
              field="whid"
              :edit-render="{}"
              :show-overflow-tooltip="true"
              title="入库库房"
            >
              <template #edit="{ row }">
                <vxe-select
                  v-model="row.whid"
                  width="85px"
                  clearable
                  filterable
                  transfer
                  size="mini"
                  @change="selectWHID"
                >
                  <vxe-option label="材料库" value="材料库"></vxe-option>
                  <vxe-option
                    label="成品/配套库"
                    value="成品/配套库"
                  ></vxe-option>
                  <vxe-option label="成品库" value="成品库"></vxe-option>
                  <vxe-option
                    label="刀具工装库"
                    value="刀具工装库"
                  ></vxe-option>
                  <vxe-option
                    label="设备备件库"
                    value="设备备件库"
                  ></vxe-option>
                  <vxe-option label="半成品库" value="半成品库"></vxe-option>
                  <vxe-option label="废品库" value="废品库"></vxe-option>
                  <vxe-option
                    label="售后备件库"
                    value="17"
                  ></vxe-option> </vxe-select
              ></template>
            </vxe-table-column>

            <!-- <vxe-table-column
              title="入库数量"
              field="rkqty"
              :edit-render="{}"
              :show-overflow-tooltip="true"
            >
              <template #edit="{ row }">
                <vxe-input v-model="row.rkqty" type="text"></vxe-input>
              </template>
            </vxe-table-column> -->
            <!-- <vxe-table-column
              field="dbQtanec"
              title="入库库位"
            ></vxe-table-column> -->
            <vxe-table-column
              width="95px"
              title="库位搜索框"
              field="selps"
              :edit-render="{}"
              :show-overflow-tooltip="true"
            >
              <template #edit="{ row }">
                <vxe-input
                  size="mini"
                  v-model="selps"
                  @blur="selectpsname()"
                  type="text"
                ></vxe-input>
              </template>
            </vxe-table-column>
            <vxe-table-column
              width="155px"
              title="入库库位"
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
            </vxe-table-column>
            <!-- <vxe-table-column
              width="185px"
              title="入库库位"
              field="pdpsname"
              :edit-render="{}"
              :show-overflow-tooltip="true"
            >
              <template #edit="{ row }">
                <vxe-input
                  size="mini"
                  v-model="selps"
                  @blur="selectpsname()" style="width:10px"
                  type="text" 
                ></vxe-input>
                <vxe-select
                  filterable="true" style="width:50%"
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
              width="100"
              title="操作"
            >
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="text"
                  title="入库"
                  @click="onPre(scope.row)"
                  >入库
                </el-button>
              </template>
            </vxe-table-column> </vxe-table
          >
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
        </div>
        <div class="bac" style="margin-top: 1%">
          <br />
          <div style="margin-left:10px">
             <el-button
              type="primary"
              size="mini"
              plain
              :disabled="this.buttonFlag == 0"
              @click="PreSubmit()"
              >提交入库单
            </el-button>
            &nbsp;&nbsp;&nbsp;接收人： {{ jsr }}&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;
            业务类型：领料入库&nbsp;&nbsp; &nbsp; &nbsp;&nbsp;&nbsp; &nbsp;
           
          </div>
          <vxe-table
          style="margin-top:10px"
            slot="body"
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
            <vxe-table-column
              type="seq"
              title="序号"
              width="60"
            ></vxe-table-column>
            <vxe-table-column
              title="wsid"
              field="wsid"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              title="plid"
              field="plid"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              field="arcodice"
              title="物料编码"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="projectname"
              title="工号名称"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="pickingno"
              title="领料单号"
              sortable
            ></vxe-table-column>
            <vxe-table-column field="mname" title="物料名称"></vxe-table-column>
            <vxe-table-column
              field="virtualGGXH"
              title="图号/规格型号"
            ></vxe-table-column>
            <vxe-table-column field="whname" title="库房"></vxe-table-column>
            <vxe-table-column field="psname" title="库位"></vxe-table-column>
            <vxe-table-column field="qty" title="入库数量"></vxe-table-column>
            <vxe-table-column
              field="createdate"
              title="业务日期"
            ></vxe-table-column>
            <vxe-table-column
              field="createuser"
              title="经办人"
            ></vxe-table-column>
            <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              width="100"
              title="操作"
            >
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="text"
                  title="撤销"
                  @click="
                    deleteHandle(
                      true,
                      scope.row.wsid,
                      scope.row.arcodice,
                      scope.row.plid
                    )
                  "
                  >撤销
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
export default {
  name: "pickingStorageIn",
  data() {
    return {
      buttonFlag: "",
      userInfo: "",
      jsr: "",
      selps: "",
      whid1: "",
      psNameData: [],
      formDataList: {
        PROJECTNAME: "",
        PICKINGNO: "",
        HIDEFLAG: "",
        REMARK: "",
        TECVERSIONID: "",
      },
      activeName: ["model"],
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
      dataRule: {
        maDesmacsb: [
          { required: true, message: "领取人不能为空", trigger: "blur" },
        ],
      },
    };
  },
  methods: {
    setButtonFlag(arg) {
      this.buttonFlag = arg;
      if (arg === "2") {
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        this.jsr = this.userInfo.user.userName;
        this.getDataList1();
      }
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

    // //和并列
    // colspanMethod({_rowindex,_columnIndex}){
    //   if(_columnIndex===10){
    //     return {rowspan:1,colspan:2}
    //   }else if(_columnIndex===11){
    //     return {rowspan:0,colspan:0}
    //   }
    // },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/pickingListRK"),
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
            // this.dataList1 = data.map.preList;
            // console.log(
            //   "1111111this.dataList:" + JSON.stringify(this.dataList)
            // );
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

    getDataList1() {
      this.dataList1 = [];
      this.dataListLoading1 = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/pickingRKpreList"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList1 = data.map.preList;
            // console.log(
            //   "333333333this.dataList1:" + JSON.stringify(this.dataList1)
            // );
          } else {
            this.dataList1 = [];
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading1 = false;
      });
    },

    PreSubmit() {
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //console.log("111111111：" + this.formDataList.wllb);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/Submitinfo"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          this.getDataList1();
          alert(data.msg);
        }
      });
      // alert("保存");
      this.dataListLoading = false;
      this.dataListLoading1 = false;
    },

    selectpsname() {
      if (this.whid1.length == 0) {
        alert("请先选择入库库房");
        return;
      }
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      console.log("777777777777777:" + this.whid);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/selpsNameData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: this.whid1,
          selps: this.selps,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNameData = data.map.psNamelist;
            console.log("555555555555:" + JSON.stringify(this.psNameData));
          } else {
            this.psNameData = [];
          }
        } else {
          this.psNameData = [];
        }
      });
      this.dataListLoading = false;
      this.dataListLoading1 = false;
    },

    onPre(row) {
      if (row.pdpsname.length == 0 || row.whid.length == 0) {
        alert("请将入库信息填写完整");
        return;
      }
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      console.log("rrrrrrrrrrrrrrrrrrrrrrow：" + JSON.stringify(row));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/pickingListRKPre"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss: JSON.stringify(row),
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          this.getDataList1();
          alert(data.msg);
        }
      });
      //alert("入库预览");
      this.dataListLoading = false;
      this.dataListLoading1 = false;
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
      this.getDataList1();
    },

    selectWHID(val) {
      this.whid1 = val.value;
      this.selps = "";
      this.getpsNameData();
    },

    deleteHandle(isAloneDelete, id, name, plid) {
      let ids = id;
      let names = name;
      let plids = plid;

      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对物料编码为&nbsp ${names} &nbsp的物料进行撤销操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/ERPPicking/delete"),
            method: "get",
            params: this.appHttp.adornParams({
              ids: ids,
              plid: plids,
            }),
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
              this.getDataList();
              this.getDataList1();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
    },

    getpsNameData() {
      if (this.whid1.length == 0) {
        alert("请先选择入库库房");
        return;
      }
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/getpsNameData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: this.whid1,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNameData = data.map.psNamelist;
            console.log("33333333333:" + JSON.stringify(this.psNameData));
          } else {
            this.psNameData = [];
          }
        } else {
          this.psNameData = [];
        }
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


.bac {
  background-color: white;
  margin-left: 0%;
  margin-top: 0%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}

</style>