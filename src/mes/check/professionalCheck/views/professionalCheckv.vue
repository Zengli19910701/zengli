<template>
  <article>
    <single-page>
      <div slot="header"  style="padding-top: 16px" class="plist">
        <el-form :inline="true" :model="formInline" label-width="88px">
        <div style="display: flex">
                <div style="text-align: left; flex: 1">
          <el-form-item label="工号:">
            <el-input
              clearable
              v-model="formInline.projectName"
              placeholder="请输入工号">
            </el-input>
          </el-form-item>

          <el-form-item label="订单号:">
            <el-input
              clearable
              v-model="formInline.scNum"
              placeholder="请输入订单号">
            </el-input>
          </el-form-item>

          <el-form-item label="零件图号:">
            <el-input
              clearable
              v-model="formInline.arCodice"
              placeholder="请输入零件图号">
            </el-input>
          </el-form-item>

          <el-form-item label="零件名称:">
            <el-input
              clearable
              v-model="formInline.arDesart"
              placeholder="请输入零件名称">
            </el-input>
          </el-form-item>

          <el-form-item label="设备:">
            <el-input
              clearable
              v-model="formInline.deviceName"
              placeholder="请输入设备名称">
            </el-input>
          </el-form-item>

          <el-form-item label="部门:">
            <el-input
              clearable
              v-model="formInline.departmentName"
              placeholder="请输入部门名称或编号">
            </el-input>
          </el-form-item>

          <el-form-item label="单件号:">
            <el-input
              clearable
              v-model="formInline.singleNo"
              placeholder="请输入单件号">
            </el-input>
          </el-form-item>

          <el-form-item label="外协类型">
                <el-select
                  v-model="formInline.xlwx"
                  
                  size="small">
                  <el-option value="1" label="临时外协">临时外协</el-option>
                  <el-option value="3" label="工艺指定外协">工艺指定外协</el-option>
                </el-select>
              </el-form-item>

          <el-button size="mini" 
          type="primary" 
          @click="onSubmit"
          style="background-color:#409Eff;color:#fff;margin-left:40px"
          round
          >查 询</el-button>

          <el-button type="primary" 
          style="margin-bottom:10px"
          size="mini" 
          @click="refresh()"
          round
          plain
          >重 置 </el-button>
          <!-- <el-button type="primary" size="mini" @click="WXcheck()">外协批量专检合格 </el-button> -->
        </div>
              </div>
        </el-form>
      </div>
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
      @checkbox-change="selectionChangeHandle"
      @checkbox-all="selectionChangeHandle"
      :data="dataList">
      <vxe-table-column
        type="checkbox"
        field="checkbox"
        width="50"
        fixed="left">
      </vxe-table-column>
      <vxe-table-column
        title="序号"
        type="seq"
        width="35px">
      </vxe-table-column>
      <vxe-table-column
        title="工号"
        field="projectName"
        min-width="2%"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="批次号"
        field="olCodice"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="零件图号"
        field="arCodice"
        min-width="8%"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="零件名称"
        field="arDesart"
        min-width="8%"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="数量"
        field="olQta"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="工序号"
        field="laCodseq"
        :show-overflow-tooltip="true">
      </vxe-table-column>
       <vxe-table-column
        title="工序名称"
        field="processName"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="协作属性"
        field="cpSynergic"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="设备"
        field="deviceName"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="报检人"
        field="receiveMan"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="部门"
        field="departmentName"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="计划结束时间"
        field="laDtfiprv"
        :show-overflow-tooltip="true">
      </vxe-table-column>
      <vxe-table-column
        title="提交时间"
        field="checkbefDate"
        :show-overflow-tooltip="true">
      </vxe-table-column>  
      <vxe-table-column
        title="自检结果"
        field="selfstatus"
        :show-overflow-tooltip="true">
        <template slot-scope="scope">
          <el-tag
            v-if="scope.row.selfstatus === '1'"
            type="success">合格
          </el-tag>
          <el-tag
            v-else-if="scope.row.selfstatus === '0'"
            type="warning">不合格
          </el-tag>
          <el-tag
            v-else
            type="info">
          </el-tag>
        </template>
      </vxe-table-column>
      <vxe-table-column
        title="专检结果"
        field="status"
        :show-overflow-tooltip="true">
        <template slot-scope="scope">
          <el-tag
            v-if="scope.row.status === '1'"
            type="success">合格
          </el-tag>
          <el-tag
            v-else-if="scope.row.status === '0'"
            type="warning">不合格
          </el-tag>
          <el-tag
            v-else>
          </el-tag>
        </template>
      </vxe-table-column>
      <!-- <vxe-table-column
        fixed="right"
        header-align="center"
        align="center"
        title="电子跟道卡"
        width="100px">
        <template slot-scope="scope">
            <el-button
              size="mini"
              type="primary"
              @click="eCard(scope.row)">查阅
            </el-button>
        </template>
      </vxe-table-column>     -->
      <vxe-table-column
        header-align="center"
        align="center"
        title="进入"
        width="70px">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="primary"
            @click="into(scope.row)">进入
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
    </single-page>
  </article>
</template>

<script>
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";
import Utils from '@/utils.js';


export default {
  name: "Process",
  inject:['reload'],
  data() {
    return {
      disabled: true,
      formInline: {
        projectName: "",
        scNum:"",
        arCodice: "",
        arDesart: "",
        deviceName:'',
        xlwx:'',
        singleNo:'',
        departmentName:'',
      },
      options1:[],
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelections: [],
      isAloneDelete: "",
      BJlaid: [],
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
    };
  },

  components: {
    singleSelectionTree,
  },

  created() {
    this.getDataList();
    var that=this;
    Utils.$on('demo',function(){
      that.getDataList();
    })
  },

   mounted(){
    
  },

  destroyed(){
    Utils.$off('demo');
  },

  methods: {
     functionB(){
      this.getDataList();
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
      this.dataListSelections = [];
      this.BJlaid = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelections.push(val.records[i]);
        this.BJlaid.push(val.records[i].la_id);
      }
    },
    refresh() {
      (this.formInline.projectName = "");
      (this.formInline.scNum = "");
        (this.formInline.arCodice = "");
        (this.formInline.arDesart = "");
        (this.formInline.deviceName = "");
        (this.formInline.xlwx = "");
        (this.formInline.singleNo = "");
        (this.formInline.departmentName = "");
      this.getDataList();
    },
    getDataList() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.dataListLoading = true;
      var json = JSON.stringify(this.formInline);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/professional"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          searchModel: json,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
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
    onSubmit() {
      this.current = 1;
      this.getDataList();
    },
    WXcheck(){
      if(this.dataListSelections.length === 0){
        this.$message.warning("请勾选数据!");
        return;
      }
      for (let i = 0; i < this.dataListSelections.length; i++) {
        if(this.dataListSelections[i]['c_status'] !=='临时外协' && this.dataListSelections[i]['c_status'] !=='工艺指定外协'){
          alert("第"+(i+1)+"非外协不能批量处理！！！")
          return;
        }
      }
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/batchCheck"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: JSON.stringify(this.BJlaid),
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          alert(data.info);
        }else{
          this.$message.error("外协批量专检执行失败！");
        }
      });
    },
    
     into(row){
      this.data.title = '专检信息'
      this.data.path = row.laId + "zjxx"
      this.data.name = row.laId + "zjxx"
      this.data.url = 'mes/check/professionalCheck/components/ProfessionalInfo'
      this.$router.createDynamicRoute(this.data, {'laId': row.laId}, true)
     },
  }    
};
</script>
<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}
</style>
