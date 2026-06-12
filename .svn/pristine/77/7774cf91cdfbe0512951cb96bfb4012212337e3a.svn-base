<template>
  <article>
    <single-page>
      <div slot="header">
        <h2 align="center">{{ tit }}</h2>
        <el-table
          :data="dataList1"
          border
          align
          style="width: 100%"
          size="medium"
          show-overflow
          :show-header="false"
          :span-method="arraySpanMethod"
        >
          <el-table-column prop="a" align="center"> </el-table-column>
          <el-table-column prop="b" align="center"> </el-table-column>
          <el-table-column prop="c" align="center"> </el-table-column>
          <el-table-column prop="d" align="center"> </el-table-column>
          <el-table-column prop="e" align="center"> </el-table-column>
          <el-table-column prop="f" align="center"> </el-table-column>
        </el-table>
        <h2 align="center">工序表</h2>
      </div>

      <vxe-table
        slot="body"
        border
        align="center"
        size="small"
        show-overflow
        highlight-current-row
        highlight-current-column
        :cell-style="cellStyle"
        :data="dataList"
        :loading="dataListLoading"
        @cell-dblclick="dbhandle"
      >
        <vxe-table-column type="seq" title="序号"></vxe-table-column>
        <vxe-table-column field="pgstatus" title="状态">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.pgstatus === '05'" effect="dark"
              >未计划</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '10'" effect="dark"
              >已计划</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '15'" effect="dark"
              >已派工</el-tag
            ><el-tag v-if="scope.row.pgstatus === '20'" effect="dark"
              >已领取</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '23'" effect="dark"
              >暂停</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '25'" effect="dark"
              >加工开始</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '30'" effect="dark"
              >提交首检</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '35'" effect="dark"
              >首检不通过</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '40'" effect="dark"
              >首检通过</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '45'" effect="dark"
              >提交专检</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '48'" effect="dark"
              >正在专检</el-tag
            >
            <el-tag v-if="scope.row.pgstatus === '50'" effect="dark"
              >任务完成</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column field="gxseq" title="工序序号"></vxe-table-column>
        <vxe-table-column field="gxname" title="工序名称">
          <template slot-scope="scope">
            <router-link
              type="primary"
              :to="{
                path: '/ProblemManageRouterResult',
                query: {
                  laId: scope.row.id,
                  single_No: scope.row.singleno,
                  op_desope: scope.row.gxname,
                },
              }"
              >{{ scope.row.gxname }}</router-link
            >
          </template>
        </vxe-table-column>
        <vxe-table-column field="gxbz" title="工序备注"></vxe-table-column>
        <vxe-table-column field="jcjg" title="检查结果"></vxe-table-column>
        <vxe-table-column field="czz" title="操作者"></vxe-table-column>
        <vxe-table-column field="jyy" title="检验员（日期）"></vxe-table-column>
        <vxe-table-column field="jybz" title="检验备注"></vxe-table-column>
        <vxe-table-column field="forcer" title="强制完工人"></vxe-table-column>
      </vxe-table>
    </single-page>
  </article>
</template>

<script>
export default {
  name: "ProblemManageRouterCar",
  data() {
    return {
      dataList: [],
      single_No: "",
      processId: "",
      dataList1: [
        {
          a: "工程编号	",
          b: "",
          c: "部件图号",
          d: "",
          e: "",
          f: "",
        },
        {
          a: "零件图号",
          b: "",
          c: "",
          d: "需求数量",
          e: "",
          f: "",
        },
        {
          a: "工艺资料",
          b: "",
          c: "",
          d: "物资代用",
          e: "",
          f: "",
        },
        {
          a: "物资编号",
          b: "",
          c: "",
          d: "物资编号",
          e: "",
          f: "",
        },
        {
          a: "零件名称",
          b: "",
          c: "",
          d: "零件名称",
          e: "/",
          f: "",
        },
        {
          a: "材料牌号",
          b: "",
          c: "",
          d: "材料牌号",
          e: "",
          f: "",
        },
        {
          a: "材料规格",
          b: "",
          c: "",
          d: "材料规格",
          e: "",
          f: "",
        },
        {
          a: "下料规格",
          b: "",
          c: "",
          d: "",
          e: "",
          f: "",
        },
        {
          a: "炉批号",
          b: "",
          c: "",
          d: "发料人",
          e: "",
          f: "",
        },
        {
          a: "发料检验员",
          b: "",
          c: "",
          d: "",
          e: "",
          f: "",
        },
        {
          a: "计调员",
          b: "",
          c: "",
          d: "",
          e: "",
          f: "",
        },
        {
          a: "入库接收员",
          b: "",
          c: "",
          d: "",
          e: "",
          f: "",
        },
        {
          a: "所在库位",
          b: "",
          c: "",
          d: "",
          e: "",
          f: "",
        },
        {
          a: "关重属性",
          b: "",
          c: "",
          d: "军/民品",
          e: "",
          f: "",
        },
        {
          a: "注意事项",
          b: "",
          c: "",
          d: "",
          e: "",
          f: "",
        },
      ],
      dataListLoading: true,
      tit: "电子跟道卡",
      data: {
        path: "",
        name: "",
        title: "",
        url: "",
      },
    };
  },
  mounted() {
    this.single_No = this.$route.query.singlenum;
    this.processId = this.$route.query.id;
    this.getInfo();
  },
  computed: {},
  methods: {
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      if (rowIndex === 0) {
        if (columnIndex === 3) {
          return [1, 3];
        } else if (columnIndex === 4 || columnIndex === 5) {
          return [0, 0];
        }
      }
      if (rowIndex === 1) {
        if (columnIndex === 1) {
          return [1, 2];
        } else if (columnIndex === 2) {
          return [0, 0];
        }
      }
      if (rowIndex === 2) {
        if (columnIndex === 0 || columnIndex === 3) {
          return [1, 3];
        } else if (
          columnIndex === 1 ||
          columnIndex === 2 ||
          columnIndex === 4 ||
          columnIndex === 5
        ) {
          return [0, 0];
        }
      }
      if (rowIndex === 4) {
        if (columnIndex === 1 || columnIndex === 4) {
          return [1, 2];
        } else if (columnIndex === 2 || columnIndex === 5) {
          return [0, 0];
        }
      }
      if (rowIndex === 5) {
        if (columnIndex === 1 || columnIndex === 4) {
          return [1, 2];
        } else if (columnIndex === 2 || columnIndex === 5) {
          return [0, 0];
        }
      }
      if (rowIndex === 6) {
        if (columnIndex === 1 || columnIndex === 4) {
          return [1, 2];
        } else if (columnIndex === 2 || columnIndex === 5) {
          return [0, 0];
        }
      }
      if (rowIndex === 7) {
        if (columnIndex === 1) {
          return [1, 5];
        } else if (
          columnIndex === 2 ||
          columnIndex === 3 ||
          columnIndex === 4 ||
          columnIndex === 5
        ) {
          return [0, 0];
        }
      }
      if (rowIndex === 8) {
        if (columnIndex === 1 || columnIndex === 4) {
          return [1, 2];
        } else if (columnIndex === 2 || columnIndex === 5) {
          return [0, 0];
        }
      }
      if (rowIndex === 9) {
        if (columnIndex === 1) {
          return [1, 2];
        } else if (columnIndex === 3) {
          return [1, 3];
        } else if (
          columnIndex === 2 ||
          columnIndex === 4 ||
          columnIndex === 5
        ) {
          return [0, 0];
        }
      }
      if (rowIndex === 10) {
        if (columnIndex === 1) {
          return [1, 2];
        } else if (columnIndex === 3) {
          return [1, 3];
        } else if (
          columnIndex === 2 ||
          columnIndex === 4 ||
          columnIndex === 5
        ) {
          return [0, 0];
        }
      }
      if (rowIndex === 11) {
        if (columnIndex === 1) {
          return [1, 2];
        } else if (columnIndex === 3) {
          return [1, 3];
        } else if (
          columnIndex === 2 ||
          columnIndex === 4 ||
          columnIndex === 5
        ) {
          return [0, 0];
        }
      }
      if (rowIndex === 12) {
        if (columnIndex === 1) {
          return [1, 5];
        } else if (
          columnIndex === 3 ||
          columnIndex === 2 ||
          columnIndex === 4 ||
          columnIndex === 5
        ) {
          return [0, 0];
        }
      }
      if (rowIndex === 13) {
        if (columnIndex === 1 || columnIndex === 4) {
          return [1, 2];
        } else if (columnIndex === 2 || columnIndex === 5) {
          return [0, 0];
        }
      }
      if (rowIndex === 14) {
        if (columnIndex === 1) {
          return [1, 2];
        } else if (columnIndex === 3) {
          return [1, 3];
        } else if (
          columnIndex === 2 ||
          columnIndex === 4 ||
          columnIndex === 5
        ) {
          return [0, 0];
        }
      }
    },
    getInfo() {
      //console.log("processId:" + this.processId);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/taskOperate/eCardInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          singleno: this.single_No,
          id: this.processId,
        }),
      }).then(({ data }) => {
        var a = this.dataList1[0];
        if (data && data.code === 40000) {
          console.log("data.map:" + JSON.stringify(data.map));
          //工程编号
          this.dataList1[0].b = data.map.eCardHead.projectnum;
          //部件图号
          this.dataList1[0].d = data.map.eCardHead.partTH;
          //零件图号
          this.dataList1[1].b = data.map.eCardHead.ljth;
          //需求数量
          this.dataList1[1].e = data.map.eCardHead.qty;
          //单件号
          this.dataList1[1].f = this.single_No;
          //物资编号
          this.dataList1[3].b = data.map.eCardHead.materialnum;
          //物资名称
          this.dataList1[3].c = data.map.eCardHead.materialname;
          //代用-物资编号
          this.dataList1[3].e = "代用-物资编号";
          //代用-物资名称
          this.dataList1[3].f = "代用-物资名称";
          //零件名称
          this.dataList1[4].b = data.map.eCardHead.projectname;
          //材料牌号
          this.dataList1[5].b = "材料牌号";
          //代用-材料牌号
          this.dataList1[5].e = "代用-材料牌号";
          //材料规格
          this.dataList1[6].b = "";
          //代用-材料规格
          this.dataList1[6].e = "代用-材料规格";
          //下料规格
          this.dataList1[7].b = "";
          //炉批号
          this.dataList1[8].b = data.map.eCardHead.batchno;
          //发料人
          this.dataList1[8].e = "发料人";
          //发料检验员
          this.dataList1[9].b = "发料检验员";
          //发料时间
          this.dataList1[9].d = "";
          //计调员
          this.dataList1[10].b = "";
          //入库接收员
          this.dataList1[11].b = "";
          //所在库位
          this.dataList1[12].b = data.map.eCardHead.kw;
          //关重属性
          var gzsx = "";
          if (data.map.eCardHead.gz == "1") {
            gzsx = "关键件";
          } else if (data.map.eCardHead.gz == "2") {
            gzsx = "重要件";
          } else if (data.map.eCardHead.gz == "3") {
            gzsx = "主要件";
          } else {
            gzsx = "一般件";
          }
          this.dataList1[13].b = gzsx;
          //军/民品
          this.dataList1[13].e = "";
          //注意事项1
          this.dataList1[14].d = "注意事项【】";
          //注意事项2
          this.dataList1[14].e = "";
          //this.dataList = data.info.list1;
          this.tit = data.map.eCardHead.deptname + "电子跟道卡";
          //工序表
          //console.log("data.map.promap:" + JSON.stringify(data.map.promap));
          this.dataList = data.map.promap;
        } else {
          this.$message.warning(data.info);
        }
        this.dataListLoading = false;
      });
    },
    //双击打开工序表的一行
    dbhandle({ row }) {
      this.data.title = "检验结果";
      this.data.path = row.singleno + Math.floor(Math.random() * 100) + 1;
      this.data.name = this.data.path;
      this.data.url =
        "station/operator/problemManage/components/ProblemManageRouterResult";
      this.$router.createDynamicRoute(
        this.data,
        {
          laId: row.id,
          single_No: row.singleno,
          op_desope: row.gxname,
        },
        true
      );
    },
    cellStyle({ row, rowIndex, column, columnIndex }) {
      if (columnIndex === 1) {
        if (row.pgstatus === "05") {
          return {
            color: "green",
          };
        }
        if (row.pgstatus === "10") {
          return {
            color: "Plum",
          };
        }
        if (row.pgstatus === "15") {
          return {
            color: "Snow3",
          };
        }
        if (row.pgstatus === "20") {
          return {
            color: "Gold",
          };
        }
      }
    },
  },
};
</script>

<style scoped>
.h2 {
  border-right-color: darkgrey;
}
</style>

