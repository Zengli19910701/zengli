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
                    v-model="formInline.remark"
                    clearable
                    style="width: 200px;"
                  >
                  </el-input>
                </el-form-item>
                <el-button type="primary" @click="getDataList">查询</el-button>

                <el-select
                  v-model="zzmc"
                  style="width: 150px;margin-left: 10px;"
                  placeholder="请选择"
                  @change="
                    zzsj = '1';
                    jdnf = '';
                    jdsj = '';
                    ydsj = '';
                  "
                >
                  <el-option key="1" label="基层党组织" value="1"></el-option>
                  <el-option key="2" label="基层工会组织" value="2"></el-option>
                  <el-option key="3" label="基层团组织" value="3"></el-option>
                </el-select>
                <el-select
                  v-model="zzsj"
                  style="width: 80px;"
                  placeholder="请选择"
                  @change="
                    jdnf = '';
                    jdsj = '';
                    ydsj = '';
                  "
                  clearable
                >
                  <el-option key="1" label="季度" value="1"></el-option>
                  <el-option
                    key="2"
                    label="月度"
                    value="2"
                    v-if="zzmc == '1'"
                  ></el-option>
                </el-select>
                <el-date-picker
                  v-if="zzsj == '1'"
                  style="width: 100px;"
                  v-model="jdnf"
                  value-format="yyyy"
                  clearable
                  type="year"
                  placeholder="选择年"
                >
                </el-date-picker>
                <el-select
                  v-if="zzsj == '1'"
                  style="width: 110px;"
                  v-model="jdsj"
                  clearable
                  placeholder="选择季度"
                >
                  <el-option key="01" label="第一季度" value="01"></el-option>
                  <el-option key="02" label="第二季度" value="02"></el-option>
                  <el-option key="03" label="第三季度" value="03"></el-option>
                  <el-option key="04" label="第四季度" value="04"></el-option>
                </el-select>
                <el-date-picker
                  v-if="zzsj == '2'"
                  style="width: 120px;"
                  v-model="ydsj"
                  value-format="yyyy-MM"
                  clearable
                  type="month"
                  placeholder="选择月份"
                >
                </el-date-picker>
              </el-form>
            </el-row>
            <!-- <el-row style="margin-left: 10px;">
              <el-select v-model="zzmc" style="width: 150px;" placeholder="请选择" @change="zzsj='1';jdnf='';jdsj='';ydsj=''">
                <el-option key="1" label="基层党组织" value="1"></el-option>
                <el-option key="2" label="基层工会组织" value="2"></el-option>
                <el-option key="3" label="基层团组织" value="3"></el-option>
              </el-select>
              <el-select v-model="zzsj" style="width: 80px;" placeholder="请选择" @change="jdnf='';jdsj='';ydsj=''">
                <el-option key="1" label="季度" value="1"></el-option>
                <el-option key="2" label="月度" value="2" v-if="zzmc == '1'"></el-option>
              </el-select>
              <el-date-picker
                v-if="zzsj == '1'"
                style="width: 100px;"
                v-model="jdnf"
                type="year"
                placeholder="选择年">
              </el-date-picker>
              <el-select v-if="zzsj == '1'" style="width: 110px;" v-model="jdsj" placeholder="选择季度">
                <el-option key="01" label="第一季度" value="01"></el-option>
                <el-option key="02" label="第二季度" value="02"></el-option>
                <el-option key="03" label="第三季度" value="03"></el-option>
                <el-option key="04" label="第四季度" value="04"></el-option>
              </el-select>
              <el-date-picker
                  v-if="zzsj == '2'"
                  style="width: 120px;"
                  v-model="ydsj"
                  type="month"
                  value-format="yyyy-MM"
                  placeholder="选择月份">
              </el-date-picker>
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
                v-if="updis()"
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
            <!-- <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                        icon="vxe-icon--plus"></vxe-button> -->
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
          field="assessmentId"
          :show-overflow-tooltip="true"
          v-if="false"
        >
        </vxe-table-column>
        <vxe-table-column
          title="组织id"
          field="organizationId"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="组织名称"
          field="assessName"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="月度时间"
          field="periodNum"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="季度时间"
          field="quarterNum"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            {{
              scope.row.quarterNum
                ? String(scope.row.quarterNum).substring(0, 4)
                : ""
            }}
            {{
              scope.row.quarterNum
                ? String(scope.row.quarterNum).slice(-2) === "01"
                  ? "第一季度"
                  : String(scope.row.quarterNum).slice(-2) === "02"
                  ? "第二季度"
                  : String(scope.row.quarterNum).slice(-2) === "03"
                  ? "第三季度"
                  : String(scope.row.quarterNum).slice(-2) === "04"
                  ? "第四季度"
                  : ""
                : ""
            }}
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="分数"
          field="score"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="扣分事项"
          field="assessContent"
          :show-overflow-tooltip="true"
          v-if="false"
        >
        </vxe-table-column>
        <vxe-table-column
          title="备注"
          field="remark"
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
              @click="addOrUpdateHandle(scope.row.assessmentId)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              @click="
                deleteHandle(true, scope.row.assessmentId, scope.row.assessName)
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
import addOrUpdate from "../components/AddAssessment.vue";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";

import * as XLSX from "xlsx";
import { toNumber } from "xe-utils";

export default {
  name: "Assessment",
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
        remark: "", //搜索框搜索条件
        assessName: "", //组织类型
        periodNum: "", //月度时间
        quarterNum: "", //季度时间
      },

      zzmc: "1", //组织名称
      zzsj: "1", //季度或月度
      jdnf: "", //季度年份
      jdsj: "", //季度时间
      ydsj: "", //月度时间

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
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].assessmentId);
        this.dataListSelectionsName.push(val.records[i].assessName);
      }
    },
    //刷新
    refresh() {
      this.formInline.remark = "";
      this.formInline.assessName = "";
      this.formInline.periodNum = "";
      this.formInline.quarterNum = "";

      this.getDataList();
    },
    getDataList() {
      this.formInline.assessName = "";
      this.formInline.quarterNum = "";
      this.formInline.periodNum = "";
      if (this.zzmc == "1" && this.zzsj == "1") {
        this.formInline.assessName = "PARTY";
        this.formInline.quarterNum = this.jdnf + this.jdsj;
      } else if (this.zzmc == "1" && this.zzsj == "2") {
        this.formInline.assessName = "PARTY";
        if (this.ydsj) {
          this.formInline.periodNum = this.ydsj.replace(/-/g, "");
        }
      } else if (this.zzmc == "2") {
        this.formInline.assessName = "LABORUNION";
        this.formInline.quarterNum = this.jdnf + this.jdsj;
      } else if (this.zzmc == "3") {
        this.formInline.assessName = "COMMUNIST";
        this.formInline.quarterNum = this.jdnf + this.jdsj;
      }
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Assessment"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          searchModel: json,
        }),
      }).then(({ data }) => {
        console.log("考核情况：", data);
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
            url: this.appHttp.adornAppUrl("/Assessment"),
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

    //校验上传时间是否选择
    updis() {
      //校验上传时间是否选择
      var jtsj1 = "",
        jtsj2 = "";
      if (this.jdnf && this.jdsj) {
        jtsj1 = this.jdnf + this.jdsj;
      }
      if (this.ydsj) {
        jtsj2 = this.ydsj.replace(/-/g, "");
      }
      if (jtsj1.length < 6 && jtsj2.length < 6) {
        // this.messageBox && this.messageBox.close();
        // this.messageBox = this.$message.error("请先选择好上传时间")
        return false;
      } else {
        return true;
      }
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
              params[0].dataList[0].assessName == undefined ||
              params[0].dataList[0].assessName == undefined
            ) {
              var n = "", //组织名称
                jtsj1 = "", //季度时间
                jtsj2 = "", //月度时间
                category = ""; //组织类别

              if (this.zzmc == "1" && this.zzsj == "1") {
                category = "PARTY";
                n = "基层党组织";
                jtsj1 = this.jdnf + this.jdsj;
                jtsj2 = this.ydsj.replace(/-/g, "");
              } else if (this.zzmc == "1" && this.zzsj == "2") {
                category = "PARTY";
                n = "基层党组织";
                jtsj1 = this.jdnf + this.jdsj;
                jtsj2 = this.ydsj.replace(/-/g, "");
              } else if (this.zzmc == "2") {
                category = "LABORUNION";
                n = "工会";
                jtsj1 = this.jdnf + this.jdsj;
                jtsj2 = null;
              } else if (this.zzmc == "3") {
                category = "COMMUNIST";
                n = "共青团组织";
                jtsj1 = this.jdnf + this.jdsj;
                jtsj2 = null;
              }
              // if(params[0].header[0].includes("基层党组织")){
              //   n = "基层党组织";
              //   jtsj1 = this.jdnf + this.jdsj;
              //   jtsj2 = this.ydsj.replace(/-/g, "");
              // }else if(params[0].header[0].includes("共青团组织")){
              //   n = "共青团组织";
              //   jtsj1 = this.jdnf + this.jdsj;
              //   jtsj2 = null;
              // }else if(params[0].header[0].includes("工会")){
              //   n = "工会";
              //   jtsj1 = this.jdnf + this.jdsj;
              //   jtsj2 = null;
              // }
              // console.log("月度时间",jtsj2);
              // console.log("季度时间",jtsj1);
              for (let i = 0; i < params[0].dataList.length; i++) {
                // this.dataList[i].assessmentId = params[0].dataList[i].序号
                this.dataList[i].assessContent = category;
                this.dataList[i].assessName = params[0].dataList[i][n];
                this.dataList[i].periodNum = jtsj2;
                this.dataList[i].quarterNum = jtsj1;
                this.dataList[i].score = params[0].dataList[i].分数;
                this.dataList[i].remark = params[0].dataList[i].备注;
                this.dataList[i].organizationId = null;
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
        url: this.appHttp.adornAppUrl("/Assessment/Allupdate"),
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
