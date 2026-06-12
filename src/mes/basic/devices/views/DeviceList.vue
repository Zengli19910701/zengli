<template>
  <article>
    <!-- 弹窗-->
    <devInfo ref="devInfo" @refresh="refresh"></devInfo>
    <!-- <devUsers ref="devUsers"></devUsers> -->
    <select-user
      ref="selectUser"
      @submit="userSaveHandle(arguments)"
    ></select-user>
    <single-page>
      <div slot="header" style="padding-top: 16px">

        <vxe-toolbar custom print export :refresh="{ query: this.refresh }">
            </vxe-toolbar>
         
                <el-form :inline="true"  style="margin-top:-53px;"  @submit.native.prevent>
                  <el-form-item>
                <el-input
                  placeholder="输入设备编号/名称/别名/人员编号/名称搜索"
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
      <div slot="body">
        <vxe-table
          align="center"
          size="small"
          show-overflow
          :print-config="{}"
          :export-config="{}"
          highlight-current-row
          highlight-current-column
          :height="upTableHeight"
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
          @cell-click="getChildList"
          @cell-dblclick="dbhandle"
        >
          <vxe-table-column
            title="设备状态"
            field="status"
            align="center"
            min-width="4%"
            v-if="false"
          >
            <template slot-scope="scope">
              <el-tag
                v-if="scope.row.status === '01'"
                type="danger"
                effect="dark"
                >已派工</el-tag
              >
              <el-tag v-if="scope.row.status === '05'" effect="dark"
                >未派工</el-tag
              >
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="设备编号"
            field="deviceid"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="设备名称"
            field="fname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="设备别名"
            field="fdeviceanothername"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="固定资产编号"
            field="assetid"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="所属部门"
            field="deptname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="6%"
          />
          <vxe-table-column
            title="设备型号"
            field="fdevicemodel"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="设备规格"
            field="fdevicespecification"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="设备类型"
            field="isgzdev"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
            ><template slot-scope="scope">
              <el-tag v-if="scope.row.isgzdev === '3'">重点</el-tag>
              <el-tag v-if="scope.row.isgzdev === '2'">关键</el-tag
              ><el-tag v-if="scope.row.isgzdev === '1'">普通</el-tag
              ><el-tag v-if="scope.row.isgzdev === '0'">未定</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="关重机台"
            field="fisprinciple"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
            ><template slot-scope="scope">
              <el-tag v-if="scope.row.fisprinciple === '1'">是</el-tag
              ><el-tag v-if="scope.row.fisprinciple === '0'">否</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="转固日期"
            field="facceptancedate"
            align="center"
            :show-overflow-tooltip="true"
            min-width="3%"
          /><vxe-table-column
            title="在用"
            field="isused"
            align="center"
            :show-overflow-tooltip="true"
            min-width="3%"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.isused === '1'">是</el-tag
              ><el-tag v-if="scope.row.isused === '0'" type="danger">否</el-tag>
            </template>
          </vxe-table-column>
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="180"
            title="操  作"
          >
            <template slot-scope="scope">
              <!-- <el-button
                size="mini"
                type="text"
                title="人员"
                icon="el-icon-user"
                @click="handlePeople(scope.row.deviceid)"
                >人员
              </el-button> -->
              <el-button
                size="mini"
                type="text"
                icon="el-icon-view"
                label="查 看"
                @click="handleTableRow(scope.row)"
                >查看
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
        ></vxe-pager>

        <div v-if="isadd">
          <vxe-button @click="addStaffHandle" size="mini" plain
            >新增</vxe-button
          >
          <vxe-button
            @click="deleteHandle"
            :disabled="!dataListSelectionsId.length > 0"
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
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
        >
          <vxe-table-column
            v-if="isadd"
            type="checkbox"
            width="60"
            align="center"
          ></vxe-table-column>
          <vxe-table-column
            type="seq"
            title="序号"
            width="60"
          ></vxe-table-column>
          <vxe-table-column
            field="personid"
            title="工号"
            align="center"
          ></vxe-table-column>
          <vxe-table-column
            field="cardid"
            title="卡号"
            align="center"
          ></vxe-table-column>
          <vxe-table-column
            field="personname"
            title="姓名"
            align="center"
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
      </div>
      <div slot="footer">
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

<script>
import devInfo from "../components/DeviceInfo";
// import devUsers from "../components/DeviceUsers";
import selectUser from "@/platform/common/components/select/SelectUserForGroup.vue";

export default {
  name: "DevicesList",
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
      size1: 7,
      total1: 0,
      basDevId: "",
      isadd: false,
    };
  },
  components: {
    devInfo,
    // devUsers,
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

    //按钮查看
    handleTableRow(row) {
      this.openInfo(row);
    },
    // 双击查看
    dbhandle({ row }) {
      this.openInfo(row);
    },
    openInfo(row) {
      //console.log("row:" + JSON.stringify(row));
      this.$nextTick(() => {
        this.$refs.devInfo.init(row);
      });
    },
    // handlePeople(id) {
    //   this.$refs.devUsers.init(id);
    // },
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basDevice"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          // console.log("获取设备信息",data);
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
    //根据设备ID获取人员信息
    getChildList({ row }) {
      this.isadd = true;
      this.basDevId = row.deviceid;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basDevice/people"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          basDevId: this.basDevId,
        }),
      }).then(({ data }) => {
        // console.log("获取人员信息",data);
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

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].personname);
      }
    },

    addStaffHandle() {
      this.$refs.selectUser.init();
    },

    userSaveHandle(arg) {
      // console.log("userList:" + JSON.stringify(arg));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basDevice/addPeople"),
        method: "post",
        data: this.appHttp.adornData({
          userList: arg,
          basDevId: this.basDevId,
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

    deleteHandle() {
      let ids = this.dataListSelectionsId;
      let names = this.dataListSelectionsName;
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对员工名称为&nbsp ${names.join(
                          ","
                        )} &nbsp的员工进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/basDevice/deletePeople"),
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
              this.dataListSelectionsId = [];
              this.dataListSelectionsName = [];
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
    },

    //根据设备 ID获取人员信息
    getChildList1() {
      this.isadd = true;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basDevice/people"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          basDevId: this.basDevId,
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
