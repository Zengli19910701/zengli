<template>
  <article>
    <single-page>
      <!-- 弹窗，新增/修改-->
      <!-- <dealCraftcall ref="dealCraftcall" @refreshDataList="getDataList"></dealCraftcall> -->
      <!-- <<<<<<< .mine
    <div slot="header">
      <el-form :inline="true" :model="formInline" size="mini" style="margin-left:30px">
        <div style="height: 13px"></div>
        <el-row>
          <el-col :span="4">
||||||| .r529
    <div slot="header">
      <el-form :inline="true" :model="formInline" size="mini">
        <div style="height: 13px"></div>
        <el-row>
          <el-col :span="4"> -->

      <div slot="header" style="padding-top: 16px" class="plist">
        <el-form :inline="true" :model="formInline" label-width="88px">
          <div style="display: flex">
            <div style="text-align: left; flex: 1">
              <el-form-item label="类别:" prop="atype">
                <el-select v-model="formInline.atype" placeholder="---请选择---" @change="onelevelChange" filterable
                  clearable>
                  <el-option :value="''" label=""></el-option>
                  <el-option :key="'优化建议'" :value="'优化建议'" :label="'优化建议'"></el-option>
                  <el-option :key="'技术配合需求'" :value="'技术配合需求'" :label="'技术配合需求'"></el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="分类:" prop="adetail">
                <el-select v-model="formInline.adetail" placeholder="---请选择---" @change="twolevelChange" filterable
                  clearable>
                  <el-option v-for="item in classOption" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="状态:">
                <el-select v-model="formInline.astatus" placeholder="---请选择---" @change="statusChangge" filterable
                  clearable>
                  <el-option :value="''" label=""></el-option>
                  <el-option :key="'已保存待发起'" :value="'已保存待发起'" :label="'已保存待发起'"></el-option>
                  <el-option :key="'未接收'" :value="'未接收'" :label="'未接收'"></el-option>
                  <el-option :key="'已接收'" :value="'已接收'" :label="'已接收'"></el-option>
                  <el-option :key="'已处理待归零'" :value="'已处理待归零'" :label="'已处理待归零'"></el-option>
                  <el-option :key="'已归零待持续改进'" :value="'已归零待持续改进'" :label="'已归零待持续改进'"></el-option>
                  <el-option :key="'处理完成'" :value="'处理完成'" :label="'处理完成'"></el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="关联设备:">
                <el-input clearable v-model="formInline.maCodice" placeholder="请输入关联设备">
                </el-input>
              </el-form-item>

              <el-form-item label="发起时间">
                <el-input style="width:140%;" type="date" clearable v-model="formInline.createTime" placeholder="发起时间">
                </el-input>
              </el-form-item>&nbsp; &nbsp;&nbsp;&nbsp;
              <el-form-item label="结束时间" style="margin-left:12px">
                <el-input style="width:140%;" type="date" clearable v-model="formInline.closeTime" placeholder="关闭时间">
                </el-input>
              </el-form-item>&nbsp;&nbsp;&nbsp;&nbsp;

              <el-button size="mini" type="primary" @click="onSubmit" round
                style="background-color:#409Eff;color:#fff;margin-left:60px" icon="el-icon-search">查 询
              </el-button>
              <el-button plain round size="mini" type="primary" @click="exportExcel" icon="el-icon-search"> 导 出
              </el-button>

            </div>
          </div>
        </el-form>
        <e-row>

          <!--el-button type="primary" @click="doExport" icon="el-icon-download">导出</el-button-->
        </e-row>
      </div>
      <div slot="body">
        <vxe-toolbar style="padding:10px 10px 0px 0px" custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
          </template>
        </vxe-toolbar>
        <div>
          <vxe-table slot="body" align="center" size="mini" show-overflow :print-config="{}" :export-config="{}"
            highlight-current-row highlight-current-column resizable row-key :loading="dataListLoading" :data="dataList"
            auto-resize @current-change="deviceRowClickHandle" ref="table" :row-class-name="rowClassName">
            <vxe-table-column title=" 序号" type="seq" width="50px">
            </vxe-table-column>
            <vxe-table-column title="反馈类别" field="atype" :show-overflow-tooltip="true" width="100px"></vxe-table-column>
            <vxe-table-column title=" 异常状态" field="astatus" :show-overflow-tooltip="true" width="140px">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.astatus === '已保存待发起'" style="color: #1013cf" hit="true" effect="plain">已保存待发起
                </el-tag>
                <el-tag v-if="scope.row.astatus === '已接收'" style="color: #10cf49" hit="true" effect="plain">已接收</el-tag>
                <el-tag v-if="scope.row.astatus === '未接收'" style="color: #fc3116" hit="true" effect="plain">未接收</el-tag>
                <el-tag v-if="scope.row.astatus === '已处理待归零'" style="color: #45b6d3" effect="plain">已处理待归零</el-tag>
                <el-tag v-if="scope.row.astatus === '已归零待持续改进'" style="color: #374e8f" effect="plain">已归零待持续改进</el-tag>
                <el-tag v-if="scope.row.astatus === '处理完成'" style="color: #01010c" effect="plain">处理完成</el-tag>
              </template>
            </vxe-table-column>
            <vxe-table-column title=" 技术配合建议分类" field="adetail" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <vxe-table-column title="是否停机" field="stop" :show-overflow-tooltip="true" width="50px" sortable>
            </vxe-table-column>
            <vxe-table-column title="紧急程度" field="emDegree" :show-overflow-tooltip="true" sortable width="50px">
            </vxe-table-column>
            <vxe-table-column title="接受部门" field="department" :show-overflow-tooltip="true" width="130px" sortable>
            </vxe-table-column>
            <vxe-table-column title="发起人" field="createUser" :show-overflow-tooltip="true" width="60px" sortable>
            </vxe-table-column>
            <vxe-table-column title="发起时间" field="createTime" :show-overflow-tooltip="true" width="130px" sortable>
            </vxe-table-column>
            <vxe-table-column title="工号名称" field="codescom" :show-overflow-tooltip="true" width="100px" sortable>
            </vxe-table-column>
            <vxe-table-column title="零部件名称" field="ardesart" :show-overflow-tooltip="true" width="100px" sortable>
            </vxe-table-column>
            <vxe-table-column title="图号" field="drawno" :show-overflow-tooltip="true" width="100px" sortable>
            </vxe-table-column>
            <vxe-table-column title="工序" field="gx" :show-overflow-tooltip="true" width="100px" sortable>
            </vxe-table-column>
            <vxe-table-column title="问题和建议描述" field="anote" :show-overflow-tooltip="true" width="200px">
            </vxe-table-column>
            <vxe-table-column title="关联设备编号" field="maCodice" :show-overflow-tooltip="true" width="150px">
            </vxe-table-column>
            <vxe-table-column title="后续处理部门" field="followDept" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <vxe-table-column title="问题分类确认" field="teconfirm" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <vxe-table-column title="问题描述确认（技术）" field="dealsupplement" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <vxe-table-column title="接收人" field="acceptUser" :show-overflow-tooltip="true" width="60px">
            </vxe-table-column>
            <vxe-table-column title="接收时间" field="acceptTime" :show-overflow-tooltip="true" width="130px">
            </vxe-table-column>
            <vxe-table-column title="处理意见" field="dealNote" :show-overflow-tooltip="true" width="200px">
            </vxe-table-column>
            <vxe-table-column title="处理人" field="dealUser" :show-overflow-tooltip="true" width="60px">
            </vxe-table-column>
            <vxe-table-column title="是否需闭环处理" field="isclosedloop" :show-overflow-tooltip="true" width="70px">
            </vxe-table-column>
            <vxe-table-column title="处理时间" field="dealTime" :show-overflow-tooltip="true" width="130px">
            </vxe-table-column>
            <vxe-table-column title="归零处理部门" field="loopDept" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <vxe-table-column title="当前流程" field="nodeName" show-overflow width="130px">
            </vxe-table-column>
            <vxe-table-column title="id" field="id" :show-overflow-tooltip="true" width="100px" :visible="false">
            </vxe-table-column>
            <!--vxe-table-column title="已闭环处理" field="isloop" :show-overflow-tooltip="true" width="70px">
        </vxe-table-column-->
            <vxe-table-column title="闭环处理意见" field="closedloopnote" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <vxe-table-column title="闭环处理人" field="loopUser" :show-overflow-tooltip="true" width="60px">
            </vxe-table-column>
            <vxe-table-column title="闭环完成时间" field="closedlooptime" :show-overflow-tooltip="true" width="130px">
            </vxe-table-column>
            <vxe-table-column title="是否需持续跟进" field="iscontinuous" :show-overflow-tooltip="true" width="70px">
            </vxe-table-column>
            <vxe-table-column title="持续改进部门" field="continuousDept" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <!--vxe-table-column title="已完成持续改进" field="iscontinuousover" :show-overflow-tooltip="true" width="70px">
        </vxe-table-column-->
            <vxe-table-column title="持续改进情况备注" field="continuousnote" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <vxe-table-column title="持续改进意见" field="continuoussuggest" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <!--vxe-table-column title="评价星级" field="closestarts" :show-overflow-tooltip="true" width="100px">
        </vxe-table-column-->
            <vxe-table-column title="持续改进处理人" field="continuousUser" :show-overflow-tooltip="true" width="60px">
            </vxe-table-column>
            <vxe-table-column title="关闭时间" field="closeTime" :show-overflow-tooltip="true" width="130px">
            </vxe-table-column>
            <vxe-table-column header-align="center" align="center" fixed="right" title="操作" width="130px">
              <template slot-scope="scope">
                <el-button size="mini" type="text" title="查看" fixed="right" @click="openInfo(scope.row)">查看
                </el-button>
              </template>
            </vxe-table-column>
          </vxe-table>
          <vxe-pager slot="footer" perfect size="small" :current-page="current" :page-size="size" :total="total"
            :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]" @page-change="currentChangeHandle"></vxe-pager>
        </div>
        <div>
          <h1 align="center">查询补充处理意见</h1>
          <vxe-table slot="body" border align="center" size="small" show-overflow highlight-current-row
            highlight-current-column :data="inputs" :loading="dataListLoading">
            <vxe-table-column title="序号" type="seq" width="50px">
            </vxe-table-column>
            <vxe-table-column title="补充处理意见" field="bcyj" :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column title="补充人" field="createdBy" :show-overflow-tooltip="true" width="100px">
            </vxe-table-column>
            <vxe-table-column title="补充时间" field="createdTime" :show-overflow-tooltip="true" width="200px">
            </vxe-table-column>
          </vxe-table>
          <vxe-pager slot="footer" perfect size="small" :current-page="current1" :page-size="size1" :total="total1"
            :layouts="[
    'PrevPage',
    'JumpNumber',
    'NextPage',
    'FullJump',
    'Sizes',
    'Total',
  ]" @page-change="currentChangeHandle"></vxe-pager>
        </div>
      </div>
    </single-page>
  </article>
</template>

<script>
  // import dealCraftcall from "../components/"

  export default {
    // name: "Process",
    // inject: ["reload"],
    data() {
      return {

        data: {
          path: '',
          name: '',
          title: '',
          url: 'mes/abnormal/abnormaldealcraftcall/components/dealcraftcall'
        },

        inputs: [],
        classOption: [],
        classOption1: [
          {
            value: "",
            label: "",
          },
          {
            value: "图纸问题",
            label: "图纸问题",
          },
          {
            value: "工艺路线问题",
            label: "工艺路线问题",
          },
          {
            value: "工艺卡片问题",
            label: "工艺卡片问题",
          },
          {
            value: "记录表问题",
            label: "记录表问题",
          },
          {
            value: "记录表填写错误/遗失等需补发",
            label: "记录表填写错误/遗失等需补发",
          },
          {
            value: "首制需要技术交底",
            label: "首制需要技术交底",
          },
          {
            value: "编程需求反馈",
            label: "编程需求反馈",
          },
          {
            value: "检测问题",
            label: "检测问题",
          },
          {
            value: "技术原因导致的质量问题",
            label: "技术原因导致的质量问题",
          },
          {
            value: "非技术原因导致的质量问题",
            label: "非技术原因导致的质量问题",
          },
          {
            value: "其他",
            label: "其他",
          },
        ],
        classOption2: [
          {
            value: "",
            label: "",
          },
          {
            value: "图纸优化建议",
            label: "图纸优化建议",
          },
          {
            value: "工艺路线优化建议",
            label: "工艺路线优化建议",
          },
          {
            value: "工序优化建议",
            label: "工序优化建议",
          },
          {
            value: "工时优化",
            label: "工时优化",
          },
          {
            value: "其他",
            label: "其他",
          },
        ],
        pickerOptions: {
          // disabledDate(time)
          // {
          //     return time.getTime()>Date.now();
          // },
          shortcuts: [
            {
              text: "今天",
              onClick(picker) {
                picker.$emit("pick", new Date());
              },
            },
            {
              text: "昨天",
              onClick(picker) {
                const date = new Date();
                date.setTime(date.getTime() - 3600 * 1000 * 24);
                picker.$emit("pick", date);
              },
            },
            {
              text: "一周前",
              onClick(picker) {
                const date = new Date();
                date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
                picker.$emit("pick", date);
              },
            },
          ],
        },
        disabled: true,
        formInline: {
          astatus: "",
          atype: "",
          adetail: "",
          emDegree: "",
          createUser: "",
          createTime: "",
          anote: "",
          maCodice: "",
          acceptUser: "",
          acceptTime: "",
          dealNote: "",
          dealtime: "",
          id: "",
          projectname: "",
          flbjname: "",
          drawno: "",
          gx: "",
          stop: "",
          aDepts: "",
          rateScore: "",
          fname: "",
          teconfirm: "",
          dealsupplement: "",
          dealnoteone: "",
          acceptuserone: "",
          dealtimeone: "",
          dealnotetwo: "",
          acceptusertwo: "",
          dealtimetwo: "",
          dealnotethree: "",
          acceptuserthree: "",
          dealtimethree: "",
          isclosedloop: "",
          isloop: "",
          closedloopnote: "",
          closedlooptime: "",
          iscontinuous: "",
          iscontinuousover: "",
          continuousnote: "",
          continuoussuggest: "",
          closestarts: "",
          closeTime: "",
          dealNote: "",
        },
        dataList: [],
        dataListLoading: false,
        currentOrgGroupId: "",
        current: 1,
        size: 10,
        current1: 1,
        size1: 10,
        total1: 0,
        total: 0,
        //message实例容器  用于关闭上一个message
        messageBox: null,
        dataListSelectionsId: "",
        dataListSelectionsName: "",
        isAloneDelete: "",
      };

    },
    components: {
      // dealCraftcall,
    },
    created() {
      this.getDataList();
    },
    methods: {

      //判断已接收状态的任务时间，对超出时间处理的标黄色背景
      rowClassName({ row }) {
        const nowTime = new Date()
        if (row.astatus === '已接收' && row.atype === '技术配合需求') {
          const diff = Math.abs(nowTime.getTime() - new Date(row.acceptTime).getTime())
          if (diff > 24 * 60 * 60 * 1000) {
            return 'yellow-row'
          }
        } else if (row.astatus === '已接收' && row.atype === '优化建议') {
          const diff = Math.abs(nowTime.getTime() - new Date(row.acceptTime).getTime())
          if (diff > 3 * 24 * 60 * 60 * 1000) {
            return 'yellow-row'
          }
        }
      },

      onelevelChange() {
        delete this.formInline.adetail;

        if (this.formInline.atype == "") {
          this.classOption = [];
        } else if (this.formInline.atype == "优化建议") {
          this.classOption = this.classOption2;
        } else {
          this.classOption = this.classOption1;
        }
        this.current = 1
        this.getDataList();
      },

      //二级分类查询
      twolevelChange() {
        this.current = 1
        this.getDataList();
      },

      //状态查询
      statusChangge() {
        this.current = 1
        this.getDataList();
      },

      // 单击查看补充处理意见
      deviceRowClickHandle(val) {
        console.log(val);
        this.appHttp({
          url: this.appHttp.adornAppUrl("/craftcall/" + val.row.id),
          method: "get",
        }).then(({ data }) => {
          console.log(JSON.stringify(data));
          if (data && data.code === 40000) {
            this.inputs = data.page.records;
            this.total1 = data.page.total;
          }
        });
      },

      openInfo(row) {
        this.data.path = "工艺询呼";
        this.data.name = "QueryCraftCall"
        this.data.title = "工艺询呼记录详细信息"
        this.$router.createDynamicRoute(this.data, { 'versionId': row.id }, true)
      },

      // editHandler(id) {
      //   this.$router.openTaskWindow({
      //     formId: id,
      //     flowCode: "AbnAddCraftCallReceive",
      //   });
      // },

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

      scoresHandle(id) {
        this.$refs.scores.init(id);
      },

      // dealCraftcall(id) {
      //   this.$refs.dealCraftcall.init(id);
      // },

      getDataList() {
        this.dataList = [];
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        this.dataListLoading = true;

        this.appHttp({
          url: this.appHttp.adornAppUrl("/craftcall/selectAllData"),
          method: "get",
          params: this.appHttp.adornParams({
            current: this.current,
            size: this.size,
            search: this.formInline,
            userName: this.userInfo.user.userName,
          }),
        }).then(({ data }) => {
          console.log(JSON.stringify(data));
          if (data && data.code === 40000) {
            console.log(2, data);
            if (data.page !== undefined) {
              this.dataList = data.page.records;
              console.log(this.dataList);
              this.total = data.page.total;
              this.inputs = data.inputs;
              console.log(this.inputs);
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
        this.current = 1
        this.getDataList();
      },

      //重写导出
      exportExcel() {
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        this.appHttp({
          url: this.appHttp.adornAppUrl("/craftcall/exportData"),
          method: "post",
          responseType: 'blob',
          data: this.appHttp.adornParams({
            search: this.formInline,
            userName: this.userInfo.user.userName,
          }),
        }).then((res) => {
          let fileName = this.formatDate()
          const url = URL.createObjectURL(new Blob([res.data]))
          const link = document.createElement('a')
          link.href = url
          link.download = fileName + ".xlsx"
          link.click()
          this.messageBox && this.messageBox.close()
          this.messageBox = this.$message({
            message: '数据导出成功',
            type: 'success',
          })
        }
        );
      },

      formatDate() {
        let now = new Date()
        const year = now.getFullYear()
        const month = ("0" + (now.getMonth() + 1)).slice(-2)
        const day = ("0" + now.getDate()).slice(-2)
        const hour = ("0" + now.getHours()).slice(-2)
        const minute = ("0" + now.getMinutes()).slice(-2)
        const second = ("0" + now.getSeconds()).slice(-2)
        return year + "-" + month + "-" + day + "-" + hour + "-" + minute + "-" + second
      }
    },
  };
</script>

<style>
  .yellow-row {
    background-color: #eed91b;
  }
</style>