<template>
  <el-dialog
    :title="'检验记录表'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    class="center-title-dialog"
    top="0"
    width="60%"
    append-to-body>
      <div style="height: 20px"></div>
        <inspection-record-details ref="InspectionRecordDetails"></inspection-record-details>
      <single-page>
        <div slot="header">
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
            highlight-current-row
            highlight-current-column
            resizable
            row-key
            :loading="dataListLoading"
            :data="dataList"
            :edit-config="{ trigger: 'click', mode: 'row' }">
            <vxe-table-column
              title="序号"
              type="seq"
              width="5%"
              fixed="left">
            </vxe-table-column>
            <vxe-table-column
              title="工号"
              field="projectname"
              width="10%">
            </vxe-table-column>
            <vxe-table-column
              title="订单号"
              field="scnum"
              width="19%">
            </vxe-table-column>
            <vxe-table-column
              title="零件图号"
              field="arcodice"
              width="14%">
            </vxe-table-column>
            <vxe-table-column
              title="零件名称"
              field="ardesart" 
              width="13%">
            </vxe-table-column>
            <vxe-table-column
              title="单件号"
              field="singleNo" 
              width="10%">
            </vxe-table-column>
            <vxe-table-column
              title="自检人"
              field="selfResult"
              width="7%">
            </vxe-table-column>
            <vxe-table-column
              title="专检人"
              field="checkName"
              width="6%">
            </vxe-table-column>
            <vxe-table-column
              title="检验状态"
              field="olsResult"
              width="7%">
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
                header-align="center"
                align="center"
                title="查看"
                width="10%">
                <template slot-scope="scope">
                  <el-button
                    size="mini"
                    type="primary"
                    @click="viewDetail(scope.row)">查看</el-button>
                </template>
              </vxe-table-column>
          </vxe-table>
        </div>
      </single-page>
    </el-dialog>
</template>

<script>
import Utils from '@/utils.js';
import InspectionRecordDetails from "../components/InspectionRecordDetails";

export default {
  name: "SingleCheckInfo",
  inject: ["reload"],
  data() {
    return {
      //弹框于否
      dialogTableVisable: false,
      //提交首检按钮
      disabled:true,
      visible:false,
      //量具参数
      value: "",
      laId: '',
      laRecord: '',
      form: {
        checkFeed: "",
        CheckFeedUnit: "",
        bz: "",
      },
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
      dataListLoading: true,
      dataList: [],
      List: [
        { label: "合格", value: "合格" },
        { label: "不合格", value: "不合格" },
      ],
    };
  },
  components: {InspectionRecordDetails},
  watch: {},
  created() {

  },
  mounted() {

  },
  methods: {

    init(val){
      this.visible = true;
      this.laId = val.laId;
      this.laRecord = val;
      this.dataList = [];
      this.getInfo();
    },

    viewDetail(singleData) {
      this.$nextTick(() => {
        this.$refs.InspectionRecordDetails.init(singleData,this.laRecord);
      });
    },

    getInfo() {
      this.dataListLoading = true;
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
          this.$message.warning(data.info);
        }
        this.dataListLoading = false;
      });
    },
  },
};
</script>
<style  scoped>
</style>
 