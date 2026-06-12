<template>
  <article>
    <!-- 弹窗，签到表-->
    <AddPapers ref="AddPapers" @refreshDataList="getDataList"></AddPapers>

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
                  placeholder="请输入试卷名称进行搜索"
                  size="small"
                  v-model="formInline.pname"
                  clearable
                  style="width: 190px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="题库范围：">
                <el-select
                  v-model="formInline.topic"
                  placeholder="请选择题目主题"
                  clearable
                  filterable
                  style="width: 170px;"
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
              <el-form-item label="考试开始时间：">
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
            <!-- <el-button
              round
              type="primary"
              @click="exportAll()"
              style="margin-right: 15px;"
              >导出所有数据</el-button
            > -->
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
          title="id"
          field="id"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="试卷编号"
          field="pid"
          :show-overflow-tooltip="true"
          min-width="180"
        >
        </vxe-table-column>
        <vxe-table-column
          title="试卷名称"
          field="pname"
          :show-overflow-tooltip="true"
          min-width="180"
        >
        </vxe-table-column>
        <vxe-table-column
          title="试卷创建时间"
          field="createtime"
          :show-overflow-tooltip="true"
          min-width="180"
        >
        </vxe-table-column>
        <vxe-table-column
          title="考试时间（分钟）"
          field="plimit"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="考试开始时间"
          field="effecttime"
          :show-overflow-tooltip="true"
          min-width="180"
        >
        </vxe-table-column>
        <vxe-table-column
          title="考试结束时间"
          field="invalidtime"
          :show-overflow-tooltip="true"
          min-width="180"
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
          title="考试人员范围"
          field="ranges"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单选题个数"
          field="smodel"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单选题每题分数"
          field="sfs"
          :show-overflow-tooltip="true"
          min-width="130"
        >
        </vxe-table-column>
        <vxe-table-column
          title="多选题个数"
          field="mmodel"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="多选题每题分数"
          field="mfs"
          :show-overflow-tooltip="true"
          min-width="130"
        >
        </vxe-table-column>
        <vxe-table-column
          title="判断题个数"
          field="pmodel"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="判断题每题分数"
          field="pfs"
          :show-overflow-tooltip="true"
          min-width="130"
        >
        </vxe-table-column>
        <vxe-table-column
          title="总分"
          field="zs"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="题库范围"
          field="topic"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="及格分数"
          field="hgfs"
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
            <el-button
                size="mini"
                type="text"
                title="修改"
                @click="addOrUpdateHandle(scope.row.id)">修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              @click="deleteHandle(true, scope.row.id, scope.row.pname)"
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
import AddPapers from "../components/AddPapers.vue";

export default {
  name: "papers",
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
        pname: "",
        topic: "",
        datelist:"",
      },
    };
  },
  components: {
    singleSelectionTree,
    AddPapers,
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
      this.formInline.pname = "";
      this.formInline.topic = "";
      this.formInline.datelist = "";

      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].pname);
      }
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/papers"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
        }),
      }).then(({ data }) => {
        console.log("试卷信息：",data);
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
        this.$refs.AddPapers.init(id);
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
                        您确定要对试卷名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的试卷进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/trainmanage/papers"),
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
        url: this.appHttp.adornAppUrl("/trainmanage/papers/getAlltoExcel"),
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
