<template>
  <article>
    <single-page>
      <div slot="header">
        <el-form :inline="true">
          <div style="height: 13px"></div>
          <el-form-item label="接口类型" prop="titles">
            <el-select
              v-model="titles"
              filterable
              clearable
              placeholder="请选择接口类型"
            >
              <el-option
                v-for="item in titleList"
                :key="item.title"
                :label="item.title"
                :value="item.title"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="开始时间:">
            <el-date-picker
              v-model="dpstime"
              align="right"
              type="date"
              placeholder="请选择日期"
              value-format="yyyy-MM-dd"
              format="yyyy-MM-dd"
              :picker-options="pickerOptions"
            >
            </el-date-picker>
          </el-form-item>

          <el-form-item label="结束时间:">
            <el-date-picker
              v-model="dpetime"
              align="right"
              type="date"
              placeholder="请选择日期"
              value-format="yyyy-MM-dd"
              format="yyyy-MM-dd"
              :picker-options="pickerOptions"
            >
            </el-date-picker>
          </el-form-item>
          <el-button size="mini" type="primary" @click="getDataList"
            >查询</el-button
          >
          <el-button type="primary" size="mini" @click="refresh()"
            >重置
          </el-button>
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
      >
        <vxe-table-column title="id" field="id" v-if="false">
        </vxe-table-column>
        <vxe-table-column
          title="主题"
          field="title"
          :show-overflow-tooltip="true"
          min-width="10%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="接口内容"
          field="text"
          :show-overflow-tooltip="true"
          min-width="60%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="执行结果"
          field="note"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.note === '成功'" effect="dark">成功</el-tag>
            <el-tag v-if="scope.row.note === '失败'" effect="dark" type="danger"
              >失败</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="传递时间"
          field="createdate"
          :show-overflow-tooltip="true"
          min-width="7%"
        >
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="80"
          title="操作"
          v-if="false"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="查看"
              @click="getMoreInfo(scope.row.id)"
              >查看详情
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
export default {
  name: "Project",
  data() {
    return {
      pickerOptions: {
        shortcuts: [
          {
            text: "今天",
            onClick(picker) {
              picker.$emit("pick", new Date());
            },
          },
          {
            text: "昨天",
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24);
              picker.$emit("pick", date);
            },
          },
          {
            text: "一周前",
            onClick(picker) {
              const date = new Date();
              date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit("pick", date);
            },
          },
        ],
      },
      titles: "",
      dpstime: "",
      dpetime: "",
      titleList: [],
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
  components: {},

  created() {
    this.getTitleTyps();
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
      this.dpstime = "";
      this.dpetime = "";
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

    //获取接口类型
    getTitleTyps() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("getInterface/getAllTypes"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data.dt:" + JSON.stringify(data.dt));
          this.titleList = data.dt;
        } else {
          this.titleList = [];
        }
      });
    },

    getDataList() {
      // console.log("dpetime:"+this.dpetime)
      if (this.dpstime == null) {
        this.dpstime = "";
      }
      if (this.dpetime == null) {
        this.dpetime = "";
      }
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/getInterface"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          stime: this.dpstime,
          etime: this.dpetime,
          title: encodeURIComponent(this.titles),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            //console.log('data.page.records:'+JSON.stringify(data.page.records))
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
    getMoreInfo(id) {},
  },
};
</script>
