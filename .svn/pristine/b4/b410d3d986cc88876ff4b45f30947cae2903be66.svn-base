<template>
  <article>
    <!-- 弹窗，签到表-->
    <AddExam ref="AddExam" @refreshDataList="getDataList"></AddExam>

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
                  placeholder="请输入试题内容进行搜索"
                  size="small"
                  v-model="formInline.content"
                  clearable
                  style="width: 260px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="题目主题：">
                <el-select
                  v-model="formInline.topic"
                  placeholder="请选择题目主题"
                  clearable
                  filterable
                  style="width: 200px;"
                >
                  <el-option
                    v-for="item in TopicList"
                    :key="item.topic"
                    :label="item.topic"
                    :value="item.topic"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-button type="primary" @click="getDataList">查询</el-button>
            </el-form>
          </template>
          <template v-slot:tools>
            <el-button
              round
              type="primary"
              @click="examHandle()"
              style="margin-right: 15px;"
              >上传题库</el-button
            >
            <el-button
              round
              type="primary"
              @click="exportAll()"
              style="margin-right: 15px;"
              >导出所有数据</el-button
            >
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
          title="试题编号"
          field="id"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="试题内容"
          field="content"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <!-- <vxe-table-column title="选项A" field="typea" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="选项B" field="typeb" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="选项C" field="typec" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="选项D" field="typed" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column> -->
        <vxe-table-column
          title="试题类型"
          field="type"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="答案"
          field="ans"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="备注"
          field="bz"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="权重"
          field="qz"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="命中次数"
          field="cs"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="题号"
          field="xh"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="题目主题"
          field="topic"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="试题编号"
          field="topicId"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>

        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="100"
          title="操作"
        >
          <template slot-scope="scope">
            <!-- <el-button
                size="mini"
                type="text"
                title="修改"
                @click="addOrUpdateHandle(scope.row.id)">修改
            </el-button> -->
            <el-button
              size="mini"
              type="text"
              title="删除"
              @click="deleteHandle(true, scope.row.id, scope.row.topicId)"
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
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";
import AddExam from "../components/AddExam.vue";

export default {
  name: "exam",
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

      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",

      TopicList:"",

      //查询条件
      formInline: {
        content: "",
        topic: "",
        // datelist:'',
        // type: '',
        // plate: '',
      },
    };
  },
  components: {
    singleSelectionTree,
    AddExam,
  },
  created() {
    this.getTopicList();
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
      this.formInline.content = "";
      this.formInline.topic = "";

      //   (this.formInline.datelist = "");

      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].topicId);
      }
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/exam"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
        }),
      }).then(({ data }) => {
        // console.log("试题信息：",data);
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
    //获取题目主题
    getTopicList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/exam/getTopicList"),
        method: "get",
      }).then(({ data }) => {
        // console.log("获取题目主题", data);
        if (data && data.code === 40000) {
          this.TopicList = data.page;
        } else {
          this.TopicList = [];
        }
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
                        您确定要对试题编号为&nbsp ${names.join(
                          ", "
                        )} &nbsp的试题进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/trainmanage/exam"),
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

    //上传题库
    examHandle(id) {
      this.$nextTick(() => {
        this.$refs.AddExam.init(id);
      });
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
      this.filename = "导出数据" + y + m + d + hh + mm + ss;
    },
    //导出所有数据
    exportAll() {
      // if(this.total > 8000){
      //   var msg = "导出数据量超过8000,请联系管理员处理!";
      //   this.$message.warning(msg);
      //   return;
      // }

      this.getFilename();
      // console.log(this.search);
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/exam/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          search: this.search,
        }),
      }).then(({ data }) => {
        // console.log("项目全部导出：",data);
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
