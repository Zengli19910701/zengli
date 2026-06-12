<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <shiftdetails ref="shiftdetails" @refresh="refresh"></shiftdetails>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                  placeholder="请输入出勤模式编号/出勤模式名称进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="margin-right: 10px; width: 80%"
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
        <!-- <vxe-table-column
          title="出勤模式状态"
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
        </vxe-table-column> -->
        <vxe-table-column
          title="出勤模式编码"
          field="shiftNo"
          :show-overflow-tooltip="true"
          min-width="10%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="出勤模式名称"
          field="shiftName"
          :show-overflow-tooltip="true"
          min-width="10%"
        >
        </vxe-table-column>
        <!-- <vxe-table-column title="出勤模式类型" field="protype" :show-overflow-tooltip="true" min-width="7%">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.protype === '0'" color="#2d6be9" effect="dark">军品</el-tag>
            <el-tag v-if="scope.row.protype === '1'" color="#119ee7" effect="dark">民品</el-tag>
          </template>
        </vxe-table-column>    -->
        <vxe-table-column
          title="出勤模式区间"
          field="shiftBlock"
          :show-overflow-tooltip="true"
          min-width="20%"
        >
        </vxe-table-column>
        <!-- <vxe-table-column
          title="出勤模式开始时间"
          field="shiftBegin"
          :show-overflow-tooltip="true"
          min-width="10%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="出勤模式结束时间"
          field="shiftEnd"
          :show-overflow-tooltip="true"
          min-width="10%"
        >
        </vxe-table-column> -->
        <vxe-table-column
          title="时长(h)"
          field="during"
          :show-overflow-tooltip="true"
          min-width="10%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="创建人"
          field="createUserName"
          :show-overflow-tooltip="true"
          min-width="10%"
        ></vxe-table-column>
        <vxe-table-column
          title="创建时间"
          field="createTime"
          :show-overflow-tooltip="true"
          min-width="10%"
        ></vxe-table-column>
        <vxe-table-column
          title="备注"
          field="remark"
          :show-overflow-tooltip="true"
          min-width="10%"
        ></vxe-table-column>
        <vxe-table-column title="数据状态" field="datastatus" :show-overflow-tooltip="true" min-width="7%">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.datastatus === 0" color="#7fff00" effect="dark">禁用</el-tag>
            <el-tag v-if="scope.row.datastatus === 1" color="#ff6347" effect="dark">使用</el-tag>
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
              @click="addOrUpdateHandle(scope.row.id)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              icon="el-icon-delete"
              @click="deleteHandle(true, scope.row.id, scope.row.shiftName)"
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
import addOrUpdate from "../components/Addshift";
import shiftdetails from "../components/Shiftdetails";

export default {
  name: "Project",
  data() {
    return {
      userInfo: '',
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
    shiftdetails,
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

    // 双击查看
    dbhandle({ row }) {
      this.openInfo(row);
    },

    openInfo(row) {
      //console.log("row:" + JSON.stringify(row));
      this.$nextTick(() => {
        this.$refs.shiftdetails.init(row);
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

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/apsBasShift"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: encodeURIComponent(this.search),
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
                        您确定要对出勤模式名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的出勤模式信息进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/apsBasShift"),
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
<style scoped>
</style>