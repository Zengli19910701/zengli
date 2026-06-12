<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                  placeholder="请输入报警信息进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="margin-right: 10px;width: 80%;"
                >
                  <el-button
                    slot="append"
                    icon="el-icon-search"
                    @click="getDataList"
                  ></el-button>
                </el-input>
                <el-button-group>
                  <el-tooltip
                    class="item"
                    content="重置刷新"
                    placement="top-start"
                    effect="light"
                  >
                    <el-button
                      class="reset-btn"
                      type="media"
                      size="small"
                      icon="el-icon-refresh"
                      @click="refresh()"
                    >
                    </el-button>
                  </el-tooltip>
                </el-button-group>
              </el-col>
            </el-row>
          </template>
          <template v-slot:tools>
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
      >
        <!-- 新增了排序功能 添加了:default-sort = "{prop: 'date', order: 'descending'}" -->
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
          :default-sort="{ prop: 'date', order: 'descending' }"
        ></vxe-table-column>
        <vxe-table-column
          title="船舶名称"
          field="projectNo"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="舱室名称"
          field="productTypeNo"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报警名称"
          field="projectName"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <!-- 新增了排序功能 添加了sortable-->
        <vxe-table-column
          title="报警时间"
          field="projectState"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <!-- <vxe-table-column title="报警时间" field="productTypeName" :show-overflow-tooltip="true">
        </vxe-table-column> -->
        <!-- <vxe-table-column title="产品类别编码" field="productTypeNo" :show-overflow-tooltip="true">
        </vxe-table-column>   
        <vxe-table-column title="产品编码" field="productNo" :show-overflow-tooltip="true">
        </vxe-table-column>    -->
        <!-- <vxe-table-column title="产品类别编码" field="productTypeNo" :show-overflow-tooltip="true">
        </vxe-table-column>        
        <vxe-table-column title="产品类别名称" field="productTypeName" :show-overflow-tooltip="true" >
        </vxe-table-column>
        <vxe-table-column title="产品编码" field="productNo" :show-overflow-tooltip="true">
        </vxe-table-column>        
        <vxe-table-column title="产品名称" field="productName" :show-overflow-tooltip="true" >
        </vxe-table-colummyChartYXSJ1n>
        <vxe-table-column title="船号" field="shipNo" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="船东" field="shipOwner" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="工期" field="timeLimit" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="主承制部门" field="mainDept" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="是否MES上线" field="isOnMes" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.isOnMes === '1'" type="primary" effect="dark">是</el-tag>
            <el-tag v-if="scope.row.isOnMes === '0'" type="danger" effect="dark">否</el-tag>
          </template>
        </vxe-table-column> -->
        <vxe-table-column
          title="备注"
          field="remark"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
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
              @click="addOrUpdateHandle(scope.row.id)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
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
​
<script>
import addOrUpdate from "@/mes/basic/projectInfo/components/Addproject";
export default {
  name: "Project",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 18,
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
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].projectName);
      }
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
          search: this.search,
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
