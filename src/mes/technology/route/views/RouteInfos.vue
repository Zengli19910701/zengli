<template>
  <el-dialog
    :title="'查看详细信息'"
    :visible.sync="visible"
    width="1280px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="150px"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="工号名称">
            <el-tag>{{ dataForm.projectname }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工艺路线编码">
            <el-tag>{{ dataForm.routenum }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工艺路线名称">
            <el-tag>{{ dataForm.routename }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="零件编码">
            <el-tag>{{ dataForm.arudm }}</el-tag>
          </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="零件名称">
            <el-tag>{{ dataForm.ardesart }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="生产订单号">
            <el-tag>{{ dataForm.smno }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="工艺路线分类">
            <el-tag v-if="dataForm.categoryid === '10'">设计</el-tag>
            <el-tag v-if="dataForm.categoryid === '20'">制造</el-tag>
          </el-form-item></el-col
        >
      </el-row>
      <vxe-table
        align="center"
        size="small"
        show-overflow
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        :data="dataForm.dataList"
      >
        <vxe-table-column
          title="工序号"
          field="sequence"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="工序名称"
          field="processname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="工序编码"
          field="processnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="委外类型"
          field="wwlx"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.wwlx === '1'">无</el-tag>
            <el-tag v-if="scope.row.wwlx === '2'">内部协调</el-tag>
            <el-tag v-if="scope.row.wwlx === '2'">工序委外</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="工作中心"
          field="wcnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        />
        <vxe-table-column
          title="主制部门"
          field="deptnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="是否关键工艺"
          field="isgj"
          align="center"
          min-width="6%"
          ><template slot-scope="scope">
            <el-tag v-if="scope.row.isgj === '1'">是</el-tag>
            <el-tag v-if="scope.row.isgj === '0'">否</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="工艺属性"
          field="gysx"
          align="center"
          :show-overflow-tooltip="true"
          min-width="3%"
        />
        <vxe-table-column
          title="定额工时"
          field="degs"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="检验标识"
          field="checkflag"
          align="center"
          :show-overflow-tooltip="true"
          min-width="4%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.checkflag === '1'">自检</el-tag>
            <el-tag v-if="scope.row.checkflag === '2'">专检</el-tag>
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
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        icon="el-icon-circle-close"
        @click="visible = false"
        >关闭</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "routeInfos",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataListLoading: false,
      userInfo: "",
      current: 1,
      size: 12,
      total: 0,
      dataForm: {
        projectname: "",
        routenum: "",
        routename: "",
        categoryid: "",
        smno: "",
        ardesart: "",
        remark: "",
        arudm: "",
        dataList: [],
      },
    };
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
    //处理弹框
    init(row) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      // console.log("userInfo:" + JSON.stringify(this.userInfo));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm.projectname = row.projectname;
      this.dataForm.routenum = row.routenum;
      this.dataForm.routename = row.routename;
      this.dataForm.categoryid = row.categoryid;
      this.dataForm.smno = row.smno;
      this.dataForm.ardesart = row.ardesart;
      this.dataForm.arudm = row.arudm;
      this.dataListLoading = false;

      this.getDataList();
    },

    //获取工艺路线的工艺明细
    getDataList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/route/getInfos"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.dataForm.routenum,
          routenum: this.dataForm.routenum,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("data.page.records:" + JSON.stringify(data.page.records));
          this.dataForm.dataList = data.page.records;
          this.total = data.page.total;
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
          this.total = 0;
        }
      });
    },
  },
};
</script>
