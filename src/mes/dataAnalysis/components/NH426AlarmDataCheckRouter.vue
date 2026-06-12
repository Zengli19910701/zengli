<template>
  <article>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <div class="block">
              <el-date-picker
                v-model="value2"
                type="daterange"
                align="right"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :style="{ width: '400px' }"
                :picker-options="pickerOptions"
              >
              </el-date-picker>
              <el-button
                type="primary"
                icon="el-icon-search"
                style="margin-left: 40px"
                @click="search()"
                >搜索</el-button
              >
              <el-button
                type="primary"
                icon="el-icon-refresh"
                style="margin-left: 20px"
                @click="refresh()"
                >重置</el-button
              >
            </div>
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
        <vxe-table-column
          title="船舶名称"
          field="shipname"
          :show-overflow-tooltip="true"
          min-width="5%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报警类型"
          field="alarmtype"
          :show-overflow-tooltip="true"
          min-width="6%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报警等级"
          field="alarmlev"
          :show-overflow-tooltip="true"
          min-width="4%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报警信息"
          field="alarminfo"
          :show-overflow-tooltip="true"
          min-width="25%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报警开始时间"
          field="startedts"
          :show-overflow-tooltip="true"
          :formatter="formatDate"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="船端处理状态"
          field="state"
          :show-overflow-tooltip="true"
          min-width="6%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报警结束时间"
          field="endedts"
          :show-overflow-tooltip="true"
          :formatter="formatDate"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="岸基确认状态"
          field="qrflag"
          min-width="6%"
          :show-overflow-tooltip="true"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.qrflag == '0'">未确认</el-tag>
            <el-tag v-if="scope.row.qrflag == '1'">已确认</el-tag>
          </template>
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
              title="确认"
              @click="setOK(scope.row)"
              :disabled="scope.row.qrflag === '1'"
              >确认
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              @click="deleteHandle(true, scope.row.alarmid)"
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
export default {
  name: "NH426AlarmList",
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
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      //日期选择器
      pickerOptions: {
        shortcuts: [
          {
            text: "最近一周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近一个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近三个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit("pick", [start, end]);
            },
          },
        ],
      },
      value2: "",
    };
  },
  components: {},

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
    //时间戳格式化
    formatDate({ cellValue }) {
      //console.log("cellValue：" + cellValue);
      if (cellValue != null && cellValue != "" && cellValue.length > 9) {
        var date = new Date(parseInt(cellValue));
        let Y = date.getFullYear() + "-";
        let M =
          date.getMonth() + 1 < 10
            ? "0" + (date.getMonth() + 1) + "-"
            : date.getMonth() + 1 + "-";
        let D =
          date.getDate() < 10
            ? "0" + date.getDate() + " "
            : date.getDate() + " ";
        let h =
          date.getHours() < 10
            ? "0" + date.getHours() + ":"
            : date.getHours() + ":";
        let m =
          date.getMinutes() < 10
            ? "0" + date.getMinutes() + ":"
            : date.getMinutes() + ":";
        let s =
          date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        return Y + M + D + h + m + s;
      } else return cellValue;
    },

    //点击 搜索
    search() {
      this.getDataList();
    },

    //点击 重置
    refresh() {
      this.value2 = "";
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

      var startTime =
        this.value2 && this.value2[0] ? new Date(this.value2[0]).getTime() : "";
      var endTime =
        this.value2 && this.value2[1] ? new Date(this.value2[1]).getTime() : "";

      this.appHttp({
        url: this.appHttp.adornAppUrl("/alarm426/alarmList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          stime: startTime,
          etime: endTime,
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
    // 确认
    setOK(row) {
      // console.log("row:" + JSON.stringify(row));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/alarm426"),
        method: "put",
        data: this.appHttp.adornParams(row.alarmid),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id) {
      let ids = isAloneDelete ? [id] : this.dataListSelectionsId;
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要删除本次报警信息?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/alarm426"),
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
<style scoped></style>
