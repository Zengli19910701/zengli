<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <team-staff ref="teamStaff"></team-staff>
    <select-user
      ref="selectUser"
      @submit="userSaveHandle(arguments)"
    ></select-user>

    <single-page :footer="false">
      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.refresh }">
          </vxe-toolbar>

          <el-form :inline="true"  style="margin-top:-53px;"  @submit.native.prevent>
             <el-form-item>
                <el-input
                  placeholder="请输入班组编号/班组名称进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                   style="width: 380px;"
                  @keyup.enter.native="queryData"
                >
                </el-input>
              </el-form-item>


                  <vxe-button
                    class="searchicon"
                    icon="el-icon-search"
                    @click="queryData"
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
             
          <template v-slot:tools>
            <!-- <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              style="margin-right: 12px"
              @click="addOrUpdateHandle()"
              icon="vxe-icon--plus"
            ></vxe-button> -->
            <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"-->
            <!--                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>-->
          </template>
        </el-form>
      </div>

      <div slot="body">
        <vxe-table
          align="center"
          size="small"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          :height="upTableHeight"
          resizable
          row-key
          :span-method="mergeRowMethod"
          :loading="dataListLoading"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          :data="dataList"
          @cell-click="getChildList"
        >
          <!-- @cell-dblclick="dbhandle" -->

          <vxe-table-column field="id" v-if="false"> </vxe-table-column>
          <!-- <vxe-table-column
            type="checkbox"
            header-align="center"
            align="center"
            width="50"
          >
          </vxe-table-column> -->
          <vxe-table-column
            field="teamNo"
            align="center"
            title="班组编码"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column field="teamName" align="center" title="班组名称">
          </vxe-table-column>
          <vxe-table-column
            field="requiredSkill"
            align="center"
            title="需要的技能"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            field="createUserName"
            align="center"
            title="创建人"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            field="createTime"
            align="center"
            title="创建时间"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            field="remark"
            align="center"
            title="备注"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            v-if="false"
            fixed="right"
            header-align="center"
            align="center"
            title="操 作"
          >
            <template slot-scope="scope">
              <!-- <el-button
                size="mini"
                type="text"
                title="人员"
                icon="el-icon-user"
                @click="teamStaffHandle(scope.row.id)"
                >人员
              </el-button> -->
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
                @click="deleteHandle(true, scope.row.id, scope.row.teamName)"
                >删除
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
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
        >
        </vxe-pager>

        <div v-if="isadd">
          <vxe-button @click="addStaffHandle" size="mini" plain
            >新增</vxe-button
          >
          <vxe-button
            @click="deleteHandle1"
            :disabled="!dataListSelectionsId1.length > 0"
            size="mini"
            >删除</vxe-button
          >
        </div>
        <vxe-table
          border
          highlight-current-row
          highlight-current-column
          show-overflow
          size="mini"
          :height="downTableHeight"
          :loading="dataListLoading1"
          :data="childData"
          @checkbox-change="selectionChangeHandle1"
          @checkbox-all="selectionChangeHandle1"
        >
          <vxe-table-column
            v-if="isadd"
            type="checkbox"
            width="60"
          ></vxe-table-column>
          <vxe-table-column
            type="seq"
            title="序号"
            width="60"
          ></vxe-table-column>
          <vxe-table-column
            field="staffNo"
            title="工号"
            class="vxe-select--panel"
          ></vxe-table-column>
          <vxe-table-column
            field="cardid"
            title="卡号"
            class="vxe-select--panel"
          ></vxe-table-column>
          <vxe-table-column
            field="staffName"
            title="姓名"
            align="left"
          ></vxe-table-column>
          <vxe-table-column
            field="roleName"
            title="班组角色"
            align="left"
          ></vxe-table-column>
          <!-- <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            title="操 作"
            min-width="4%">
            <template slot-scope="scope">
              {{scope.row}}
              <vxe-button @click="addStaffHandle" size="mini" plain>新增</vxe-button>
              <vxe-button
                @click="deleteHandle"
                :disabled="!dataListSelectionsId.length > 0"
                size="mini"
                >删除</vxe-button>
            </template>
          </vxe-table-column> -->
        </vxe-table>
        <vxe-pager
          perfect
          size="small"
          :current-page="current1"
          :page-size="size1"
          :total="total1"
          :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total',
          ]"
          @page-change="currentChangeHandle1"
        ></vxe-pager>
      </div>
    </single-page>
  </article>
</template>
​
<script>
import addOrUpdate from "../components/AddTeam";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";
import teamStaff from "../components/TeamStaff";
import selectUser from "@/platform/common/components/select/SelectUserForGroup.vue";

export default {
  name: "Menu",
  data() {
    return {
      upTableHeight: (document.documentElement.clientHeight - 100) / 2,
      downTableHeight:
        document.documentElement.clientHeight -
        (document.documentElement.clientHeight - 100) / 2 -
        228 -
        30,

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

      dataListLoading1: false,
      childData: [],
      current1: 1,
      size1: 6,
      total1: 0,
      dataListSelectionsId1: "",
      dataListSelectionsName1: "",
      isadd: false,
      basTeamId: "",
    };
  },
  components: {
    addOrUpdate,
    teamStaff,
    singleSelectionTree,
    selectUser,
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
      this.current = 1;
      this.getDataList();
      this.isadd = false;
      this.childData = [];
    },
    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
      this.isadd = false;
      this.childData = [];
    },
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].teamName);
      }
    },
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/team"),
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
    //点击 人员
    teamStaffHandle(id) {
      this.$refs.teamStaff.init(id);
    },
    // 新增 / 修改
    addOrUpdateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
    },
    // 双击查看
    dbhandle({ row }) {
      var id = row.id;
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
                        您确定要对班组名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的班组进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/team"),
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
    mergeRowMethod({ row, _rowIndex, column, visibleData }) {
      const fields = ["workshopCombine", "sectionCombine"];
      const cellValue = row[column.property];
      if (cellValue && fields.includes(column.property)) {
        const prevRow = visibleData[_rowIndex - 1];
        let nextRow = visibleData[_rowIndex + 1];
        if (prevRow && prevRow[column.property] === cellValue) {
          return { rowspan: 0, colspan: 0 };
        } else {
          let countRowspan = 1;
          while (nextRow && nextRow[column.property] === cellValue) {
            nextRow = visibleData[++countRowspan + _rowIndex];
          }
          if (countRowspan > 1) {
            return { rowspan: countRowspan, colspan: 1 };
          }
        }
      }
    },

    // 每页数
    sizeChangeHandle1(val) {
      this.size1 = val;
      this.current1 = 1;
      this.getChildList1();
    },

    //分页改变
    currentChangeHandle1({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current1 = currentPage;
        this.getChildList1();
      } else {
        this.sizeChangeHandle1(pageSize);
      }
    },
    // 表格checkBox多选
    selectionChangeHandle1(val) {
      this.dataListSelectionsId1 = [];
      this.dataListSelectionsName1 = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId1.push(val.records[i].id);
        this.dataListSelectionsName1.push(val.records[i].staffName);
      }
    },
    //根据班组ID获取人员设备信息
    getChildList({ row }) {
      // console.log(1, row);
      this.isadd = true;
      this.basTeamId = row.id;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/team/queryTeamStaff"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          search: "",
          basTeamId: this.basTeamId,
        }),
      }).then(({ data }) => {
        // console.log("班组人员信息",data);
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.childData = data.page.records;
            this.total1 = data.page.total;
          } else {
            this.childData = [];
            this.total1 = 0;
          }
        } else {
          this.childData = [];
        }
        this.dataListLoading1 = false;
      });
    },

    addStaffHandle() {
      this.$refs.selectUser.init();
    },
    userSaveHandle(arg) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/team/addTeamStaff"),
        method: "post",
        data: this.appHttp.adornData({
          userList: arg,
          basTeamId: this.basTeamId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
          this.getChildList1();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    deleteHandle1() {
      let ids = this.dataListSelectionsId1;
      let names = this.dataListSelectionsName1;
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对人员名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的人员进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/team/staffDelete"),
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
              this.getChildList1();
              this.dataListSelectionsId1 = [];
              this.dataListSelectionsName1 = [];
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
    },

    //根据班组获取人员信息
    getChildList1() {
      this.isadd = true;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/team/queryTeamStaff"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          search: "",
          basTeamId: this.basTeamId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.childData = data.page.records;
            this.total1 = data.page.total;
          } else {
            this.childData = [];
            this.total1 = 0;
          }
        } else {
          this.childData = [];
        }
        this.dataListLoading1 = false;
      });
    },
  },
};
</script>
