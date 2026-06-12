<template>
  <el-dialog
    :close-on-click-modal="false"
    :show-close="false"
    custom-class="no-title-dialog"
    :fullscreen="true"
    @click.native="closeDialog"
    :visible.sync="visible"
    width="1200px"
    append-to-body
  >
    <h1 style="text-align: center;color: black;">员工培训效果评估表</h1>
    <div id="app" style="width:99%;">
      <div class="lan1">
        <label style="margin-left: 80%;">NO</label>
      </div>
      <table class="tg">
        <thead>
          <tr>
            <th style="width: 12%;" class="tg-baqh">培训班名称</th>
            <th style="width: 21%;" class="tg-baqh" id="coursename">
              {{ dataForm[0].courseName }}
            </th>
            <th style="width: 16%;white-space: nowrap;" class="tg-baqh">
              培训日期
            </th>
            <th
              style="width: 12%;white-space: nowrap;"
              class="tg-baqh"
              id="closedate"
            >
              <!-- {{ dataForm[0].closeDate }} -->
              {{ evaluateDate }}
            </th>
            <th style="width: 9%;white-space: nowrap;" class="tg-baqh">
              培训课时
            </th>
            <th
              style="width: 9%;white-space: nowrap;"
              class="tg-baqh"
              id="classhour"
            >
              {{ dataForm[0].classHour }}
            </th>
            <th style="width: 13%;" class="tg-baqh" colspan="2">评估日期</th>
            <th
              style="width: 13%;white-space: nowrap;"
              class="tg-baqh"
              id="closedate1"
            >
              <!-- {{ dataForm[0].closeDate }} -->
              {{ evaluateDate }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="tg-baqh" rowspan="2">评估项目</td>
            <td class="tg-baqh" rowspan="2">评估内容</td>
            <td class="tg-baqh" colspan="4">评分标准与等级（配分）</td>
            <td class="tg-baqh" rowspan="2">评估<br />得分</td>
            <td class="tg-baqh" rowspan="2">得分<br />小计</td>
            <td class="tg-baqh" rowspan="2">评估人签字</td>
          </tr>
          <tr>
            <td class="tg-baqh">I</td>
            <td class="tg-baqh">II</td>
            <td class="tg-baqh">III</td>
            <td class="tg-baqh">IV</td>
          </tr>
          <tr>
            <td class="tg-baqh" rowspan="2">一、培训组织与管理（20分）</td>
            <td style="white-space: nowrap;" class="tg-0lax">
              &nbsp;1、课件选用及课时安排（10分）
            </td>
            <td class="tg-0lax">&nbsp;合适（10）</td>
            <td class="tg-0lax">&nbsp;较合适（8）</td>
            <td class="tg-0lax">&nbsp;一般（6）</td>
            <td class="tg-0lax">&nbsp;不好（4）</td>
            <td class="tg-baqh" id="score1">{{ dataForm[1][0].item1 }}</td>
            <td class="tg-baqh" rowspan="2" id="xj1">
              {{ dataForm[1][0].item8 }}
            </td>
            <td class="tg-baqh" rowspan="7" id="count">
              评估人共计{{ dataForm[1][0].item11 }}人
            </td>
          </tr>
          <tr>
            <td class="tg-0lax">&nbsp;2、课堂组织与管理（10分）</td>
            <td style="white-space: nowrap;" class="tg-0lax">
              &nbsp;组织管理严格到位（10）
            </td>
            <td style="white-space: nowrap;" class="tg-0lax">
              &nbsp;比较严格到位（8）
            </td>
            <td class="tg-0lax">&nbsp;一般（6）</td>
            <td class="tg-0lax">&nbsp;较差（4）</td>
            <td class="tg-baqh" id="score2">{{ dataForm[1][0].item2 }}</td>
          </tr>
          <tr>
            <td class="tg-baqh" rowspan="4">二、教学态度与能力（40分）</td>
            <td style="white-space: nowrap;" class="tg-0lax">
              &nbsp;3、教学态度、责任心（10分）
            </td>
            <td class="tg-0lax">&nbsp;认真、责任心强（10）</td>
            <td class="tg-0lax">&nbsp;较认真、较强（8）</td>
            <td class="tg-0lax">&nbsp;一般（6）</td>
            <td class="tg-0lax">&nbsp;较差（4）</td>
            <td class="tg-baqh" id="score3">{{ dataForm[1][0].item3 }}</td>
            <td class="tg-baqh" rowspan="4" id="xj2">
              {{ dataForm[1][0].item9 }}
            </td>
          </tr>
          <tr>
            <td style="white-space: nowrap;" class="tg-0lax">
              &nbsp;4、备课及课件（教案）（10分）
            </td>
            <td class="tg-0lax">&nbsp;备课充分，课件好（10）</td>
            <td class="tg-0lax">&nbsp;较充分，较好（8）</td>
            <td class="tg-0lax">&nbsp;一般（6）</td>
            <td class="tg-0lax">&nbsp;较差（4）</td>
            <td class="tg-baqh" id="score4">{{ dataForm[1][0].item4 }}</td>
          </tr>
          <tr>
            <td class="tg-0lax">&nbsp;5、教学方式、方法（10分）</td>
            <td class="tg-0lax">&nbsp;方式好，方法活（10）</td>
            <td class="tg-0lax">&nbsp;较好，较活（8）</td>
            <td class="tg-0lax">&nbsp;一般（6）</td>
            <td class="tg-0lax">&nbsp;较差（4）</td>
            <td class="tg-baqh" id="score5">{{ dataForm[1][0].item5 }}</td>
          </tr>
          <tr>
            <td class="tg-0lax">&nbsp;6、教学能力、水平（10分）</td>
            <td class="tg-0lax">&nbsp;能力强，水平高（10）</td>
            <td class="tg-0lax">&nbsp;较强，较高（8）</td>
            <td class="tg-0lax">&nbsp;一般（6）</td>
            <td class="tg-0lax">&nbsp;较差（4）</td>
            <td class="tg-baqh" id="score6">{{ dataForm[1][0].item6 }}</td>
          </tr>
          <tr>
            <td class="tg-baqh">三、学员评价（40分）</td>
            <td class="tg-0lax">&nbsp;7、培训后是否有收获（40分）</td>
            <td class="tg-0lax">&nbsp;有很大收获（40）</td>
            <td class="tg-0lax">&nbsp;有较大收获（32）</td>
            <td style="white-space: nowrap;" class="tg-0lax">
              &nbsp;有一定收获（24）
            </td>
            <td style="white-space: nowrap;" class="tg-0lax">
              &nbsp;收获不明显（16）
            </td>
            <td class="tg-baqh" id="score7">{{ dataForm[1][0].item7 }}</td>
            <td class="tg-baqh" id="xj3">{{ dataForm[1][0].item7 }}</td>
          </tr>
          <tr>
            <td class="tg-baqh">合计总分</td>
            <td class="tg-baqh"></td>
            <td class="tg-baqh"></td>
            <td class="tg-baqh"></td>
            <td class="tg-baqh"></td>
            <td class="tg-baqh"></td>
            <td class="tg-baqh"></td>
            <td class="tg-baqh1" id="heji">{{ dataForm[1][0].item10 }}</td>
            <td class="tg-baqh"></td>
          </tr>
        </tbody>
      </table>
      <div class="lan">
        <label style="margin-left: 1%;">WQ · 720-11/A</label>
      </div>
    </div>
  </el-dialog>
</template>
​
<script>
export default {
  name: "evaluate",
  data() {
    return {
      visible: false,
      dataForm: {},
      evaluateDate:"",
    };
  },
  methods: {
    // 点击对话框内部区域关闭对话框
    closeDialog() {
      // console.log(111);
      this.visible = false;
    },
    //初始化
    init(id) {
      this.visible = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl(
          "/trainmanage/course/evaluateHandle/" + id
        ),
        methods: "get",
      }).then(({ data }) => {
        // console.log("评估表数据：",data);
        if (data && data.code === 40000) {
          this.dataForm = data.instance;
          this.evaluateDate = this.dataForm[0].closeDate.split(" ")[0];
        }
      });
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
.tg {
  border-collapse: collapse;
  border-spacing: 0;
  width: 99%;
}
.tg td {
  border-color: black;
  border-style: solid;
  border-width: 1px;
  font-family: Arial, sans-serif;
  font-size: 13px;
  overflow: hidden;
  padding: 23px 0px;
  word-break: normal;
}
.tg th {
  border-color: black;
  border-style: solid;
  border-width: 1px;
  font-family: Arial, sans-serif;
  font-size: 13px;
  font-weight: normal;
  overflow: hidden;
  padding: 15px 0px;
  word-break: normal;
}
.tg .tg-baqh {
  text-align: center;
  vertical-align: middle;
}
.tg .tg-baqh2 {
  text-align: right;
  vertical-align: middle;
}
.tg-baqh1 {
  text-align: center;
  vertical-align: middle;
}
.tg .tg-0lax {
  text-align: left;
  vertical-align: middle;
}
.lan {
  float: left;
  /* margin-bottom: 10%; */
  margin-left: 0%;
  margin-top: 1%;
  clear: both;
  width: 70%;
  height: 28px;
}
.lan1 {
  /* float:left ; */
  /* margin-bottom: 10%; */
  margin-left: 10%;
  clear: both;
  width: 80%;
  height: 28px;
}
.se {
  width: 310px;
  height: 25px;
  appearance: none;
  -moz-appearance: none;
  -webkit-appearance: none;
  border: 0;
  font-size: 15px;
  /* 			border: 0;
    display: block; */
}
</style>
