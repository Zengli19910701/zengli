<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <prodetails ref="prodetails" @refresh="refresh"></prodetails>
    <single-page>
      
      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:tools>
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

        <el-form :inline="true"  style="margin-top:-53px;"  @submit.native.prevent>
             <el-form-item>
               <el-input
                  placeholder="请输入项目编号/工号名称进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="width: 380px;"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>

               <vxe-button
                    icon="el-icon-search"
                    @click="queryData"
                    class="searchicon"
                  ></vxe-button>

                   <el-button-group>
                  <el-tooltip
                  class="refreshicon"
                    content="重置刷新"
                    placement="top-start"
                    effect="light"
                  >
                    <el-button
                      type="media"
                      size="small"
                      icon="el-icon-refresh"
                      @click="refresh()"
                    >
                    </el-button>
                  </el-tooltip>
                </el-button-group>
        </el-form>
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
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
        @cell-dblclick="dbhandle"
      >
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="项目状态"
          field="projectState"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
          <template slot-scope="scope">
            <p v-if="scope.row.projectState === '0'">准备</p>
            <p v-if="scope.row.projectState === '1'">执行</p>
            <p v-if="scope.row.projectState === '2'">关闭</p>
            <p v-if="scope.row.projectState === '3'">暂停</p>
            <p v-if="scope.row.projectState === '4'">取消</p>
            <p v-if="scope.row.projectState === '5'">入库</p>
            <p v-if="scope.row.projectState === '6'">发货</p>
            <p v-if="scope.row.projectState === '7'">交付</p>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="项目编码"
          field="projectNo"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="projectName"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
         <vxe-table-column
          title="工期"
          field="timeLimit"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计划数量"
          field="jhsl"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计量单位"
          field="jldw"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
       
        <vxe-table-column
          title="计划开工时间"
          field="jhkgsj"
          :show-overflow-tooltip="true"
          min-width="7%"
          :formatter="FormData"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计划完工时间"
          field="jhwgsj"
          :show-overflow-tooltip="true"
          min-width="7%"
          :formatter="FormData"
        >
        </vxe-table-column>
        <vxe-table-column
          title="交货日期"
          field="htjhq"
          :show-overflow-tooltip="true"
          min-width="7%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="交付产品名称"
          field="productName"
          :show-overflow-tooltip="true"
          min-width="7%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="船号"
          field="shipNo"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="船东"
          field="shipOwner"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="订货客户"
          field="dhkh"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="主承制部门"
          field="mainDept"
          :show-overflow-tooltip="true"
          min-width="7%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="创建人"
          field="createUserName"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="创建时间"
          field="createTime"
          :show-overflow-tooltip="true"
          min-width="7%"
          :formatter="FormData"
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否MES上线"
          field="isOnMes"
          :show-overflow-tooltip="true"
          min-width="7%"
        >
          <template slot-scope="scope">
            <p v-if="scope.row.isOnMes === '1'" style="color: #119ee7">
              ● 手工创建
            </p>
            <p v-if="scope.row.isOnMes === '0'" style="color: #2d6be9">● ERP</p>
            <p v-if="scope.row.isOnMes == 'true'" style="color: #05be50">
              ● 是
            </p>
            <p v-if="scope.row.isOnMes === 'false'" style="color: #red">● 否</p>
          </template>
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="150"
          title="操 作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="修改"
              icon="el-icon-edit"
              :disabled="scope.row.isOnMes != '1'"
              @click="addOrUpdateHandle(scope.row.id)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              icon="el-icon-delete"
              :disabled="scope.row.isOnMes != '1'"
              @click="deleteHandle(true, scope.row.id, scope.row.projectName)"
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

<script>
import addOrUpdate from "../components/Addproject";
import prodetails from "../components/Prodetails";

export default {
  name: "Project",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 15,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  components: {
    addOrUpdate,
    prodetails,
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
      this.current = 1;
      this.search = "";
      this.getDataList();
    },

    // 双击查看
    dbhandle({ row }) {
      this.openInfo(row);
    },

    openInfo(row) {
      //console.log("row:" + JSON.stringify(row));
      this.$nextTick(() => {
        this.$refs.prodetails.init(row);
      });
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].projectName);
      }
    },

    //table显示时，格式化时间类型
    FormData({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var dt = new Date(cellValue);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d;
      }
    },
    //查询
    queryData() {
      console.log(111);
      this.current = 1;
      this.getDataList();
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basProject"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: encodeURIComponent(this.search),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            // console.log("data:" + JSON.stringify(data));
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
                        您确定要对工号名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的项目信息进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/basProject"),
            method: "delete",
            data: this.appHttp.adornData(ids),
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
<style>

.refreshicon{
height:34px;
background-color:#F5F7FA
}
</style>
