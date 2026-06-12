<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.refresh }">
          <template v-slot:buttons>
            <el-form :inline="true" :model="formInline">
              <el-form-item label="搜索条件：">
                <el-input
                  placeholder="请输入课程编号或名称进行搜索"
                  size="small"
                  v-model="formInline.courseNumber"
                  clearable
                  style="width: 360px;"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="授课截至时间：">
                <el-date-picker
                  size="small"
                  v-model="formInline.datelist"
                  clearable
                  style="width: 250px;"
                  type="daterange"
                  value-format="yyyy-MM-dd"
                  range-separator="-"
                  start-placeholde="开始时间"
                  end-placeholde="结束时间"
                >
                </el-date-picker>
              </el-form-item>

              <el-button type="primary" @click="getDataList">查询</el-button>
            </el-form>
          </template>
          <template v-slot:tools>
            <!-- <el-button round type="primary" @click="exportAll()" style="margin-right: 15px;">导出所有数据</el-button> -->
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrUpdateHandle()"
              style="margin-right: 12px"
              icon="vxe-icon--plus"
            ></vxe-button>
            <!-- <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"
                        :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button> -->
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
          title="课程编号"
          field="courseNumber"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="课程名称"
          field="courseName"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="地点"
          field="classroom"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="课程类型"
          field="trainMode"
          :show-overflow-tooltip="true"
          min-width="80"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.trainMode === 'ONLINE'"
              type="primary"
              effect="dark"
              >线上</el-tag
            >
            <el-tag
              v-if="scope.row.trainMode === 'ONSITE'"
              type="primary"
              effect="dark"
              >线下</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="教师"
          field="teacher"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="级别"
          field="courseLevel"
          :show-overflow-tooltip="true"
          min-width="80"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.courseLevel === 'FIRSTLEVEL'"
              type="primary"
              effect="dark"
              >一级</el-tag
            >
            <el-tag
              v-if="scope.row.courseLevel === 'SECONDLEVEL'"
              type="primary"
              effect="dark"
              >二级</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="考试类型"
          field="examType"
          :show-overflow-tooltip="true"
          min-width="80"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.examType === 'EXAM'"
              type="primary"
              effect="dark"
              >必考</el-tag
            >
            <el-tag
              v-if="scope.row.examType === 'EXEMPT'"
              type="primary"
              effect="dark"
              >选考</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="学习类型"
          field="courseType"
          :show-overflow-tooltip="true"
          min-width="80"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.courseType === 'MUSTLEARN'"
              type="primary"
              effect="dark"
              >必学</el-tag
            >
            <el-tag
              v-if="scope.row.courseType === 'SELECTLEARN'"
              type="primary"
              effect="dark"
              >选学</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="评价类型"
          field="evaluateType"
          :show-overflow-tooltip="true"
          min-width="80"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.evaluateType === 'AFTEREVAL'"
              type="primary"
              effect="dark"
              >必评</el-tag
            >
            <el-tag
              v-if="scope.row.evaluateType === 'NOEVAL'"
              type="primary"
              effect="dark"
              >选评</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="文件"
          field="fileURL"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>

        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="200"
          title="操作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="上传题库"
              @click="signInHandle(scope.row.courseNumber)"
              >上传题库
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
import addOrUpdate from "../components/AddCourse.vue";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";

export default {
  name: "courselist",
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
        courseNumber: "",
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
      this.formInline.courseNumber = "";
      this.formInline.datelist = "";

      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].courseNumber);
        this.dataListSelectionsName.push(val.records[i].courseName);
      }
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/course"),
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
                        您确定要对任务编号为&nbsp ${names.join(
                          ", "
                        )} &nbsp的任务进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/safeproduction/yhd"),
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
  },
};
</script>
