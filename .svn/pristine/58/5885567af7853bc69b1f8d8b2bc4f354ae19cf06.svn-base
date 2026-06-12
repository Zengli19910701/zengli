<template>
  <article>
    <div style="height: 20px"></div>
    <single-page>
      <div slot="header" style="text-align: right;">
        <el-form :inline="true" :model="form">
           <el-form-item>
            <el-button size="mini" type="primary" @click="HBsaveInfo()">批量保存
              </el-button>
          </el-form-item>
          <el-form-item>
            <el-button size="mini" type="primary" @click="zjSubmit()">提交结果
              </el-button>
          </el-form-item>
        </el-form>
      </div>
      <div slot="body">
        <vxe-table
          slot="body"
          align="center"
          size="small"
          style="width: 100%"
          show-overflow
          :print-config="{}"
          :export-config="{}"
          :checkbox-config="{trigger:'row'}"
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :data="dataList"
          :edit-config="{ trigger: 'click', mode: 'row' }">
          <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left">
          </vxe-table-column>
          <vxe-table-column
            title="序号"
            type="seq"
            width="50px"
            fixed="left">
          </vxe-table-column>
          <vxe-table-column
            title="工号"
            field="projectname"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="订单号"
            field="scnum"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="零件图号"
            field="arcodice"
            :show-overflow-tooltip="true">
          </vxe-table-column>
           <vxe-table-column
            title="零件名称"
            field="ardesart" 
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="单件号"
            field="singleNo" 
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="是否合并"
            field="Write_OSID"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="返工次数"
            field="fgTimes"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="检验人"
            field="checkName"
            :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
            title="专检状态"
            field="olsResult"
            :show-overflow-tooltip="true">
            <template slot-scope="scope">
              <el-tag
                v-if="scope.row.olsResult =='合格'"
                type="success"
                effect="dark">合格
              </el-tag>
              <el-tag
                v-else-if="scope.row.olsResult =='不合格'"
                type="warning" 
                effect="dark">不合格
              </el-tag>
              <el-tag
                v-else>
              </el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              title="专检"
              width="100px">
              <template slot-scope="scope">
                <el-button
                  size="mini"
                  type="primary"
                  :disabled="scope.row.olsStatus =='5'"
                  @click="ZJHandle(scope.row)">专检</el-button>
              </template>
            </vxe-table-column>
            <vxe-table-column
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
            </vxe-table-column>
        </vxe-table>
        <div style="height: 10px;"></div>
        <div>
          <div style="text-align: right;">
            <el-form :inline="true" :model="form">
              <el-form-item label="第三方检验费用：">
                <el-select
                  v-model="form.CheckFeedUnit"
                  style="width: 160px"
                  size="small">
                  <el-option value="¥" label="¥">¥</el-option>
                  <el-option value="$" label="$">$</el-option>
                  <el-option value="£" label="£">£</el-option>
                  <el-option value="€" label="€">€</el-option>
                </el-select>
              </el-form-item>
    
              <el-form-item label="">
                <el-input
                  v-model="form.checkFeed"
                  style="width: 160px"
                  type="number"
                  size="small">
                </el-input>
              </el-form-item>
    
              <el-form-item label="专检备注：">
                <el-input
                  v-model="form.bz"
                  style="width: 160px"
                  size="small">
                </el-input>
              </el-form-item>
               <el-form-item>
                <el-button size="mini" type="primary" style="width:60px" @click="saveInfo()">保存
                  </el-button>
              </el-form-item>
            </el-form>
          </div>
        </div>
      </div>
    </single-page>
  </article>
</template>

<script>
import Utils from '@/utils.js';

export default {
  name: "FastCheckInfo",
  inject: ["reload",'closeCurrentTab'],
  data() {
    return {
      //弹框于否
      dialogTableVisable: false,
      //提交首检按钮
      disabled:true,
      //量具参数
     ERP_Code:'',
      value: "",
      laId: '',
      osId: '',
      form: {
        checkFeed: "",
        CheckFeedUnit: "",
        bz: "",
      },
      option1: [],
      option2: [],
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      dataListSelectionslpid: [],
      dataListLoading: true,
      dataList: [],
      List: [
        { label: "合格", value: "合格" },
        { label: "不合格", value: "不合格" },
      ],
      //勾选的所有数据集合
      paramss: [],
    };
  },
  components: {},

  watch: {},

  created() {
    this.laId = this.$route.query.laId;
    this.getInfo();
    var that = this;
    Utils.$on('demo',function(){
      that.getInfo();
    })
  },

  mounted() {
    
  },

  destroyed(){
    Utils.$off('demo');
  },

  methods: {

     functionB(){
      this.getInfo();
    },

    removeTabHandle(){
      this.closeCurrentTab()
    },

    getInfo() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/zjInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.info !== undefined) {
            this.dataList = data.info.maps;
            if(data.info.maps.length > 0){
              this.form.bz = data.info.maps[0].bz;
              this.form.checkFeed = data.info.maps[0].checkFeed;
              this.form.CheckFeedUnit = data.info.maps[0].CheckFeedUnit;
            }
          } else {
            this.dataList = [];
            this.total = 0;
          }
        }else{
          alert(data.info)
        }
        this.dataListLoading = false;
      });
    },

    //批量保存
    HBsaveInfo() {
      if (this.paramss.length != 1) {
        this.$message.warning("请选择一行数据！");
        return;
      }
      if (this.paramss[0].olsResult == undefined || this.paramss[0].olsResult == '' || this.paramss[0].olsResult == null) {
        this.$message.warning("专检未完成，不允许批量保存!");
        return;
      }
      if (this.paramss[0].olsResult == "不合格") {
        this.$message.warning("专检不合格，不允许批量保存!");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/batchSaveCheck"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.paramss[0].laId,
          osId: this.paramss[0].osId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getInfo();
          this.$message.success("批量保存成功！");
        }
      });
    },

    //所有单件检验合格，允许提交结果
    zjSubmit() {
      for (var i = 0; i < this.dataList.length; i++) {

        if (typeof this.dataList[i].olsResult == "undefined") {
          this.$message.warning(
            "单件：" + this.dataList[i].singleNo + "未专检，不允许提交结果!"
          );
          return;
        } else if (this.dataList[i].olsResult == "不合格") {
          this.$message.warning(
            "单件：" +
              this.dataList[i].singleNo +
              "专检不合格，不允许提交结果!"
          );
          return;
        }
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/zjSubmit"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          laId: this.dataList[0].laId,
          olCodice: this.dataList[0].olCodice
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          Utils.$emit('demo');
          this.removeTabHandle();
          this.$message.success(data.info);
        }
      });
    },

    eCard(row){
      this.data.title = '电子跟道卡'
      this.data.path = row.singleNo + "2"
      this.data.name = row.singleNo + "2"
      this.data.url = 'mes/check/professionalCheck/components/ManageRouterCart'
      this.$router.createDynamicRoute(this.data, {'singleNo': row.singleNo,'laId': row.laId}, true)
    },
    
    saveInfo() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/checkInfo/saveInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          'CheckFeedUnit': this.form.CheckFeedUnit,
          'bz': this.form.bz,
          'checkFeed': this.form.checkFeed,
          'laId':this.laId
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {

        }else{
          this.$message.error("保存失败！");
          
        }
      });
      this.disabled=false 
    },

    ZJHandle(row){
      this.data.title = '专检'
      this.data.path = 'zj' +row.laId+row.osId
      this.data.name = 'zj'  +row.laId+row.osId
      this.data.url = 'mes/check/professionalCheck/components/PCheck'
      this.$router.createDynamicRoute(this.data, {'laId': row.laId,'osId':row.osId}, true)
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss=[];
      for (let i = 0; i < val.records.length; i++) {
        this.paramss.push(val.records[i]);
      }
    },
    
  },
};
</script>
<style  scoped>
</style>
 