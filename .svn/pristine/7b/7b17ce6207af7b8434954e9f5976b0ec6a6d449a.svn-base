<template>
  <article v-if="buttonFlag === '0'">
    <single-page>
      <div slot="header" class="plist">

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
              <!-- <el-form-item label="自制件编码">
              <el-input
                
                clearable
                v-model="formDataList.coDescom"
                placeholder="请输入自制件编码"
              >
              </el-input>
            </el-form-item> -->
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
                    placeholder="请输入零件图号"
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
                <el-form-item label="ERP库位" prop="ERPWAR">
                  <el-input
                    
                    clearable
                    v-model="formDataList.ERPWAR"
                    placeholder="请输入ERP库位"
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
                <el-form-item
                  label="规格型号"
                  prop="TECVERSIONID"
                 
                >
                  <el-input
                    
                    clearable
                    v-model="formDataList.TECVERSIONID"
                    placeholder="请输入规格型号"
                    @keyup.enter.native="onSubmit"
                  >
                  </el-input> </el-form-item
              >
                <el-form-item label="库房" prop="WAR">
                  <el-select
                    v-model="formDataList.WAR"
                    clearable
                    filterable
                    default-first-option
                    placeholder="请选择库房"
                    size="small"
                   
                  >
                    <el-option label="所有" value="0"></el-option>
                    <el-option label="材料库" value="1"></el-option>
                    <el-option label="配套库" value="2"></el-option>
                    <el-option label="工具库" value="3"></el-option>
                  </el-select> </el-form-item
              >
                <el-form-item
                  label="材料类型"
                  prop="materialtype"
                  
                >
                  <el-select
                    v-model="formDataList.materialtype"
                    clearable
                    filterable
                    default-first-option
                    placeholder="请选择材料类型"
                    size="small"
                   
                  >
                    <el-option label="所有" value="01"></el-option>
                    <el-option label="金属材料" value="0101"></el-option>
                    <el-option label="非金属材料" value="0102"></el-option>
                    <el-option label="机电配套件" value="0103"></el-option>
                    <el-option label="标准件" value="0105"></el-option>
                    <el-option label="毛坯件" value="0106"></el-option>
                    <el-option label="进口件（新）" value="0109"></el-option>
                    <el-option label="其他" value="0170"></el-option>
                  </el-select> </el-form-item
              >
                <el-form-item label="领取人" prop="FSUSER">
                  <el-select
                    v-model="formDataList.FSUSER"
                    clearable
                    filterable
                    default-first-option
                    placeholder="请选择领取人"
                    size="small"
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
                  :disabled="ti === '1'"
                  style="background-color:#409Eff;color:#fff;margin-left:40px"
                  >查 询
                </el-button>
             <!-- <div style="display:inline-block;float:right">     
      <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          
          <template v-slot:tools>
              </template>
        </vxe-toolbar></div> -->
        <br>
        <el-button
         style="margin-bottom:10px"
            type="primary"
            round
            plain
            @click="onPreview()"
            :disabled="ti === '1'"
            >提交预览
          </el-button>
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
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              title="id"
              field="id"
              :visible="false"
            ></vxe-table-column>
            <vxe-table-column
              field="scnum"
              title="订单号"
              width="135"
              min-width="5%"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="projectname"
              title="工号名称"
              width="90"
              min-width="5%"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="bomorder"
              title="BOM序号"
              width="145"
              min-width="5%"
              sortable
            ></vxe-table-column>
            <!-- <vxe-table-column
              field="argiglio"
              title="自制件编码"
            ></vxe-table-column> -->
            <vxe-table-column
              field="arcodice"
              title="零件图号"
              min-width="11%"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="ardesart"
              title="零件名称"
              min-width="12%"
            ></vxe-table-column>
            <vxe-table-column
              field="hideflag"
              title="物料编码"
              width="113"
              min-width="6%"
              sortable
            ></vxe-table-column>
            <vxe-table-column
              field="remark"
              title="物料名称"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="tecversionid"
              title="规格型号"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="clph"
              title="材料牌号"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="rcqta"
              title="数量"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="arudm"
              title="计量单位"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="beizhu"
              title="备注"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="materialsize"
              title="下料尺寸"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="materialqty"
              title="下料数量"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="isGeneral"
              title="是否通用"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="isvirtual"
              title="是否虚拟库"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="ischeck"
              title="是否检验项"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="departmentNo"
              title="领取部门"
              min-width="5%"
            ></vxe-table-column>
            <vxe-table-column
              field="erpwar"
              title="ERP库位"
              min-width="15%"
            ></vxe-table-column></vxe-table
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

        
        <!-- </div> -->
        <div class="bac" style="margin-top: 1%">
          <br />
          <el-button
            type="primary"
            style="background-color:#409Eff;color:#fff;margin-left:10px"
            round
            :disabled="this.buttonFlag1 || ti === '1'"
            @click="sendll()"
            >保 存
          </el-button>
          &nbsp;&nbsp;<el-button
            type="primary"
            round
            plain
            :disabled="this.buttonFlag1 || ti === '1'"
            @click="delll()"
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
            slot="body"
            :print-config="{}"
          >
            <vxe-table-column type="checkbox" checked width="40" />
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
              field="pickingno"
              title="领料单号"
              min-width="2%"
            ></vxe-table-column>
            <vxe-table-column
              field="projectname"
              title="工号名称"
              min-width="2%"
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
              min-width="2%"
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
              field="tecversionid"
              title="规格型号"
            ></vxe-table-column>
            <vxe-table-column field="clph" title="材料牌号"></vxe-table-column>
            <vxe-table-column field="qty" title="数量"></vxe-table-column>
            <vxe-table-column field="arudm" title="计量单位"></vxe-table-column>
            <vxe-table-column field="beizhu" title="备注"></vxe-table-column>
            <vxe-table-column
              field="materialsize"
              title="下料尺寸"
            ></vxe-table-column>
            <vxe-table-column
              field="materialqty"
              title="下料数量"
            ></vxe-table-column>
            <vxe-table-column
              field="replacename"
              title="替代后物料编码"
            ></vxe-table-column>
            <vxe-table-column
              field="replaceqty"
              title="替代后物料数量"
            ></vxe-table-column>
            <vxe-table-column
              field="createman"
              title="领取人"
            ></vxe-table-column>
            <vxe-table-column
              field="departmentNo"
              title="领取部门"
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
  name: "pickingList",
  data() {
    return {
      tempId: "",
      buttonFlag: "0",
      buttonFlag1: true,
      FSUserData: [],
      FSUserData30: [],
      formDataList: {
        FSUSER: "",
        WAR: "0",
        PROJECTNAME: "",
        BOMORDER: "",
        HIDEFLAG: "",
        ARCODICE: "",
        ARDESART: "",
        REMARK: "",
        ERPWAR: "",
        materialtype: "01",
        TECVERSIONID: "",
      },
      dataList: [],
      dataList1: [],
      dataListLoading: false,
      dataListLoading1: false,
      currentOrgGroupId: "",
      ti: "0",
      current: 1,
      size: 10,
      total: 0,
      //勾选传到后台的数据
      paramss: [],
      paramssbomid: "",
      paramssplid: "",
      paramss1: [],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataRule: {
        FSUSER: [
          { required: true, message: "领取人不能为空", trigger: "blur" },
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
        //this.getDataList1();
      }
    },

    onSubmit() {
      if (this.formDataList.FSUSER.length == 0) {
        alert("请选择领取人");
        return;
      }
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
        this.paramssplid.push(val.records[i].plid);
      }
      this.paramss1 = val.records;
    },

    onPreview() {
      //console.log("123456paramss" + JSON.stringify(this.paramss));
      // console.log("123456length" + this.paramss.length);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.formDataList.FSUSER.length == 0) {
        alert("请选择领取人");
        return;
      }
      if (this.paramss.length == 0) {
        alert("请选择要预览的记录");
        return;
      }
      this.ti = "1";
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      // console.log("tttttttttttttttttt" + JSON.stringify(this.paramssbomid));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/pickingPre"),
        method: "get",
        params: this.appHttp.adornParams({
          idlist: JSON.stringify(this.paramssbomid),
          tempID: this.tempId,
          userId: this.formDataList.FSUSER,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.info !== undefined) {
            this.tempId = data.info.tempID;
            this.buttonFlag1 = false;
            this.getDataList();
            this.getDataList1("");
            alert(data.info.msg);
            //console.log("222222222tempId:" + this.tempId);
          } else {
            this.buttonFlag1 = false;
            alert(data.info.msg);
          }
        }
        this.dataListLoading = false;
        this.dataListLoading1 = false;
        this.ti = "0";
      });
    },

    delll() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.paramss1.length == 0) {
        alert("请选择要撤回的记录");
        return;
      }
      this.ti = "1";
      console.log("123456789paramss1" + JSON.stringify(this.paramss1));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/pickingDel"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss1: JSON.stringify(this.paramssplid),
          tempID: this.tempId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.buttonFlag1 = false;
          this.getDataList();
          this.getDataList1(this.tempId);
          alert(data.info);
        }
        this.ti = "0";
      });
    },

    sendll() {
      // console.log("555555555555555dataList1" + JSON.stringify(this.dataList1));
      if (this.formDataList.FSUSER.length == 0) {
        alert("请选择领取人");
        return;
      }
      this.ti = "1";
      this.dataListLoading = true;
      this.dataListLoading1 = true;
      var json = JSON.stringify(this.formDataList);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/pickingSend"),
        method: "get",
        params: this.appHttp.adornParams({
          fsearchModel: json,
          userId: this.formDataList.FSUSER,
          tempID: this.tempId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.buttonFlag1 = false;
          this.tempId = "";
          this.getDataList();
          this.getDataList1("");
          alert(data.info);
        }
        this.dataListLoading = false;
        this.dataListLoading1 = false;
        this.ti = "0";
      });
    },

    getDataList() {
      this.dataList = [];
      this.paramssbomid = [];
      this.dataListLoading = true;
      if (this.formDataList.FSUSER.length == 0) {
        alert("请选择领取人");
        this.dataListLoading = false;
        return;
      }
      this.ti = "1";
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/ListInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
          userId: this.formDataList.FSUSER,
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
        this.ti = "0";
      });
    },

    getDataList1(tempid) {
      this.dataList1 = [];
      this.paramssplid = [];
      this.dataListLoading1 = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.formDataList.FSUSER.length == 0) {
        alert("请选择领取人");
        this.dataListLoading1 = false;
        return;
      }
      this.ti = "1";
      var json = JSON.stringify(this.formDataList);
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/PreInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          fsearchModel: json,
          tempID: tempid,
          userId: this.formDataList.FSUSER,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList1 = data.map.pageList;
            // console.log(
            //   "222222222this.dataList1:" + JSON.stringify(this.dataList1)
            // );
          } else {
            this.dataList1 = [];
          }
        } else {
          this.dataList1 = [];
        }
        this.dataListLoading1 = false;
        this.ti = "0";
      });
    },

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/ERPPicking/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.FSUserData = data.map.FSUsernlist;
            this.FSUserData30 = data.map.FSUsernlist.slice(0, 30);
            // console.log("44444444444:" + JSON.stringify(this.FSUserData));
          } else {
            this.FSUserData = [];
            this.FSUserData30 = [];
          }
        } else {
          this.FSUserData = [];
          this.FSUserData30 = [];
        }
        this.formDataList.FSUSER =
          this.userInfo.user.realName + "(" + this.userInfo.user.userName + ")";
        console.log("yyyyyyyyyyyyyyyyy::" + this.formDataList.FSUSER);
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