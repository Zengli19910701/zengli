<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header" style="height: 100px;">
        <!-- <vxe-toolbar custom print :refresh="{query:this.refresh}"> -->
        <vxe-toolbar custom>
          <template v-slot:buttons>
            <el-form
              :inline="true"
              :model="formInline"
              style="margin-left: 10px;margin-top: 55px;"
            >
              <!-- <el-form-item label="搜索条件：">
                <el-input
                    placeholder="请输入隐患点类型/整改责任部门/整改责任人进行搜索"
                    size="small"
                    v-model="formInline.yhdlx"
                    clearable
                    style="width: 360px;">
                </el-input>
              </el-form-item> -->
              <el-form-item label="隐患类型：">
                <el-input
                  placeholder="请输入隐患类型进行搜索"
                  size="small"
                  v-model="formInline.yhdlx"
                  clearable
                  style="width: 200px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="责任部门：">
                <el-input
                  placeholder="请输入责任部门进行搜索"
                  size="small"
                  v-model="formInline.zrbm"
                  clearable
                  style="width: 200px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="整改责任人：">
                <el-input
                  placeholder="请输入整改责任人进行搜索"
                  size="small"
                  v-model="formInline.zrr"
                  clearable
                  style="width: 210px;"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="发生时间：">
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
              <el-button round type="primary" @click="exportAll()"
                >导出所有数据</el-button
              >
              <el-button round type="primary" @click="exportWZP()"
                >导出去除照片数据</el-button
              >
            </el-form>

            <!-- <el-row style="width: 500px;">
              <el-col>
                <el-input
                    placeholder="请输入隐患点类型/整改责任部门/整改责任人进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="margin-right: 10px;width: 80%;">
                  <el-button slot="append"
                             icon="el-icon-search" @click="getDataList"></el-button>
                </el-input>
                <el-button-group>
                  <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                    <el-button class="reset-btn"
                               type="media"
                               size="small"
                               icon="el-icon-refresh"
                               @click="refresh()">
                    </el-button>
                  </el-tooltip>
                </el-button-group>

              </el-col>
            </el-row> -->
          </template>
          <!-- <template v-slot:tools>
            <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                        icon="vxe-icon--plus"></vxe-button>
            <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"
                        :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
          </template> -->
        </vxe-toolbar>
      </div>

      <vxe-table
        ref="dataTable"
        slot="body"
        :max-height="dataHight"
        align="center"
        size="small"
        show-overflow
        :print-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
        :data="dataList"
      >
        <!-- <vxe-table-column
            type="checkbox"
            field="checkbox"
            width="50"
            fixed="left"
        ></vxe-table-column> -->
        <!-- <vxe-table-column
            type="seq"
            width="50"
            fixed="left"
        ></vxe-table-column> -->
        <vxe-table-column
          title="隐患ID"
          field="yhId"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="隐患描述"
          field="yhdms"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="隐患类型"
          field="yhdlx"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发生部位"
          field="fsbw"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="隐患点照片1"
          field="URLyhzp1"
          :show-overflow-tooltip="true"
          min-width="150"
        >
          <template slot-scope="scope">
            <a :href="getURL(scope.row.yhId, '_yhzp1')" target="_blank">
              <img
                :src="thumbnailUrl(getURL(scope.row.yhId, '_yhzp1'))"
                alt="暂无照片"
                width="100%"
                height="40"
              />
            </a>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="隐患点照片2"
          field="URLyhzp2"
          :show-overflow-tooltip="true"
          min-width="150"
        >
          <template slot-scope="scope">
            <a :href="getURL(scope.row.yhId, '_yhzp2')" target="_blank">
              <img
                :src="thumbnailUrl(getURL(scope.row.yhId, '_yhzp2'))"
                alt="暂无照片"
                width="100%"
                height="40"
              />
            </a>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="隐患点照片3"
          field="URLyhzp3"
          :show-overflow-tooltip="true"
          min-width="150"
        >
          <template slot-scope="scope">
            <a :href="getURL(scope.row.yhId, '_yhzp3')" target="_blank">
              <img
                :src="thumbnailUrl(getURL(scope.row.yhId, '_yhzp3'))"
                alt="暂无照片"
                width="100%"
                height="40"
              />
            </a>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="责任部门"
          field="zrbm"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发生时间"
          field="fssj"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="整改措施"
          field="zgcs"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="整改照片1"
          field="URLzgzp1"
          :show-overflow-tooltip="true"
          min-width="150"
        >
          <template slot-scope="scope">
            <a :href="getURL(scope.row.yhId, '_zgzp1')" target="_blank">
              <img
                :src="thumbnailUrl(getURL(scope.row.yhId, '_zgzp1'))"
                alt="暂无照片"
                width="100%"
                height="40"
              />
            </a>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="整改照片2"
          field="URLzgzp2"
          :show-overflow-tooltip="true"
          min-width="150"
        >
          <template slot-scope="scope">
            <a :href="getURL(scope.row.yhId, '_zgzp2')" target="_blank">
              <img
                :src="thumbnailUrl(getURL(scope.row.yhId, '_zgzp2'))"
                alt="暂无照片"
                width="100%"
                height="40"
              />
            </a>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="整改照片3"
          field="URLzgzp3"
          :show-overflow-tooltip="true"
          min-width="150"
        >
          <template slot-scope="scope">
            <a :href="getURL(scope.row.yhId, '_zgzp3')" target="_blank">
              <img
                :src="thumbnailUrl(getURL(scope.row.yhId, '_zgzp3'))"
                alt="暂无照片"
                width="100%"
                height="40"
              />
            </a>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="要求整改完成时间"
          field="zgwcsj"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="整改状态"
          field="status"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="确认整改完成时间"
          field="qrsj"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="实际整改完成时间"
          field="sjwcsj"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="整改结果"
          field="zgjg"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="责任部门领导"
          field="zrld"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="整改责任人"
          field="zrr"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起人"
          field="fqr"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="隐患类型"
          field="yhfl"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="不符合项"
          field="bfhx"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <!-- <vxe-table-column title="隐患点照片1" field="yhzp1" :show-overflow-tooltip="true" min-width="150">
          <template slot-scope="scope">
            <a :href="getURL(scope.row.yhId,'_yhzp1')" target="_blank">
              <img :src="getImg(scope.row.yhzp1)" alt="暂无照片" width="100%" height="40">
            </a>
          </template>
        </vxe-table-column> -->

        <!-- <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="150"
            title="操作">
          <template slot-scope="scope">
            <el-button
                size="mini"
                type="text"
                title="修改"
                @click="addOrUpdateHandle(scope.row.taskId)">修改
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.taskId,scope.row.taskNumber)">删除
            </el-button>
          </template>
        </vxe-table-column> -->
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
import addOrUpdate from "../components/AddTask.vue";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";

export default {
  name: "yhd",
  data() {
    return {
      // 表格最大高度
      dataHight: document.documentElement.clientHeight - 240,

      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,

      search: "",
      formInline: {
        yhdlx: "",
        datelist: "",
      },

      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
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
      this.formInline.yhdlx = "";
      this.formInline.datelist = "";

      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].taskId);
        this.dataListSelectionsName.push(val.records[i].taskNumber);
      }
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/safeproduction/yhd"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          // 'search': this.search
          search: json,
        }),
      }).then(({ data }) => {
        console.log("隐患点：", data);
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
      this.dataListLoading = true;
      //查询条件
      var json = JSON.stringify(this.formInline);
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/safeproduction/yhd/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          search: json,
        }),
      }).then(({ data }) => {
        console.log("全部导出：", data);
        if (data && data.code === 40000) {
          window.open(data.page, "_blank");
          this.getDataList();
          // if (data.page !== undefined && data.page.length > 0) {
          //   const list = data.page;
          //   list.forEach(item => {
          //     item.yhzp1 = this.getURL(item.yhId,'_yhzp1');
          //     item.yhzp2 = this.getURL(item.yhId,'_yhzp2');
          //     item.yhzp3 = this.getURL(item.yhId,'_yhzp3');

          //     item.zgzp1 = this.getURL(item.yhId,'_zgzp1');
          //     item.zgzp2 = this.getURL(item.yhId,'_zgzp2');
          //     item.zgzp3 = this.getURL(item.yhId,'_zgzp3');
          //   });
          //   console.log(list);
          //   //导出到excel
          //   this.$refs.dataTable.exportData({
          //     //默认勾选源
          //     filename:this.filename,
          //     //是否显示头部
          //     isHeader:true,
          //     //是否显示尾部
          //     isFooter:true,
          //     //原数据是否显示，有则不渲染表格，无则渲染表格
          //     original:false,
          //     type:"xml",
          //     data:list,
          //     isMerge:true,
          //     message:true,
          //   });
          //   this.getDataList()
          // } else {
          //   this.dataList = []
          //   this.total = 0
          // }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },
    //导出所有数据
    exportWZP() {
      // if(this.total > 8000){
      //   var msg = "导出数据量超过8000,请联系管理员处理!";
      //   this.$message.warning(msg);
      //   return;
      // }

      this.getFilename();
      this.dataListLoading = true;
      //查询条件
      var json = JSON.stringify(this.formInline);
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/safeproduction/yhd/getWZPtoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          search: json,
        }),
      }).then(({ data }) => {
        console.log("全部导出：", data);
        if (data && data.code === 40000) {
          window.open(data.page, "_blank");
          this.getDataList();
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },
    //获取照片源地址
    getURL(id, name) {
      const basePath = "http://47.114.96.228:8105/uploadFiles/yhzp/";
      const fileName = ".png";
      const imageFile = basePath + id + name + fileName;
      return imageFile;
    },
    //获取照片源地址
    getImg(id) {
      const basePath = "data:image/jpeg;base64,";
      const imageFile = basePath + id;
      return imageFile;
    },
    //显示缩略图
    thumbnailUrl(imageUrl) {
      // console.log(imageUrl);
      // 在这里计算并返回缩略图的URL，可以通过后端接口获取缩略图URL或者自行处理原始URL
      // 例如，如果您的后端提供了缩略图接口，您可以根据原始URL构建缩略图URL
      return imageUrl + "?thumbnail=true";
    },
  },
};
</script>
