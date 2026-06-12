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
            <el-row>
              <el-form
                :inline="true"
                :model="formInline"
                style="margin-left: 10px;margin-top: 15px;"
              >
                <el-form-item label="搜索条件：">
                  <el-input
                    placeholder="请输入部门名称进行搜索"
                    size="small"
                    v-model="formInline.deptName"
                    clearable
                    style="width: 200px;"
                  >
                  </el-input>
                </el-form-item>
                <el-date-picker
                  style="width: 120px;"
                  v-model="formInline.periodNum"
                  value-format="yyyyMM"
                  clearable
                  type="month"
                  placeholder="选择月份"
                >
                </el-date-picker>
                <el-button type="primary" @click="getDataList">查询</el-button>
              </el-form>
            </el-row>
            <!-- <el-row>
              <el-col>
                <el-input
                    placeholder="请输入成绩进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="margin-right: 10px;">
                  <el-button slot="append"
                             icon="el-icon-search" @click="getDataList"></el-button>
                </el-input>
              </el-col>
            </el-row> -->
          </template>
          <template v-slot:tools>
            <el-upload
              style="margin-right: 12px;"
              action
              :on-change="onChange"
              :auto-upload="false"
              :show-file-list="true"
              :limit="1"
              :file-list="fileList"
              :headers="headers"
            >
              <el-button
                type="primary"
                icon="el-iocn-upload2"
                round
                size="mini"
                style="margin-right: 20px;"
                v-if="formInline.periodNum !== null"
                >导入数据</el-button
              >
            </el-upload>
            <el-button
              v-show="!iscz"
              type="primary"
              icon="el-iocn-upload2"
              round
              size="mini"
              style="margin-right: 20px;"
              @click="setData()"
              >导入数据保存</el-button
            >
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrUpdateHandle()"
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
        ref="dataTable"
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
          field="publicityId"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="部门名称"
          field="deptName"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="日期"
          field="periodNum"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="内宣计划数"
          field="innerPlan"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="内宣完成数"
          field="innerFinish"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="内宣完成率"
          field="innerRate"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="视频计划数"
          field="videoPlan"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="视频完成数"
          field="videoFinish"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="视频完成率"
          field="videoRate"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          v-if="iscz"
          fixed="right"
          header-align="center"
          align="center"
          width="150"
          title="操作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="修改"
              @click="addOrUpdateHandle(scope.row.publicityId)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              @click="
                deleteHandle(true, scope.row.publicityId, scope.row.deptName)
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
import addOrUpdate from "../components/AddPublicity.vue";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";

import * as XLSX from "xlsx";

export default {
  name: "Publicity",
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

      search: "",
      formInline: {
        deptName: "",
        periodNum: "",
      },

      //批量导入
      headers: { "Content-Type": "muiltipart/form-data" },
      fileType: ["xls", "xlsx"],
      filename: "",
      fileList: [],

      //操作栏显示
      iscz: true,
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
      this.search = "";
      this.formInline.deptName = "";
      this.formInline.periodNum = "";

      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].publicityId);
        this.dataListSelectionsName.push(val.records[i].deptName);
      }
    },
    getDataList() {
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Publicity"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          // 'search': this.search
          searchModel: json,
        }),
      }).then(({ data }) => {
        console.log("宣传情况：", data);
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
                        您确定要对部门名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的信息进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/Publicity"),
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

    //点击 批量导入 按钮
    onChange(file, fileList) {
      this.iscz = false;
      //保留原始文件名
      this.filename = file.name;
      //如果文件名太长，截取显示
      var fn = file.name;
      if (fn.length > 10) {
        var hzwz = fn.lastIndexOf(".");
        var hz = fn.substr(hzwz);
        fn = fn.slice(0, 8) + "***" + hz;
        file.name = fn;
      }
      if (this.beforeUpload(file)) {
        this.readExcel(file);
      }
    },
    //上传前校验
    beforeUpload(file) {
      if (file.type != "" || file.type != null || file.type != undefined) {
        //截取文件后缀，判断文件类型
        const FileExt = this.filename.replace(/.+\./, "").toLowerCase();
        //计算文件大小，并限制5M以内
        const isLt5M = file.size / 1024 / 1024 < 5;
        if (!isLt5M) {
          this.$message.error("上传文件大小不能超过5M");
          return false;
        }
        //如果文件类型不在允许上传的范围内，不允许上传
        if (this.fileType.includes(FileExt)) {
          return true;
        } else {
          this.$message.error("上传的文件格式不对");
          return false;
        }
      }
    },
    //读取Excel数据
    readExcel(rawFile) {
      const fileReader = new FileReader();
      fileReader.onload = (ev) => {
        try {
          const data = ev.target.result;
          const workbook = XLSX.read(data, { type: "binary" });
          const params = [];
          //取对应表生成JSON表格内容
          workbook.SheetNames.forEach((item) => {
            const worksheet = workbook.Sheets[item];

            // 获取第一行数据
            const header = XLSX.utils.sheet_to_json(worksheet, {
              header: 1,
            })[0];

            // 从第二行开始生成JSON表格内容
            const dataList = XLSX.utils.sheet_to_json(worksheet, { range: 1 });
            params.push({
              header: header,
              name: item,
              // dataList: XLSX.utils.sheet_to_json(workbook.Sheets[item]),
              dataList: XLSX.utils.sheet_to_json(worksheet, { range: 1 }),
            });
            console.log(1, params);
            //获取xlsx数据，判断是否重复
            this.dataList = params[0].dataList;
            if (
              params[0].dataList[0].deptName == undefined ||
              params[0].dataList[0].deptName == undefined
            ) {
              for (let i = 0; i < params[0].dataList.length; i++) {
                // this.dataList[i].publicityId = params[0].dataList[i].id
                // this.dataList[i].deptNum = params[0].dataList[i].部门编号
                this.dataList[i].deptName = params[0].dataList[i].部门名称;
                // this.dataList[i].newsIndex = params[0].dataList[i]["新闻稿件录用指标（篇/月）"]
                this.dataList[i].innerPlan = params[0].dataList[i].内宣计划数;
                this.dataList[i].innerFinish = params[0].dataList[i].内宣完成数;
                this.dataList[i].innerRate = params[0].dataList[i].内宣完成率;
                this.dataList[i].videoPlan = params[0].dataList[i].视频计划数;
                this.dataList[i].videoFinish = params[0].dataList[i].视频完成数;
                this.dataList[i].videoRate = params[0].dataList[i].视频完成率;
                this.dataList[i].periodNum = this.formInline.periodNum;
              }
            }
          });
          this.upload(params.dataList);
          //表头无合并情况
          if (this.dataList.length > 0) {
            //获取Excel中第一个表格数据tableData[0][0]，并且把表头提前出来
            for (const key in this.dataList[0][0]) {
              this.tableHead.push(key);
            }
          }
        } catch (e) {
          console.log("error" + e);
          return false;
        }
      };
      fileReader.readAsBinaryString(rawFile.raw);
    },
    //批量导入数据保存
    setData() {
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Publicity/Allupdate"),
        method: "post",
        data: this.appHttp.adornParams(this.$refs.dataTable.data),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
          this.refresh();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
          this.refresh();
        }
      });
    },
  },
};
</script>
