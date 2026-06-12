<template>
  <article>
    <!-- 弹窗-->
    <devInfo ref="devInfo" @refresh="refresh"></devInfo>
    <devUsers ref="devUsers"></devUsers>
    <single-page>

      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
         </vxe-toolbar>

          <el-form :inline="true"  style="margin-top:-53px;">
             <el-form-item>
                <el-input
                  placeholder="请输入设备编码/设备名称进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="width: 380px;"
                >
                 </el-input>
              </el-form-item>

                  <vxe-button
                     class="searchicon"
                    icon="el-icon-search"
                    @click="getDataList"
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
        border
        stripe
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
            type="checkbox"
            field="checkbox"
            width="50"
            fixed="left"
            stripe
        ></vxe-table-column>
        <vxe-table-column type='seq' width="50"></vxe-table-column>
        <vxe-table-column
          title="设备状态"
          field="status"
          align="center"
          min-width="4%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status === '01'" type="danger" effect="dark"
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
            <el-button
              size="mini"
              type="text"
              title="人员"
              icon="el-icon-user"
              @click="handlePeople(scope.row.deviceid)"
              >人员
            </el-button>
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
import devInfo from "../components/DeviceInfo";
import devUsers from "../components/DeviceUsers";

export default {
  name: "DevicesList",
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
    devInfo,
    devUsers,
  },

  created() {
    //console.log("created");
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

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/apsBasDevice"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log(JSON.stringify(data.page.records));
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

    handlePeople(id) {
      this.$refs.devUsers.init(id);
    },
  },
};
</script>
