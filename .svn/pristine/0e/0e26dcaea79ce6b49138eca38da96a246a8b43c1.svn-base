<template>
  <el-dialog
    :close-on-click-modal="false"
    :show-close="false"
    custom-class="no-title-dialog"
    :fullscreen="true"
    @click.native="closeDialog"
    :visible.sync="dyvisible"
    width="1200px"
    append-to-body
  >
    <vxe-button @click="printEvent1">打印成绩表</vxe-button>
    <div id="printContent">
    <!-- <h1
      style="
        text-align: center;
        font-size: 50px;
        margin-top: 5%;
        color: black;
      "
    >
      培训考试成绩汇总表
    </h1> -->
      <h1 style="text-align: center;color: black;">培训考试成绩汇总表</h1>

      <div id="app">
        <div style="font-size: 20px;margin-left: 10%;">
          <label>培训班名称：</label>
          <label id="coursename">加载中...</label>
        </div>

        <div
          style="font-size: 20px;margin-left: 10%;margin-top: 2%;margin-bottom: 2%;"
        >
          <label>培训老师：</label>
          <label id="teacherId">加载中...</label>

          <label style="margin-left: 40%">培训时间：</label>
          <label id="closedate">加载中...</label>
        </div>
      </div>
      <div id="page1"></div>
    </div>
    <!-- <span slot="footer" class="dialog-footer">
          <el-button @click="dyvisible = false">取消</el-button>
        </span> -->
  </el-dialog>
</template>

<script>
import { Grid } from "gridjs";

export default {
  name: "dydata",
  data() {
    return {
      dyvisible: false,
      dataForm: {},
      dataList: [],
    };
  },
  methods: {
    // 点击对话框内部区域关闭对话框
    closeDialog() {
      console.log(222);
      this.dyvisible = false;
    },
    //初始化
    init(id) {
      console.log(id);
      this.dyvisible = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/course/scoreHandle/" + id),
        methods: "get",
      }).then(({ data }) => {
        console.log("打印考试表数据：", data);
        if (data && data.code === 40000) {
          this.dataForm = data.instance[0];
          this.dataList = data.instance[1];

          // 清空容器元素
          document.getElementById("page1").innerHTML = "";
          document.getElementById("teacherId").innerHTML =
            data.instance[0].teacherId;
          if (data.instance[0].teacherId == null) {
            document.getElementById("teacherId").innerHTML = "";
          }
          document.getElementById("coursename").innerHTML =
            data.instance[0].courseName;
          const date = new Date(data.instance[0].closeDate);
          document.getElementById(
            "closedate"
          ).innerHTML = date.toISOString().substring(0, 10);
          const signedStudentArray = data.instance[1];
          let index = 1;
          let signedStudentArrayFormat = signedStudentArray.map((student) => {
            if (student.username != "平均分") {
              return [
                index++,
                student.scoredept,
                student.scorename,
                student.score,
              ];
            } else {
              return ["", student.scoredept, student.scorename, student.score];
            }
          });

          console.log(11, signedStudentArrayFormat);

          const SINGLE_PAGE_ITEM = 18 * 2;
          const chunkArray = _.chunk(
            signedStudentArrayFormat,
            SINGLE_PAGE_ITEM
          );

          // debugger

          for (let i = 0; i < chunkArray.length; i++) {
            //控制分页
            if(i>0){
              let hrNode = document.createElement("div");
              hrNode.innerHTML = `
                <div class='page-break'></div>
              `;
              document.getElementById("page1").appendChild(hrNode);
            }

            let node = document.createElement("div");
            node.setAttribute("id", "dy" + i);
            document.getElementById("page1").appendChild(node);

            const onePageChunkArray = _.chunk(
              chunkArray[i],
              SINGLE_PAGE_ITEM / 2
            );

            const curPageInfo = onePageChunkArray[0].map((v, i) => {
              if (!onePageChunkArray[1])
                return [...v, "        ", "        ", "        "];
              return [...v, ...(onePageChunkArray[1][i] || [])];
            });

            let grid = new Grid({
              columns: [
                {
                  name: "序号",
                },
                {
                  name: "部门",
                  width: "20%",
                },
                {
                  name: "姓名",
                },
                {
                  name: "分数",
                },
                {
                  name: "序号",
                },
                {
                  name: "部门",
                  width: "20%",
                },
                {
                  name: "姓名",
                },
                {
                  name: "分数",
                },
              ],
              // columns: ["序号", "部门", "姓名", "分数", "序号", "部门", "姓名", "分数"],
              data: curPageInfo,
              style: {
                table: {
                  "font-size": "13px",
                  borderCollapse: "collapse", // 合并表格边框
                  borderSpacing: "0", // 设置单元格间距为0
                },
                th: {
                  "text-align": "center",
                  border: "1px solid black",
                },
                td: {
                  "text-align": "center",
                  padding: "15px 2px",
                  "white-space": "nowrap",
                  border: "1px solid black", 
                },
              },
              resizable: true,
              autoHeight: true, // 自动分页
            }).render(document.getElementById("dy" + i));
          }
        }
      });
    },

    // 打印内容
    printEvent1() {
      // 获取需要打印的内容
      const printContents = document.getElementById('printContent').innerHTML;
      // 创建新窗口
      const popupWin = window.open('', '_blank', 'width=1200,height=1200');
      // 将需要打印的内容写入新窗口
      popupWin.document.open();
      popupWin.document.write(`
        <html>
          <head>
            <style>
              @media print {
                    .page-break {
                        page-break-before: always;
                      }
                    }
            </style>
          </head>
          <body onload="window.print();window.close()">
            ${printContents}
          </body>
        </html>
      `);
      popupWin.document.close();
    },
  },
};
</script>
<style>
.no-title-dialog .el-dialog__header {
  display: none; /* 隐藏标题栏 */
}
</style>
<style type="text/css" scoped>
h1 {
  display: block;
  font-size: 2em;
  margin-block-start: 0.67em;
  margin-block-end: 0.67em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  font-weight: bold;
}

.gridjs-footer button,
.gridjs-head button {
  background-color: transparent;
  background-image: none;
  border: none;
  cursor: pointer;
  margin: 0;
  outline: none;
  padding: 0;
}
.gridjs-temp {
  position: relative;
}
.gridjs-head {
  margin-bottom: 5px;
  padding: 5px 1px;
  width: 100%;
}
.gridjs-head:after {
  clear: both;
  content: "";
  display: block;
}
.gridjs-head:empty {
  border: none;
  padding: 0;
}
.gridjs-container {
  color: #000;
  display: inline-block;
  overflow: hidden;
  padding: 15px 2px;
  position: relative;
  z-index: 0;
}
.gridjs-footer {
  background-color: #fff;
  border-bottom-width: 1px;
  border-color: #e5e7eb;
  border-radius: 0 0 8px 8px;
  border-top: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.26);
  display: block;
  padding: 12px 24px;
  position: relative;
  width: 100%;
  z-index: 5;
}
.gridjs-footer:empty {
  border: none;
  padding: 0;
}
input.gridjs-input {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-color: #fff;
  border: 1px solid #d2d6dc;
  border-radius: 5px;
  font-size: 14px;
  line-height: 1.45;
  outline: none;
  padding: 10px 13px;
}
input.gridjs-input:focus {
  border-color: #9bc2f7;
  box-shadow: 0 0 0 3px rgba(149, 189, 243, 0.5);
}
.gridjs-pagination {
  color: #3d4044;
}
.gridjs-pagination:after {
  clear: both;
  content: "";
  display: block;
}
.gridjs-pagination .gridjs-summary {
  float: left;
  margin-top: 5px;
}
.gridjs-pagination .gridjs-pages {
  float: right;
}
.gridjs-pagination .gridjs-pages button {
  background-color: #fff;
  border: 1px solid #d2d6dc;
  border-right: none;
  outline: none;
  padding: 5px 14px;
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
}
.gridjs-pagination .gridjs-pages button:focus {
  border-right: 1px solid #d2d6dc;
  box-shadow: 0 0 0 2px rgba(149, 189, 243, 0.5);
  margin-right: -1px;
  position: relative;
}
.gridjs-pagination .gridjs-pages button:hover {
  background-color: #f7f7f7;
  color: #3c4257;
  outline: none;
}
.gridjs-pagination .gridjs-pages button:disabled,
.gridjs-pagination .gridjs-pages button:hover:disabled,
.gridjs-pagination .gridjs-pages button[disabled] {
  background-color: #fff;
  color: #6b7280;
  cursor: default;
}
.gridjs-pagination .gridjs-pages button.gridjs-spread {
  background-color: #fff;
  box-shadow: none;
  cursor: default;
}
.gridjs-pagination .gridjs-pages button.gridjs-currentPage {
  background-color: #f7f7f7;
  font-weight: 700;
}
.gridjs-pagination .gridjs-pages button:last-child {
  border-bottom-right-radius: 6px;
  border-right: 1px solid #d2d6dc;
  border-top-right-radius: 6px;
}
.gridjs-pagination .gridjs-pages button:first-child {
  border-bottom-left-radius: 6px;
  border-top-left-radius: 6px;
}
.gridjs-pagination .gridjs-pages button:last-child:focus {
  margin-right: 0;
}
button.gridjs-sort {
  background-color: transparent;
  background-position-x: center;
  background-repeat: no-repeat;
  background-size: contain;
  border: none;
  cursor: pointer;
  float: right;
  height: 24px;
  margin: 0;
  outline: none;
  padding: 0;
  width: 13px;
}
button.gridjs-sort-neutral {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDEuOTk4IiBoZWlnaHQ9IjQwMS45OTgiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDQwMS45OTggNDAxLjk5OCIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHBhdGggZD0iTTczLjA5MiAxNjQuNDUyaDI1NS44MTNjNC45NDkgMCA5LjIzMy0xLjgwNyAxMi44NDgtNS40MjQgMy42MTMtMy42MTYgNS40MjctNy44OTggNS40MjctMTIuODQ3cy0xLjgxMy05LjIyOS01LjQyNy0xMi44NUwyMTMuODQ2IDUuNDI0QzIxMC4yMzIgMS44MTIgMjA1Ljk1MSAwIDIwMC45OTkgMHMtOS4yMzMgMS44MTItMTIuODUgNS40MjRMNjAuMjQyIDEzMy4zMzFjLTMuNjE3IDMuNjE3LTUuNDI0IDcuOTAxLTUuNDI0IDEyLjg1IDAgNC45NDggMS44MDcgOS4yMzEgNS40MjQgMTIuODQ3IDMuNjIxIDMuNjE3IDcuOTAyIDUuNDI0IDEyLjg1IDUuNDI0ek0zMjguOTA1IDIzNy41NDlINzMuMDkyYy00Ljk1MiAwLTkuMjMzIDEuODA4LTEyLjg1IDUuNDIxLTMuNjE3IDMuNjE3LTUuNDI0IDcuODk4LTUuNDI0IDEyLjg0N3MxLjgwNyA5LjIzMyA1LjQyNCAxMi44NDhMMTg4LjE0OSAzOTYuNTdjMy42MjEgMy42MTcgNy45MDIgNS40MjggMTIuODUgNS40MjhzOS4yMzMtMS44MTEgMTIuODQ3LTUuNDI4bDEyNy45MDctMTI3LjkwNmMzLjYxMy0zLjYxNCA1LjQyNy03Ljg5OCA1LjQyNy0xMi44NDggMC00Ljk0OC0xLjgxMy05LjIyOS01LjQyNy0xMi44NDctMy42MTQtMy42MTYtNy44OTktNS40Mi0xMi44NDgtNS40MnoiLz48L3N2Zz4=");
  background-position-y: center;
  opacity: 0.3;
}
button.gridjs-sort-asc {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyOTIuMzYyIiBoZWlnaHQ9IjI5Mi4zNjEiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDI5Mi4zNjIgMjkyLjM2MSIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHBhdGggZD0iTTI4Ni45MzUgMTk3LjI4NyAxNTkuMDI4IDY5LjM4MWMtMy42MTMtMy42MTctNy44OTUtNS40MjQtMTIuODQ3LTUuNDI0cy05LjIzMyAxLjgwNy0xMi44NSA1LjQyNEw1LjQyNCAxOTcuMjg3QzEuODA3IDIwMC45MDQgMCAyMDUuMTg2IDAgMjEwLjEzNHMxLjgwNyA5LjIzMyA1LjQyNCAxMi44NDdjMy42MjEgMy42MTcgNy45MDIgNS40MjUgMTIuODUgNS40MjVoMjU1LjgxM2M0Ljk0OSAwIDkuMjMzLTEuODA4IDEyLjg0OC01LjQyNSAzLjYxMy0zLjYxMyA1LjQyNy03Ljg5OCA1LjQyNy0xMi44NDdzLTEuODE0LTkuMjMtNS40MjctMTIuODQ3eiIvPjwvc3ZnPg==");
  background-position-y: 35%;
  background-size: 10px;
}
button.gridjs-sort-desc {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyOTIuMzYyIiBoZWlnaHQ9IjI5Mi4zNjIiIHN0eWxlPSJlbmFibGUtYmFja2dyb3VuZDpuZXcgMCAwIDI5Mi4zNjIgMjkyLjM2MiIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+PHBhdGggZD0iTTI4Ni45MzUgNjkuMzc3Yy0zLjYxNC0zLjYxNy03Ljg5OC01LjQyNC0xMi44NDgtNS40MjRIMTguMjc0Yy00Ljk1MiAwLTkuMjMzIDEuODA3LTEyLjg1IDUuNDI0QzEuODA3IDcyLjk5OCAwIDc3LjI3OSAwIDgyLjIyOGMwIDQuOTQ4IDEuODA3IDkuMjI5IDUuNDI0IDEyLjg0N2wxMjcuOTA3IDEyNy45MDdjMy42MjEgMy42MTcgNy45MDIgNS40MjggMTIuODUgNS40MjhzOS4yMzMtMS44MTEgMTIuODQ3LTUuNDI4TDI4Ni45MzUgOTUuMDc0YzMuNjEzLTMuNjE3IDUuNDI3LTcuODk4IDUuNDI3LTEyLjg0NyAwLTQuOTQ4LTEuODE0LTkuMjI5LTUuNDI3LTEyLjg1eiIvPjwvc3ZnPg==");
  background-position-y: 65%;
  background-size: 10px;
}
button.gridjs-sort:focus {
  outline: none;
}
table.gridjs-table {
  border-collapse: collapse;
  display: table;
  margin: 0;
  max-width: 100%;
  overflow: auto;
  padding: 0;
  table-layout: fixed;
  text-align: left;
}
.gridjs-tbody,
td.gridjs-td {
  background-color: #fff;
}
td.gridjs-td {
  border: 1px solid #e5e7eb;
  box-sizing: content-box;
  padding: 12px 24px;
}
td.gridjs-td:first-child {
  border-left: none;
}
td.gridjs-td:last-child {
  border-right: none;
}
td.gridjs-message {
  text-align: center;
}
th.gridjs-th {
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-top: none;
  box-sizing: border-box;
  color: #6b7280;
  outline: none;
  padding: 14px 24px;
  position: relative;
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
  vertical-align: middle;
  white-space: nowrap;
}
th.gridjs-th .gridjs-th-content {
  float: left;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
}
th.gridjs-th-sort {
  cursor: pointer;
}
th.gridjs-th-sort .gridjs-th-content {
  width: calc(100% - 15px);
}
th.gridjs-th-sort:focus,
th.gridjs-th-sort:hover {
  background-color: #e5e7eb;
}
th.gridjs-th-fixed {
  box-shadow: 0 1px 0 0 #e5e7eb;
  position: -webkit-sticky;
  position: sticky;
}
@supports (-moz-appearance: none) {
  th.gridjs-th-fixed {
    box-shadow: 0 0 0 1px #e5e7eb;
  }
}
th.gridjs-th:first-child {
  border-left: none;
}
th.gridjs-th:last-child {
  border-right: none;
}
.gridjs-tr {
  border: none;
}
.gridjs-tr-selected td {
  background-color: #ebf5ff;
}
.gridjs-tr:last-child td {
  border-bottom: 0;
}
.gridjs *,
.gridjs :after,
.gridjs :before {
  box-sizing: border-box;
}
.gridjs-wrapper {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  border-color: #e5e7eb;
  border-radius: 8px 8px 0 0;
  border-top-width: 1px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.26);
  display: block;
  overflow: auto;
  position: relative;
  width: 100%;
  z-index: 1;
}
.gridjs-wrapper:nth-last-of-type(2) {
  border-bottom-width: 1px;
  border-radius: 8px;
}
.gridjs-search {
  float: left;
}
.gridjs-search-input {
  width: 250px;
}
.gridjs-loading-bar {
  background-color: #fff;
  opacity: 0.5;
  z-index: 10;
}
.gridjs-loading-bar,
.gridjs-loading-bar:after {
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.gridjs-loading-bar:after {
  -webkit-animation: shimmer 2s infinite;
  animation: shimmer 2s infinite;
  background-image: linear-gradient(
    90deg,
    hsla(0, 0%, 80%, 0),
    hsla(0, 0%, 80%, 0.2) 20%,
    hsla(0, 0%, 80%, 0.5) 60%,
    hsla(0, 0%, 80%, 0)
  );
  content: "";
  transform: translateX(-100%);
}
@-webkit-keyframes shimmer {
  to {
    transform: translateX(100%);
  }
}
@keyframes shimmer {
  to {
    transform: translateX(100%);
  }
}
.gridjs-td .gridjs-checkbox {
  cursor: pointer;
  display: block;
  margin: auto;
}
.gridjs-resizable {
  bottom: 0;
  position: absolute;
  right: 0;
  top: 0;
  width: 5px;
}
.gridjs-resizable:hover {
  background-color: #9bc2f7;
  cursor: ew-resize;
}
</style>
