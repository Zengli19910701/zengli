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
              <el-col>
                <el-input
                  placeholder="请输入编号/名称进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="margin-right: 10px;width: 300px;"
                >
                  <el-button
                    slot="append"
                    icon="el-icon-search"
                    @click="getDataList"
                  ></el-button>
                </el-input>
                <!-- <el-button-group>
                  <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                    <el-button class="reset-btn"
                               type="media"
                               size="small"
                               icon="el-icon-refresh"
                               @click="refresh()">
                    </el-button>
                  </el-tooltip>
                </el-button-group> -->
              </el-col>
            </el-row>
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
                >导入数据</el-button
              >
            </el-upload>
            <el-button
              round
              type="primary"
              @click="exportAll()"
              style="margin-right: 15px;"
              >导出所有数据</el-button
            >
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
        <!-- <vxe-table-column
            type="seq"
            width="50"
            fixed="left"
        ></vxe-table-column> -->
        <vxe-table-column
          title="项目编号"
          field="projectNumber"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="项目名称"
          field="projectName"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="项目状态"
          field="status"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.status === 'ENABLE'"
              type="primary"
              effect="dark"
              >执行</el-tag
            >
          </template>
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
              @click="addOrUpdateHandle(scope.row.projectId)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              @click="
                deleteHandle(true, scope.row.projectId, scope.row.projectName)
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
import addOrUpdate from "../components/AddProject.vue";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";

import * as XLSX from "xlsx";

export default {
  name: "Project",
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
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",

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
      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].projectId);
        this.dataListSelectionsName.push(val.records[i].projectName);
      }
    },
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/logistics/Project"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        console.log("项目：", data);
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
                        您确定要对项目名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的工号进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/logistics/Project"),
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
            params.push({
              name: item,
              dataList: XLSX.utils.sheet_to_json(workbook.Sheets[item]),
            });
            console.log(1, XLSX.utils.sheet_to_json(workbook.Sheets[item]));
            //获取xlsx数据，判断是否重复
            this.dataList = params[0].dataList;
            if (
              params[0].dataList[0].projectName == undefined ||
              params[0].dataList[0].projectName == undefined
            ) {
              for (let i = 0; i < params[0].dataList.length; i++) {
                this.dataList[i].projectId = params[0].dataList[i].项目id;
                this.dataList[i].projectNumber = params[0].dataList[i].项目编号;
                this.dataList[i].projectName = params[0].dataList[i].项目名称;
                if (params[0].dataList[i].项目状态 == "执行") {
                  this.dataList[i].status = "ENABLE";
                }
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
      console.log();
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/logistics/Project/Allupdate"),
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
          this.iscz = true;
          this.refresh();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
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
      console.log(this.search);
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/logistics/Project/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          search: this.search,
        }),
      }).then(({ data }) => {
        console.log("项目全部导出：", data);
        if (data && data.code === 40000) {
          if (data.page !== undefined && data.page.length > 0) {
            // this.dataList = data.page.records
            // this.total = data.page.total
            //导出到excel
            const list = data.page;
            console.log(list);
            list.forEach((item) => {
              if (item.status == "ENABLE") {
                item.status = "执行";
              } else {
                item.status = "执行";
              }
            });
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
