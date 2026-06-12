<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <!-- 弹窗，培训人员范围表-->
    <setTrainer ref="setTrainer" @refreshDataList="getDataList"></setTrainer>

    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.refresh }">
          <template v-slot:buttons>
            <el-form
              :inline="true"
              :model="formInline"
              style="margin-left: 10px;margin-top: 15px;"
            >
              <el-form-item label="搜索条件：">
                <el-input
                  placeholder="请输入培训人名称/部门或课程编号/名称进行搜索"
                  size="small"
                  v-model="formInline.trainusername"
                  clearable
                  style="width: 360px;"
                >
                </el-input>
              </el-form-item>
              <el-button type="primary" @click="getDataList">查询</el-button>
              <!-- <el-button type="primary" title="课程-人员" @click="trainerHandle()" >人员范围</el-button> -->
            </el-form>
          </template>
          <template v-slot:tools>
            <el-button
              round
              type="primary"
              @click="exportAll()"
              style="margin-right: 15px;"
              >导出所有数据</el-button
            >
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrUpdateHandle()"
              style="margin-right: 12px"
              icon="vxe-icon--plus"
            ></vxe-button>
            <vxe-button
              title="批量删除"
              type="submit"
              :circle="true"
              icon="el-icon-delete"
              @click="deleteHandle(false, '', '')"
              :disabled="dataListSelectionsId.length <= 0"
              style="margin-right: 12px"
            ></vxe-button>
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table
        slot="body"
        align="center"
        size="small"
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
        :data="dataList"
      >
        <vxe-table-column
            type="checkbox"
            field="checkbox"
            width="50"
            fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="ID"
          field="trainerId"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="考试标识"
          field="examFlag"
          :show-overflow-tooltip="true"
          min-width="80"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.examFlag === false"
              type="primary"
              effect="dark"
              >否</el-tag
            >
            <el-tag
              v-if="scope.row.examFlag === true"
              type="primary"
              effect="dark"
              >是</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="考试时间"
          field="examTime"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="签到标识"
          field="signFlag"
          :show-overflow-tooltip="true"
          min-width="80"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.signFlag === false"
              type="primary"
              effect="dark"
              >否</el-tag
            >
            <el-tag
              v-if="scope.row.signFlag === true"
              type="primary"
              effect="dark"
              >是</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="签到时间"
          field="sigTime"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="课程编号"
          field="coursenum"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="课程名称"
          field="coursename"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="姓名"
          field="trainusername"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="部门"
          field="trainuserdept"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="总体学习进度"
          field="totalLearningProgress"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="课件数量"
          field="fileCount"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="学习完课件数量"
          field="finishCount"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否请假"
          field="leaveFlag"
          :show-overflow-tooltip="true"
          min-width="80"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.leaveFlag === false"
              type="primary"
              effect="dark"
              >否</el-tag
            >
            <el-tag
              v-if="scope.row.leaveFlag === true"
              type="primary"
              effect="dark"
              >是</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="请假时间"
          field="leaveTime"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否学完所有课程附件"
          field="finishAllCourseAttachment"
          :show-overflow-tooltip="true"
          min-width="200"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.finishAllCourseAttachment === false"
              type="primary"
              effect="dark"
              >否</el-tag
            >
            <el-tag
              v-if="scope.row.finishAllCourseAttachment === true"
              type="primary"
              effect="dark"
              >是</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="额外加入学生"
          field="isExtraStudent"
          :show-overflow-tooltip="true"
          min-width="120"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.isExtraStudent === false"
              type="primary"
              effect="dark"
              >否</el-tag
            >
            <el-tag
              v-if="scope.row.isExtraStudent === true"
              type="primary"
              effect="dark"
              >是</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="截止日期"
          field="totalFinisheTime"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="推荐标识"
          field="fingerPrint"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>

        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="160"
          title="操作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="修改"
              @click="addOrUpdateHandle(scope.row.trainerId)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              @click="
                deleteHandle(true, scope.row.trainerId, scope.row.trainerId)
              "
              >删除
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
​
<script>
import addOrUpdate from "../components/AddTrainer.vue";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";
import setTrainer from "../components/setTrainer.vue";

export default {
  name: "trainer",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,

      formInline: {
        trainusername: "",
        datelist: "",
      },

      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",

      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
    };
  },
  components: {
    addOrUpdate,
    singleSelectionTree,
    setTrainer,
  },
  created() {
    this.getDataList();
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

    refresh() {
      this.formInline.trainusername = "";
      this.formInline.datelist = "";

      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].trainerId);
        this.dataListSelectionsName.push(val.records[i].trainerId);
      }
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/trainer"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
        }),
      }).then(({ data }) => {
        console.log("课程信息：", data);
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
    // 新增 / 修改
    addOrUpdateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
    },
    //培训人员管理
    trainerHandle() {
      this.$nextTick(() => {
        this.$refs.setTrainer.init();
      });
    },

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
      let ids = isAloneDelete ? [id] : this.dataListSelectionsId;
      let names = isAloneDelete ? [name] : this.dataListSelectionsName;
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对培训人员ID为&nbsp ${names.join(
                          ", "
                        )} &nbsp的人员进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/trainmanage/trainer"),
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
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
    },
    //获取文件名称
    getFilename() {
      var dt = new Date();
      var y = dt.getFullYear();
      var m = dt.getMonth() + 1;
      var d = dt.getDate();
      var hh = dt.getHours();
      var mm = dt.getMinutes();
      var ss = dt.getSeconds();
      if (m < 10) {
        m = "0" + m;
      }
      if (d < 10) {
        d = "0" + d;
      }
      this.filename = "培训人员清单" + y + m + d + hh + mm + ss;
    },
    //导出所有数据
    exportAll() {
      // if(this.total > 8000){
      //   var msg = "导出数据量超过8000,请联系管理员处理!";
      //   this.$message.warning(msg);
      //   return;
      // }

      this.getFilename();
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/trainer/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          search: json,
        }),
      }).then(({ data }) => {
        console.log("项目全部导出：", data);
        if (data && data.code === 40000) {
          if (data.page !== undefined && data.page.length > 0) {
            // this.dataList = data.page.records
            // this.total = data.page.total
            //导出到excel
            const list = data.page;
            this.$refs.dataTable.exportData({
              //默认勾选源
              filename: this.filename,
              //是否显示头部
              isHeader: true,
              //是否显示尾部
              isFooter: true,
              //原数据是否显示，有则不渲染表格，无则渲染表格
              original: false,
              type: "xml",
              data: list,
              isMerge: true,
              message: true,
            });
            this.getDataList();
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
  },
};
</script>
<style scoped>
.el-input__inner::placeholder {
  white-space: normal !important;
}
</style>
