<template>
  <article>
    <single-page>
      <div slot="header">
        <vxe-toolbar :refresh="{ query: this.refresh }">
          <!-- <vxe-toolbar custom print export :refresh="{query:this.refresh}"> -->
          <template v-slot:buttons>
            <el-form
              :inline="true"
              :model="formInline"
              style="margin-left: 10px;margin-top: 15px;"
            >
              <el-form-item label="时间：">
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
          <!-- <template v-slot:tools>
            <el-button round type="primary" @click="exportAll()" style="margin-right: 15px;">导出所有数据</el-button>
          </template> -->
        </vxe-toolbar>
      </div>

      <div slot="body">
        <el-row>
          <el-col :span="10">
            <table
              border="1"
              style="text-align: center;"
              cellpadding="1"
              cellspacing="0"
              width="100%"
              height="40px"
              class="biao"
            >
              <tr>
                <th>区域</th>
                <th>执行状态</th>
              </tr>

              <tr>
                <th rowspan="3">北部</th>
                <th>未执行</th>
              </tr>
              <tr>
                <th>执行中</th>
              </tr>

              <tr>
                <th>已完成</th>
              </tr>
              <tr>
                <th colspan="2">合计</th>
              </tr>

              <tr>
                <th rowspan="3">中部</th>
                <th>未执行</th>
              </tr>
              <tr>
                <th>执行中</th>
              </tr>
              <tr>
                <th>已完成</th>
              </tr>
              <tr>
                <th colspan="2">合计</th>
              </tr>

              <tr>
                <th rowspan="3">南部</th>
                <th>未执行</th>
              </tr>
              <tr>
                <th>执行中</th>
              </tr>
              <tr>
                <th>已完成</th>
              </tr>
              <tr>
                <th colspan="2">合计</th>
              </tr>
            </table>
          </el-col>
          <el-col :span="14">
            <vxe-table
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
            >
              <vxe-table-column
                title="军调"
                field="jd"
                :show-overflow-tooltip="true"
                min-width="80"
              >
              </vxe-table-column>
              <vxe-table-column
                title="军保"
                field="jb"
                :show-overflow-tooltip="true"
                min-width="80"
              >
              </vxe-table-column>
              <vxe-table-column
                title="军增"
                field="jz"
                :show-overflow-tooltip="true"
                min-width="80"
              >
              </vxe-table-column>
              <vxe-table-column
                title="民调"
                field="md"
                :show-overflow-tooltip="true"
                min-width="80"
              >
              </vxe-table-column>
              <vxe-table-column
                title="民保"
                field="mb"
                :show-overflow-tooltip="true"
                min-width="80"
              >
              </vxe-table-column>
              <vxe-table-column
                title="民增"
                field="mz"
                :show-overflow-tooltip="true"
                min-width="80"
              >
              </vxe-table-column>
              <vxe-table-column
                title="其他"
                field="qt"
                :show-overflow-tooltip="true"
                min-width="80"
              >
              </vxe-table-column>
              <vxe-table-column
                title="合计"
                field="zs"
                :show-overflow-tooltip="true"
                min-width="80"
              >
              </vxe-table-column>
            </vxe-table>
          </el-col>
        </el-row>
      </div>

      <!-- <div  slot="body">
        <div id="app">
         
        <table border="1" style="text-align: center;" cellpadding="1" cellspacing="0" width="100%" height="5px"
            class="biao">
        <tr>
          <td>
          <table border="1" style="text-align: center;" cellpadding="1" cellspacing="0" width="100%" height="5px"
            class="biao">
            <tr>
              <th>区域</th>
              <th>执行状态</th>

            </tr>
            
            <tr ><th rowspan="3">北部</th><th >未执行</th></tr>
            <tr><th >执行中</th></tr>

            <tr><th >已完成</th></tr>
            <tr><th colspan="2">合计</th></tr>
            
            <tr><th rowspan="3">中部</th><th >未执行</th></tr>
            <tr><th >执行中</th></tr>
            <tr><th >已完成</th></tr>
            <tr><th colspan="2">合计</th></tr>
            
            <tr><th rowspan="3">南部</th><th >未执行</th></tr>
            <tr><th >执行中</th></tr>
            <tr><th >已完成</th></tr>
            <tr><th colspan="2">合计</th></tr>
            </table>
            </td>
            <td>
            <table border="1" style="text-align: center;" cellpadding="1" cellspacing="0" width="100%" height="5px"
              class="biao">
            <tr>
            <th>军调</th>
            <th>军保</th>
            <th>军增</th>
            <th>民调</th>
            <th>民保</th>
            <th>民增</th>
            <th>其他</th>
            <th>合计</th>
            </tr>
            <tr :key="item.planid" v-for="(item,index) in plantypeArr" :class="{ 'hang1': index % 2 == 0 }">
              <td>{{item.jd}}</td>
              <td>{{item.jb}}</td>
              <td>{{item.jz}}</td>
              <td>{{item.md}}</td>
              <td>{{item.mb}}</td>
              <td>{{item.mz}}</td>
              <td>{{item.qt}}</td>
              <td>{{item.zs}}</td>
            
            
            </tr>							
          </table>
          </td>
      </tr>
      </table>
        </div>

      </div> -->
    </single-page>
  </article>
</template>
​
<script>
export default {
  name: "Plantype",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,

      //搜索条件
      formInline: {
        datelist: "",
      },
    };
  },
  components: {},
  created() {
    this.getDataList();
  },
  methods: {
    //刷新
    refresh() {
      this.formInline.datelist = "";

      this.getDataList();
    },
    //搜索查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },
    //获取数据
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/StaManage/Plantype"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
        }),
      }).then(({ data }) => {
        console.log("计划类型状态统计表：", data);
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page;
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

    //获取文件名称
    getFilename() {
      var dt = new Date();
      var y = dt.getFullYear();
      var m = dt.getMonth() + 1;
      var d = dt.getDate();
      var hh = dt.getHours();
      var mm = dt.getMinutes();
      var ss = dt.getSeconds();
      if (m < 10) {
        m = "0" + m;
      }
      if (d < 10) {
        d = "0" + d;
      }
      this.filename = "计划类型状态统计表" + y + m + d + hh + mm + ss;
    },
    //导出所有数据
    exportAll() {
      // if(this.total > 8000){
      //   var msg = "导出数据量超过8000,请联系管理员处理!";
      //   this.$message.warning(msg);
      //   return;
      // }

      this.getFilename();
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/StaManage/Plantype"),
        method: "get",
        params: this.appHttp.adornParams({
          search: json,
        }),
      }).then(({ data }) => {
        console.log("项目全部导出：", data);
        if (data && data.code === 40000) {
          if (data.page !== undefined && data.page.length > 0) {
            // this.dataList = data.page.records
            // this.total = data.page.total
            //导出到excel
            const list = data.page;
            this.$refs.dataTable.exportData({
              //默认勾选源
              filename: this.filename,
              //是否显示头部
              isHeader: true,
              //是否显示尾部
              isFooter: true,
              //原数据是否显示，有则不渲染表格，无则渲染表格
              original: false,
              type: "xml",
              data: list,
              isMerge: true,
              message: true,
            });
            this.getDataList();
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
  },
};
</script>
<style scoped>
.el-input__inner::placeholder {
  white-space: normal !important;
}
</style>
<style type="text/css" scoped>
body {
  width: 100%;
  height: 100%;
  background: #fff;
  line-height: 20px;
}

.http {
  display: block;
  width: 130px;
  height: 70px;
  background-color: #eaeaea;
  font-size: 20px;
  color: black;
  text-decoration: none;
  padding: 1px;
  line-height: 70px;
}

.http1:visited {
  background-color: #a1bddc;
}

.http:hover {
  background-color: #a1bddc;
}

.nav {
  height: 40px;
  width: 100%;
  margin-left: 2%;
  margin-right: 2%;
  line-height: 40px;
  background-color: #eaeaea;
}

.top {
  font-size: 15px;
  color: black;
  text-decoration: none;
  line-height: 40px;
  display: inline-block;
  height: 40px;
  padding: 0 20px;
}

.top1:visited {
  background-color: #a1bddc;
}

.top:hover {
  background-color: #a1bddc;
}

p {
  display: inline;
  font-size: 12px;
  color: #626262;
}

.lan {
  width: 200px;
  height: 28px;
}

.youxia {
  padding-top: 30px;
}

.class-spaceBetween {
  display: flex;
  justify-content: space-between;
}

.hang1 {
  background-color: #c2dff5;
}

.biao {
  font-size: 14px;
  /* padding-top: 10px; */
  border-top: 1px solid #d6d6d6;
  line-height: 38px;
}

.anniu {
  position: fixed;
  bottom: 0%;
  left: 40%;
}

/* ......... */
ul.pagination {
  display: inline-block;
  padding: 0;
  margin: 0;
}

ul.pagination li {
  display: inline;
}

ul.pagination li a {
  color: black;
  padding: 0px 4px;
}

.pagination li a.active2 {
  text-decoration: none;
}

ul.pagination li a.active {
  color: black;
}

ul.pagination li a:hover:not(.active) {
  background-color: #c2dff5;
}

.pagination li a.active3 {
  text-decoration: none;
  color: #c5c5c5;
}
.home {
  height: 20px;
  vertical-align: middle;
}

.weianp {
  color: red;
}

.dang {
  color: black;
}
</style>
