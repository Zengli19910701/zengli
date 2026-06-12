
<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <!-- <check-device ref="checkDevice"></check-device> -->
    <select-device
      ref="SelectDevice"
      @refreshDataList="this.getChildList1"
    ></select-device>
    <single-page>

      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.refresh }">
         </vxe-toolbar>

         <el-form :inline="true"  style="margin-top:-53px;"  @submit.native.prevent>
             <el-form-item>
                <el-input
                  placeholder="输入工作中心编号/工作中心名称进行搜索"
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
             
          <template v-slot:tools>
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrUpdateHandle()"
              icon="vxe-icon--plus"
              v-if="false"
            ></vxe-button>
            <vxe-button
              title="批量删除"
              type="submit"
              :circle="true"
              icon="el-icon-delete"
              @click="deleteHandle(false, '', '')"
              :disabled="dataListSelectionsId.length <= 0"
              style="margin-right: 12px"
              v-if="false"
            ></vxe-button>
          </template>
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
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          @cell-click="getChildList"
          @cell-dblclick="dbhandle"
        >
          <!-- <vxe-table-column
            type="checkbox"
            field="checkbox"
            width="50"
            fixed="left"
          ></vxe-table-column> -->
          <vxe-table-column
            title="工作中心编号"
            field="wcno"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="工作中心名称"
            field="wcname"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="部门编号"
            field="deptno"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="部门名称"
            field="deptname"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>
          <vxe-table-column
            title="是否为关键中心"
            field="fiskeyworkcenter"
            :show-overflow-tooltip="true"
          >
            <template slot-scope="scope">
              <p
                v-if="scope.row.fiskeyworkcenter === '1'"
                style="color: #3a74ea"
              >
                ● 是
              </p>
              <p v-if="scope.row.fiskeyworkcenter === '0'">● 否</p>
            </template>
          </vxe-table-column>
          <vxe-table-column
            title="备注"
            field="remark"
            :show-overflow-tooltip="true"
          >
          </vxe-table-column>

          <!-- <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="80"
            title="操 作"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                title="设备"
                icon="el-icon-connection"
                @click="checkDeviceHandle(scope.row.wcno, scope.row.wcname)"
                >设备
              </el-button>
              <el-button
                size="mini"
                type="text"
                title="修改"
                icon="el-icon-edit"
                @click="addOrUpdateHandle(scope.row)"
                v-if="false"
                >修改
              </el-button>

              <el-button
                size="mini"
                type="text"
                title="删除"
                icon="el-icon-delete"
                @click="deleteHandle(true, scope.row.id, scope.row.wcname)"
                v-if="false"
                >删除
              </el-button>
            </template>
          </vxe-table-column> -->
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

        <!-- <div v-if="isadd">
          <vxe-button @click="addSelectDevice" size="mini" plain
            >新增</vxe-button
          >
          <vxe-button
            @click="deleteHandle1"
            :disabled="!dataListSelectionsId1.length > 0"
            size="mini"
            >删除</vxe-button
          >
        </div> -->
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
          <!-- <vxe-table-column type="checkbox" width="60"></vxe-table-column> -->
          <vxe-table-column
            type="seq"
            title="序号"
            width="60"
          ></vxe-table-column>
          <vxe-table-column
            field="devnum"
            title="设备编号"
            class="vxe-select--panel"
          ></vxe-table-column>
          <vxe-table-column
            field="devname"
            title="设备名称"
            class="vxe-select--panel"
          ></vxe-table-column>
          <vxe-table-column
            field="devbm"
            title="设备别名"
            class="vxe-select--panel"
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
import addOrUpdate from "../components/Addworkcenter";
// import checkDevice from "../components/Checkdevice";
import SelectDevice from "../components/SelectDevice";

export default {
  name: "Workcenter",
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
      size: 15,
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
      dataListSelectionsId1: "",
      dataListSelectionsName1: "",
      isadd: false,

      id: "",
      wcno: "",
      wcname: "",
      deptno: "",
      deptname: "",
    };
  },
  components: {
    addOrUpdate,
    // checkDevice,
    SelectDevice,
  },
  created() {
    this.getDataList();
  },
  methods: {
    refresh() {
      this.current = 1;
      this.search = "";
      this.getDataList();
      this.isadd = false;
      this.childData = [];
    },
    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },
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
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].wcname);
      }
    },
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basWorkcenter"),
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
    addOrUpdateHandle(row) {
      // console.log(row);
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(row);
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
                        您确定要对名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的工作中心信息进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/basWorkcenter"),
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

    dbhandle({ row }) {
      var wcno = row.wcno;
      var wcname = row.wcname;
      // this.checkDeviceHandle(wcno, wcname);
    },

    // checkDeviceHandle(wcno, id) {
    //   this.$refs.checkDevice.init(wcno, id);
    // },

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
        this.dataListSelectionsName1.push(val.records[i].devname);
      }
    },
    //根据工作中心获取设备信息
    getChildList({ row }) {
      // console.log(1, row);
      this.isadd = true;
      this.wcno = row.wcno;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/WcDevice/getDEV"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          wcno: this.wcno,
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

    addSelectDevice() {
      this.$nextTick(() => {
        this.$refs.SelectDevice.open(this.wcno);
      });
    },

    deleteHandle1() {
      let ids = this.dataListSelectionsId1;
      let names = this.dataListSelectionsName1;
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对设备名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的设备进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/basWorkcenter/deleteDev"),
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

    //根据工作中心获取设备信息
    getChildList1() {
      this.isadd = true;
      this.dataListLoading1 = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/WcDevice/getDEV"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          wcno: this.wcno,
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



 