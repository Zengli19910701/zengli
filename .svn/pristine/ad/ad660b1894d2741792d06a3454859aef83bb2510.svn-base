<template>
  <el-dialog
    title="培训考试成绩列表"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1200px"
    append-to-body
  >
    <!-- <h3 style="text-align: center;">培训考试成绩汇总表</h3> -->
    <el-form :model="dataForm" ref="dataForm" label-width="80px">
      <el-row>
        <el-col :span="12">
          <el-form-item label="课程名称" prop="courseName">
            <el-input
              v-model="dataForm.courseName"
              placeholder="编号"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="时间" prop="closeDate">
            <el-input
              v-model="dataForm.closeDate"
              placeholder="名称"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item>
        <el-button
          size="mini"
          type="primary"
          title="打印培训考试成绩表"
          @click="dydata(dataForm.courseNumber)"
          >打印培训考试成绩表
        </el-button>
      </el-form-item>

      <vxe-table
        align="center"
        size="small"
        max-height="500px"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :data="dataList"
        :edit-config="{ trigger: 'click', model: 'cell' }"
      >
        <vxe-table-column
          title="序号"
          type="seq"
          width="50"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="部门"
          field="scoredept"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="姓名"
          field="scorename"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="得分"
          field="score"
          :show-overflow-tooltip="true"
          min-width="80"
          :edit-render="{ name: 'input' }"
        >
        </vxe-table-column>
        <vxe-table-column
          title="得分id"
          field="scoreid"
          :show-overflow-tooltip="true"
          min-width="80"
          v-if="false"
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
              title="修改分数"
              @click="setdata(scope.row.scoreid, scope.row.score)"
              >修改分数
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false">取消</el-button>
    </span>
    <!-- 弹窗，考试表-->
    <dydata ref="dydata" @refreshDataList="getDataList"></dydata>
  </el-dialog>
</template>
​
<script>
import dydata from "./dydata";

export default {
  name: "score",
  data() {
    return {
      visible: false,
      dataForm: {},
      dataList: [],

      formInline: {
        courseName: "",
        scorename: "",
      },
      id: "",
    };
  },
  components: {
    dydata,
  },
  methods: {
    //初始化
    init(id) {
      console.log(id);
      this.id = id;
      this.visible = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/course/scoreHandle/" + id),
        methods: "get",
      }).then(({ data }) => {
        console.log("考试表数据：", data);
        if (data && data.code === 40000) {
          this.dataForm = data.instance[0];
          this.dataList = data.instance[1];
        }
      });
    },
    // 修改分数
    setdata(id, score) {
      console.log(id, score);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/course/setScore"),
        method: "PUT",
        params: this.appHttp.adornParams({
          scoreid: id,
          score: score,
        }),
      }).then(({ data }) => {
        console.log("修改分数信息：", data);
        if (data && data.code === 40000) {
          this.init(this.id);
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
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
    dydata(id) {
      console.log(id);
      this.$nextTick(() => {
        this.$refs.dydata.init(id);
      });
    },
  },
};
</script>
