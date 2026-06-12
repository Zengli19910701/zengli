<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update ref="addOrUpdate"  @refreshDataList="getDataList"></add-or-update>
    <!-- 弹窗，用户表-->
    <student ref="student" @refreshDataList="getDataList"></student>

    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.refresh }">
          <template v-slot:buttons>
            <el-form :inline="true" :model="formInline" style="margin-left: 10px;margin-top: 15px;">
              <el-form-item label="搜索条件：">
                <el-input
                  placeholder="请输入角色编号或名称进行搜索"
                  size="small"
                  v-model="formInline.trainRoleName"
                  clearable
                  style="width: 360px"
                >
                </el-input>
              </el-form-item>
              <el-button type="primary" @click="getDataList">查询</el-button>
            </el-form>
          </template>
          <template v-slot:tools>
            <!-- <el-button round type="primary" @click="exportAll()" style="margin-right: 15px;">导出所有数据</el-button> -->
            <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                        icon="vxe-icon--plus"></vxe-button>
            <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"
                        :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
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
        <vxe-table-column type="checkbox" width="60"></vxe-table-column>
        <vxe-table-column
          title="培训角色id"
          field="trainroleId"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="培训角色编号"
          field="trainRoleNum"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="培训角色名"
          field="trainRoleName"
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
              title="修改"
              @click="addOrUpdateHandle(scope.row.trainroleId)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              @click="deleteHandle(true, scope.row.trainroleId, scope.row.trainRoleName)"
              >删除
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="人员范围"
              @click="studentHandle(scope.row.trainroleId)"
              >人员范围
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
import addOrUpdate from "../components/addRole.vue";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";
import student from "../components/student.vue";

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
        trainRoleName: "",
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
    student,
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
      this.formInline.trainRoleName = "";

      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].trainroleId);
        this.dataListSelectionsName.push(val.records[i].trainRoleName);
      }
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/student"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
        }),
      }).then(({ data }) => {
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
    //人员管理
    studentHandle(id) {
      this.$nextTick(() => {
        this.$refs.student.init(id);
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
                          您确定要对培训角色名称为&nbsp ${names.join(
                            ", "
                          )} &nbsp的角色进行删除操作?
                          </p>
                      `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/trainmanage/student"),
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
    getFilename(){
      var dt = new Date();
      var y = dt.getFullYear();
      var m = dt.getMonth() + 1;
      var d = dt.getDate();
      var hh = dt.getHours();
      var mm = dt.getMinutes();
      var ss = dt.getSeconds();
      if (m < 10) { m = "0" + m;}
      if (d < 10) { d = "0" + d;}
      this.filename = "培训角色清单" + y + m + d + hh + mm + ss;
    },
    //导出所有数据
    exportAll(){
      // if(this.total > 8000){
      //   var msg = "导出数据量超过8000,请联系管理员处理!";
      //   this.$message.warning(msg);
      //   return;
      // }

      this.getFilename();
      var json = JSON.stringify(this.formInline);

      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/trainmanage/student/getAlltoExcel'),
        method: 'get',
        params: this.appHttp.adornParams({
          'search': json
        }),
      }).then(({data}) => {
        console.log("项目全部导出：",data);
        if (data && data.code === 40000) {
          if (data.page !== undefined && data.page.length > 0) {
            // this.dataList = data.page.records
            // this.total = data.page.total
            //导出到excel
            const list = data.page;
            this.$refs.dataTable.exportData({
              //默认勾选源
              filename:this.filename,
              //是否显示头部
              isHeader:true,
              //是否显示尾部
              isFooter:true,
              //原数据是否显示，有则不渲染表格，无则渲染表格
              original:false,
              type:"xml",
              data:list,
              isMerge:true,
              message:true,
            });
            this.getDataList()
          } else {
            this.dataList = []
            this.total = 0
          }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })

    },
  },
};
</script>