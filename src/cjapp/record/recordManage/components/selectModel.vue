<template>
  <el-dialog
    title="选择模板"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="800px"
    append-to-body
  >
    <div>
      <template>
        <el-form :inline="true" :model="formInline">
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
     
      <div>
        <vxe-table
          style="margin-top: 10px"
          align="center"
          size="mini"
          show-overflow
          :print-config="{}"
          :export-config="{}"
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
          @cell-click="handleRowClick"
          @cell-dblclick="handleTableRow"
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
        </vxe-table>
        <vxe-pager
          style="padding: 20px"
          perfect
          size="mini"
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
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false">取消</el-button>
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        >确定</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "selectModel",
  data() {
    return {
      visible: false,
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
        ismodel: "1",
      },
      choseData:[],

    };
  },
  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },
    //分页改变
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },
    //单击选择
    handleRowClick(val){
      // console.log("单击选择：",val);
      this.choseData=val.row;
    },
    //双击选择
    handleTableRow(val){
      // console.log("双击选择：",val);
      this.$emit('choseData',val.row);
      this.visible = false;
    },
    init() {
      console.log(123);
      this.visible = true;
      this.getDataList();
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain/selectModel"),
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

    // 表单提交
    dataFormSubmit() {
      console.log("表单提交");
      this.$emit('choseData',this.choseData);
      this.visible = false;
      // setTimeout(() => {
      //   this.isSubmitDisable = false;
      // }, 500);
    },
  },
};
</script>