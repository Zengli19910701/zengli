<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <el-form
              :inline="true"
              :model="formInline"
              style="margin-left: 10px;"
            >
              <el-form-item label="检验记录表名称：">
                <el-input
                  placeholder="请输入记录表名称搜索"
                  size="small"
                  v-model="formInline.jlbmc"
                  clearable
                  style="width: 200px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="单据编号：">
                <el-input
                  placeholder="请输入单据编号搜索"
                  size="small"
                  v-model="formInline.billnum"
                  clearable
                  style="width: 200px;"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="创建时间：">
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
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrUpdateHandle()"
              style="margin-right: 12px"
              icon="vxe-icon--plus"
            ></vxe-button>
            <!-- @click="addOrUpdateHandle()" -->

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
        :data="dataList"
        @cell-dblclick="dbhandle"
      >
        <vxe-table-column
          title="ID"
          field="id"
          :show-overflow-tooltip="true"
          v-if="false"
        >
        </vxe-table-column>
        <vxe-column type="seq" title="序号" width="50"></vxe-column>
        <vxe-table-column
          title="单据编号"
          field="billnum"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="检验记录表名称"
          field="jlbmc"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="创建人工号"
          field="createid"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="创建人名称"
          field="createor"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="创建时间"
          field="createtime"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>

        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="240"
          title="操 作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="修改"
              icon="el-icon-edit"
              @click="addOrUpdateHandle(scope.row.id)"
              >修改
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.id,scope.row.jlbmc)">删除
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
import addOrUpdate from "../components/Addrecord.vue";

export default {
  name: "recordManage",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      current: 1,
      size: 17,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      
      //查询条件
      formInline: {
        jlbmc: "",
        billnum: "",
        datelist: "",
        ismodel: "",
      },

      //勾选传到后台的数据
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
      this.formInline.jlbmc = "";
      this.formInline.billnum = "";
      this.formInline.datelist = "";
      this.getDataList();
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            console.log("data:" ,data);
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
      // this.$nextTick(() => {
      //   this.$refs.addOrUpdate.init(id);
      // });
      console.log("id:" + id);
      if(typeof id == "undefined" || id == "") {
        this.data.title = "检验记录表新增";
      }else{
        this.data.title = "检验记录表修改";
      }
      this.data.path = "InspectionRecord" + Math.floor(Math.random() * 100) + 1;
      this.data.name = this.data.path;
      this.data.url = "cjapp/record/recordManage/components/SetRecord";
      this.$router.createDynamicRoute(
        this.data,
        { id: id  },
        true
      );
    },
    // 双击查看
    dbhandle({ row }) {
      // this.$nextTick(() => {
      //   this.$refs.addOrUpdate.init(row.id);
      // });
      console.log("id:" + row.id);
      this.data.title = "检验记录表修改";
      this.data.path = "InspectionRecord" + Math.floor(Math.random() * 100) + 1;
      this.data.name = this.data.path;
      this.data.url = "cjapp/record/recordManage/components/SetRecord";
      this.$router.createDynamicRoute(
        this.data,
        { id: row.id  },
        true
      );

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
                        您确定要对记录表名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的记录表进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/RecordMain"),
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
<style scoped>
.el-input--suffix .el-input__inner {
  width: 100% !important;
}
</style>
