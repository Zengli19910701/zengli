<template>
  <article v-if="buttonFlag === '0'">
    <single-page>
      <div slot="header" class="plist">
        <div >
          <el-form
            :inline="true"
            :rules="dataRule"
            :model="formDataList"
             label-width="88px"
          >
           <div style="display: flex">
                <div style="text-align: left; flex: 1">
            
                <el-form-item
                  label="工号名称"
                  prop="PROJECTNAME"
                  
                >
                  <el-input
                    
                    clearable
                    v-model="formDataList.PROJECTNAME"
                    placeholder="请输入工号名称"
                    @keyup.enter.native="onSubmit"
                  >
                  </el-input>
                </el-form-item>
              
              
                <el-form-item label="BOM序号" prop="BOMORDER">
                  <el-input
                    
                    clearable
                    v-model="formDataList.BOMORDER"
                    placeholder="请输入BOM序号"
                    @keyup.enter.native="onSubmit"
                  >
                  </el-input> </el-form-item
              >
              
                <el-form-item label="物料编码" prop="HIDEFLAG">
                  <el-input
                    
                    clearable
                    v-model="formDataList.HIDEFLAG"
                    placeholder="请输入物料编码"
                    @keyup.enter.native="onSubmit"
                  >
                  </el-input> </el-form-item
              >
              
                <el-form-item label="零件图号" prop="ARCODICE">
                  <el-input
                    
                    clearable
                    v-model="formDataList.ARCODICE"
                    placeholder="零件图号"
                    @keyup.enter.native="onSubmit"
                  >
                  </el-input> </el-form-item
              >
              
                <el-form-item label="零件名称" prop="ARDESART">
                  <el-input
                    
                    clearable
                    v-model="formDataList.ARDESART"
                    placeholder="请输入零件名称"
                    @keyup.enter.native="onSubmit"
                  >
                  </el-input> </el-form-item
              >
            
              
                <el-form-item label="物料名称" prop="REMARK" >
                  <el-input
                    
                    clearable
                    v-model="formDataList.REMARK"
                    placeholder="请输入物料名称"
                    @keyup.enter.native="onSubmit"
                  >
                  </el-input> </el-form-item
              >
              
                <el-form-item label="领料单号" prop="PICKINGNO">
                  <el-input
                    
                    clearable
                    v-model="formDataList.PICKINGNO"
                    placeholder="请输入领料单号"
                    @keyup.enter.native="onSubmit"
                  >
                  </el-input> </el-form-item
              >
              
                <el-form-item label="退料人" prop="FSUSER" >
                  <el-select
                    v-model="formDataList.FSUSER"
                    clearable
                    filterable
                    default-first-option
                    placeholder="请选择退料人"
                    size="small"
                    style="width: 170px"
                    :filter-method="filterCheck"
                    collapse-tags
                  >
                    <el-option
                      v-for="item in FSUserData30"
                      :key="item.FSUSER"
                      :label="item.FSUSERN"
                      :value="item.FSUSER"
                    >
                    </el-option>
                    <el-option
                      v-if="
                        FSUserData30.length === 30 && FSUserData.length > 30
                      "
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
                  @click="onSubmit"
                  style="background-color:#409Eff;color:#fff;margin-left:40px;margin-bottom:10px"
                  >查 询
                </el-button>
            </div>
              </div>
          </el-form>
 
        <el-button
            type="primary"
            round
            plain
            @click="onPreview()"
            >提交预览
          </el-button>
          
          <br />
          <vxe-table
            style="margin-top:10px"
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
            slot="body"
            :print-config="{}"
          >
            <vxe-table-column type="checkbox" width="40" />
            <vxe-table-column
              type="seq"
              title="序号"
              width="45"
            ></vxe-table-column>
            <vxe-table-column
              title="id"
              field="id"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              title="plid"
              field="plid"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              title="arfiglio"
              field="arfiglio"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              field="pickingno"
              title="领料单号"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="createman"
              title="创建人"
            ></vxe-table-column>
            <vxe-table-column
              field="projectname"
              title="工号名称"
              min-width="2%"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="bomorder"
              title="BOM序号"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="arcodice"
              title="零件图号"
              sortable
              min-width="6%"
            ></vxe-table-column>
            <vxe-table-column
              field="ardesart"
              title="零件名称"
              min-width="6%"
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
            <vxe-table-column
              field="tecversionid"
              title="规格型号"
            ></vxe-table-column>
            <vxe-table-column
              field="qty"
              title="数量"
              width="60px"
            ></vxe-table-column>
            <vxe-table-column
              title="退料数量"
              field="tlqty"
              :edit-render="{}"
              :show-overflow-tooltip="true"
              width="88px"
            >
              <template #edit="{ row }">
                <vxe-input v-model="row.tlqty" type="text"></vxe-input>
              </template>
            </vxe-table-column>
            <vxe-table-column
              field="replacename"
              title="替代后物料编码"
            ></vxe-table-column>
            <vxe-table-column
              field="replaceqty"
              title="替代后数量"
              width="88px"
            ></vxe-table-column>
            <vxe-table-column
              field="arudm"
              title="计量单位"
              width="88px"
            ></vxe-table-column> </vxe-table
          ><vxe-pager
           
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
         <el-button
         round
            type="primary"
            style="background-color:#409Eff;color:#fff;margin-left:10px"
            :disabled="this.buttonFlag1"
            @click="sendTL()"
            >保 存
          </el-button>
          &nbsp;&nbsp;<el-button
            type="primary"
           plain
           round
            :disabled="this.buttonFlag1"
            @click="deleteTL()"
            >撤 回 </el-button
          ><br />
          <vxe-table
            style="margin-top:10px"
            align="center"
            size="mini"
            show-overflow
            export-config
            highlight-current-row
            highlight-current-column
            resizable
            row-key
            border
            @checkbox-change="selectionChangeHandle1"
            @checkbox-all="selectionChangeHandle1"
            :loading="dataListLoading1"
            :data="dataList1"
            :print-config="{}"
          >
            <vxe-table-column type="checkbox" checked width="40" />
            <vxe-table-column
              type="seq"
              title="序号"
              width="45"
            ></vxe-table-column>
            <vxe-table-column
              title="blid"
              field="blid"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              title="id"
              field="id"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              field="backingno"
              title="退料单号"
            ></vxe-table-column>
            <vxe-table-column
              field="createman"
              title="退料人"
            ></vxe-table-column>
            <vxe-table-column
              field="projectname"
              title="工号名称"
            ></vxe-table-column>
            <vxe-table-column field="scnum" title="订单号"></vxe-table-column>
            <vxe-table-column
              field="bomorder"
              title="BOM序号"
            ></vxe-table-column>
            <vxe-table-column
              field="arcodice"
              title="零件图号"
              min-width="6%"
            ></vxe-table-column>
            <vxe-table-column
              field="ardesart"
              title="零件名称"
              min-width="6%"
            ></vxe-table-column>
            <vxe-table-column
              field="qty"
              title="退料数量"
              width="80px"
            ></vxe-table-column>
            <vxe-table-column
              field="hideflag"
              title="物料编码"
            ></vxe-table-column>
            <vxe-table-column
              field="remark"
              title="物料名称"
            ></vxe-table-column>
            <vxe-table-column
              field="replacename"
              title="替代后物料编码"
            ></vxe-table-column>
            <vxe-table-column
              field="replaceqty"
              title="替代后物料数量"
            ></vxe-table-column>
            <vxe-table-column field="erpwar" title="ERP库位"></vxe-table-column>
          </vxe-table>
        </div>
      </div>
    </single-page>
  </article>
</template>

<script>
export default {
  name: "backingList",
  data() {
    return {
      backingno: "",
      passno: "",
      buttonFlag: "0",
      buttonFlag1: true,
      FSUserData: [],
      FSUserData30: [],
      formDataList: {
        PROJECTNAME: "",
        BOMORDER: "",
        HIDEFLAG: "",
        ARCODICE: "",
        ARDESART: "",
        REMARK: "",
        PICKINGNO: "",
        FSUSER: "",
      },
      dataList: [],
      dataList1: [],
      paramssbomid: "",
      paramssplid: "",
      dataListLoading: false,
      dataListLoading1: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //勾选传到后台的数据
      paramss: [],
      paramss1: [],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataRule: {
        FSUSER: [
          { required: true, message: "退料人不能为空", trigger: "blur" },
        ],
      },
    };
  },
  created() {
    this.getFSUserData();
  },
  methods: {
    setButtonFlag(arg) {
      this.buttonFlag = arg;
      if (arg === "0") {
        //this.getDataList();
      }
    },

    onSubmit() {
      this.current = 1;
      this.getDataList();
      this.getDataList1("");
      this.buttonFlag1 = false;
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

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      this.paramssbomid = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramssbomid.push(val.records[i].id);
      }
      this.paramss = val.records;
    },

    selectionChangeHandle1(val) {
      this.paramss1 = [];
      this.paramssplid = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramssplid.push(val.records[i].blid);
      }
      this.paramss1 = val.records;
    },

    getDataList() {
      this.dataList = [];
      this.paramssbomid = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPbacking/ListInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
          userId: this.userInfo.user.userName,
          //userId: this.formDataList.FSUSER,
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

    getDataList1(backingno) {
      this.dataList1 = [];
      this.paramssplid = [];
      this.dataListLoading1 = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPbacking/PreInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          backingno: backingno,
          userId: this.formDataList.FSUSER,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList1 = data.map.pageList;
            this.buttonFlag1 = false;
            console.log(
              "222222222this.dataList1:" + JSON.stringify(this.dataList1)
            );
          } else {
            this.dataList1 = [];
          }
        } else {
          this.dataList1 = [];
        }
        this.dataListLoading1 = false;
      });
    },

    onPreview() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.formDataList.FSUSER.length == 0) {
        alert("请选择退料人");
        return;
      }
      if (this.paramss.length == 0) {
        alert("请选择要预览的记录");
        return;
      }
      for (var p in this.paramss) {
        if (this.paramss[p].tlqty > this.paramss[p].qty) {
          alert("数量超出！");
          return;
        }
        if (this.paramss[p].tlqty <= 0) {
          alert("数量错误！");
          return;
        }
      }
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      console.log("123456paramss" + JSON.stringify(this.paramss));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPbacking/pickingPre"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss: JSON.stringify(this.paramssbomid),
          backingno: this.backingno,
          userId: this.formDataList.FSUSER,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.info !== undefined) {
            this.backingno = data.info.backingno;
            this.buttonFlag1 = false;
            this.getDataList();
            this.getDataList1(this.backingno);
            alert(data.info.msg);
          } else {
            this.buttonFlag1 = false;
            alert(data.info.msg);
          }
        }
        this.dataListLoading = false;
        this.dataListLoading1 = false;
      });
    },

    sendTL() {
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      //console.log("555555555555555dataList1" + JSON.stringify(this.dataList1));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPbacking/backingSend"),
        method: "get",
        params: this.appHttp.adornParams({
          // backingno: backingno,
          userId: this.formDataList.FSUSER,
          //dataList1: JSON.stringify(this.dataList1),
          passno: this.passno,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.buttonFlag1 = false;
          this.backingno = "";
          this.getDataList();
          this.getDataList1("");
          alert(data.info);
        }
        this.dataListLoading = false;
        this.dataListLoading1 = false;
      });
    },

    deleteTL() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.paramss1.length == 0) {
        alert("请选择要撤回的记录");
        return;
      }
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      //console.log("123456789paramss1" + JSON.stringify(this.paramss1));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPbacking/backingDel"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss1: JSON.stringify(this.paramssplid),
          backingno: this.backingno,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.buttonFlag1 = false;
          this.getDataList();
          this.getDataList1(this.backingno);
          alert(data.info);
        }
        this.dataListLoading = false;
        this.dataListLoading1 = false;
      });
    },

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPbacking/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.FSUserData = data.map.FSUsernlist;
            this.FSUserData30 = data.map.FSUsernlist.slice(0, 30);
            console.log("44444444444:" + JSON.stringify(this.FSUserData));
          } else {
            this.FSUserData = [];
            this.FSUserData30 = [];
          }
        } else {
          this.FSUserData = [];
          this.FSUserData30 = [];
        }
      });
    },

    filterCheck(query = "") {
      var list = this.FSUserData.filter((item) => {
        return item.FSUSERN && item.FSUSERN.includes(query);
      });
      if (list.length > 30) {
        this.FSUserData30 = list.slice(0, 30);
      } else {
        this.FSUserData30 = list;
      }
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
.button3 {
  color: black;
  border-color: rgb(197, 195, 195);
  background-color: #fff;
  width: 90px;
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
.textinput {
  width: 170px;
}
</style>