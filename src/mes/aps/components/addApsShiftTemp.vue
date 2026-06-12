
<template>
  <el-dialog
  top="25px"
  :title="isInserting ? '新增':'修改'"
  :close-on-click-modal="false"
  :visible.sync="visible"
  width="1200px"
  append-to-body>
  <el-form :model="dataForm" ref="dataForm"
  @keyup.enter.native="dataFormSubmit()" label-width="80px">
    <el-row>
      <el-col :span="12">
        <el-form-item label="编码" prop="shiftTemplateNo">
          <el-input v-model="dataForm.shiftTemplateNo" placeholder="模板编码"></el-input>
        </el-form-item>
    </el-col>
    <el-col :span="12">
      <el-form-item label="名称" prop="shiftTemplateName">
        <el-input v-model="dataForm.shiftTemplateName" placeholder="模板名称"></el-input>
      </el-form-item>
    </el-col>
    </el-row>
     <el-col :span="24">
      <el-form-item label="描述" prop="describe">
        <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 8}"
              v-model="dataForm.describe" placeholder="描述内容"></el-input>
      </el-form-item>
    </el-col>
    <el-col :span="8">
      <el-form-item label="类型" prop="templateType">
        <el-radio-group v-model="dataForm.templateType">
        <el-radio-button :label="1">日</el-radio-button>
        <el-radio-button :label="0">周</el-radio-button>
        </el-radio-group>
      </el-form-item>
    </el-col>
    <el-col :span="8">
      <el-form-item label="状态" prop="states">
      <el-radio-group v-model="dataForm.states">
      <el-radio-button :label="'0'" :key="0">禁用</el-radio-button>
      <el-radio-button :label="'1'" :key="1">启用</el-radio-button>
      </el-radio-group>
      </el-form-item>
    </el-col>
    <el-col :span="8">
      <el-form-item label="优先级" prop="priority">
        <el-input v-model="dataForm.priority" placeholder="优先级"></el-input>
      </el-form-item>
    </el-col>
    </el-row>
</el-form>
<span slot="footer" class="dialog-footer">
<el-button @click="visible = false">取消</el-button>
<el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
</span>
  <div class="byted-weektime" @mousedown="dian" @mousemove="yi" @mouseup="li">
    <div class="calendar">
      <table class="calendar-table" style="width:1100px">
        <thead class="calendar-head">
          <tr>
            <template>
              <th rowspan="6" class="week-td" v-if="isShow==0">星期/时间</th>
              <th rowspan="6" class="week-td" v-else>时间</th>
            </template>
            <!-- <th rowspan="6" class="week-td">星期/时间</th> -->
            <th colspan="24">00:00 - 12:00</th>
            <th colspan="24">12:00 - 24:00</th>
          </tr>
          <tr>
            <td colspan="2" v-for="(item,index) in tableHeader" :key="index">{{item}}</td>
          </tr>
        </thead>
        <tbody id="tableBody">
          <div
            id="kuang"
            :style="{width:kuangObj.width+'px',height:kuangObj.height+'px',top:kuangObj.top+'px',left:kuangObj.left+'px',bottom:kuangObj.bottom+'px',right:kuangObj.right+'px'}"
          ></div>
          <tr>
            <template>
              <td v-if="dataForm.templateType==0">星期一</td>
              <td v-else>时间区间</td>
            </template>
            <td
              @mousedown.prevent="handleMouseDown(i,0)"
              @mouseup.prevent="handleMouseUp(i,0)"
              class="calendar-atom-time"
              :class="item.class"
              v-for="(item,i) in rowUnit[0]"
              :key="i"
            ></td>
          </tr>
          <tr v-show="dataForm.templateType==0">
            <td>星期二</td>
            <td
              @mousedown.prevent="handleMouseDown(i,1)"
              @mouseup.prevent="handleMouseUp(i,1)"
              class="calendar-atom-time"
              :class="item.class"
              v-for="(item,i) in rowUnit[1]"
              :key="i"
            ></td>
          </tr>
          <tr v-show="dataForm.templateType==0">
            <td>星期三</td>
            <td
              @mousedown.prevent="handleMouseDown(i,2)"
              @mouseup.prevent="handleMouseUp(i,2)"
              class="calendar-atom-time"
              :class="item.class"
              v-for="(item,i) in rowUnit[2]"
              :key="i"
            ></td>
          </tr>
          <tr v-show="dataForm.templateType==0">
            <td>星期四</td>
            <td
              @mousedown.prevent="handleMouseDown(i,3)"
              @mouseup.prevent="handleMouseUp(i,3)"
              class="calendar-atom-time"
              :class="item.class"
              v-for="(item,i) in rowUnit[3]"
              :key="i"
            ></td>
          </tr>
          <tr v-show="dataForm.templateType==0">
            <td>星期五</td>
            <td
              @mousedown.prevent="handleMouseDown(i,4)"
              @mouseup.prevent="handleMouseUp(i,4)"
              class="calendar-atom-time"
              :class="item.class"
              v-for="(item,i) in rowUnit[4]"
              :key="i"
            ></td>
          </tr>
          <tr v-show="dataForm.templateType==0">
            <td>星期六</td>
            <td
              @mousedown.prevent="handleMouseDown(i,5)"
              @mouseup.prevent="handleMouseUp(i,5)"
              class="calendar-atom-time"
              :class="item.class"
              v-for="(item,i) in rowUnit[5]"
              :key="i"
            ></td>
          </tr>
          <tr v-show="dataForm.templateType==0">
            <td>星期日</td>
            <td
              @mousedown.prevent="handleMouseDown(i,6)"
              @mouseup.prevent="handleMouseUp(i,6)"
              class="calendar-atom-time"
              :class="item.class"
              v-for="(item,i) in rowUnit[6]"
              :key="i"
            ></td>
          </tr>

          <tr>
            <td colspan="49" class="td-table-tip">
              <div class="clearfix">
                <span class="pull-left tip-text">时间段显示：</span>
                <!-- <a @click="formatValue" class="pull-left">设置</a> -->
                <a @click="clear" class="pull-right">清空</a>
              </div>
            </td>
          </tr>
          <tr>
            <td colspan="49" class="timeContent">
              <div v-for="(item,index) in timeStr" :key="index" v-show="item.length">
                <span>{{weekDate[index+1]}}:</span>
                <strong>
                  <span>{{item}}</span>
                </strong>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- 鼠标的画框的效果 -->
    <div
      id="container"
      v-bind:style="{backgroundColor:back,
            height:h+'px',
            width:w+'px',
            position:'absolute',
            left:left+'px',
            top:top+'px',
            opacity:0.2,
            border:len+'px dashed #000',
            zIndex:-1}"
    ></div>
  </div>
</el-dialog>
</template>

<script>
export default {
  name: "timeSelect",
  data() {
    return {
      dataForm: {
        id: '',
        shiftTemplateName: '',
        shiftTemplateNo: '',
        priority: '',
        templateType: '1',
        states: '1',
        remark: '',
        createUserName: '',
        createTime: '',
        describe: '',
      },
      // obj:{
      //   timeStr:'',
      //   offerList:'',
      // },
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      remark:'',
      tableHeader: [
        "00",
        "01",
        "02",
        "03",
        "04",
        "05",
        "06",
        "07",
        "08",
        "09",
        "10",
        "11",
        "12",
        "13",
        "14",
        "15",
        "16",
        "17",
        "18",
        "19",
        "20",
        "21",
        "22",
        "23"
      ],
      weekDate: {
        "1": "星期一",
        "2": "星期二",
        "3": "星期三",
        "4": "星期四",
        "5": "星期五",
        "6": "星期六",
        "7": "星期日"
      },
      offerList: [],
      rowUnit: [], //每一个单元格
      timeContent: [], //选中的时间段原始数据
      timeSection: [], //时间段，可以返回给后台的数据
      timeStr: [], //时间段，前端显示的数据
      beginDay: 0,
      beginTime: 0,
      downEvent: false,
      tableChanged:false,
      kuangObj: {
        width: 0,
        height: 0,
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        oldLeft: 0,
        oldTop: 0,
        flag: false
      },
      py: "",
      px: "",
      back: "#31676f",
      h: "",
      w: "",
      top: "",
      left: "",
      len: 0,
    };
  },
  created() {
    // this.init();
  },
  mounted() {},
  methods: {
    init(id) {
      this.isInserting = id === '' || id === undefined
      this.dataForm.id = id
      this.visible = true
      for (let i = 0; i < 7; i++) {
        let arr = [];
        for (let j = 0; j < 48; j++) {
          arr.push({ class: null, timeData: j });
        }
        this.rowUnit.push(arr);
        this.timeContent.push({ arr: [] });
        this.timeSection.push([]);
        this.timeStr.push("");
      }
      this.clear();
            // 新增
        if (this.isInserting) {
        this.dataForm.shiftTemplateName = ''
        this.dataForm.shiftTemplateNo = this.formatData(Date.now()) 
        this.dataForm.priority = ''
        this.dataForm.templateType = ''
        this.dataForm.states = ''
        this.dataForm.remark = ''
        this.dataForm.createUserName = ''
        this.dataForm.createTime = ''
        this.dataForm.describe = ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/apsShiftTemplate/' + this.dataForm.id),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.offerList=[]
            this.dataForm.shiftTemplateName = data.instance.shiftTemplateName
            this.dataForm.shiftTemplateNo = data.instance.shiftTemplateNo
            this.dataForm.priority = data.instance.priority
            this.dataForm.templateType = data.instance.templateType
            this.dataForm.states = data.instance.states
            this.dataForm.remark = data.instance.remark;
            this.dataForm.createUserName = data.instance.createUserName;
            this.dataForm.createTime = data.instance.createTime;
            this.dataForm.describe = data.instance.describe;
            this.offerList = data.list;
            this.setEcho1();
          }
        })
      }
    },
    formatData(value) {
      if (value != null && value != "") {
        var dt = new Date(value);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        var hh = dt.getHours();
        var mm = dt.getMinutes();
        var ss = dt.getSeconds();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return "TEMP"+y + "" + m + "" + d + "" + hh + "" + mm + "" + ss;
      }
    },
    setEcho1(){
      this.timeStr.length = 0;
      for (let i = 0; i < 7; i++) {
        this.timeStr.push("");
      }
      for(let y = 0; y < this.offerList.length; y++) {
            this.setEcho(this.offerList[y].rowIndex,this.offerList[y].startIndex,this.offerList[y].endIndex);
            this.timeStr[this.offerList[y].rowIndex]=this.timeStr[this.offerList[y].rowIndex]+' '+this.offerList[y].during;
          }
    },
    formatValue() {
      var objArr=[]
      var date1=this.timeStr;
      for (let i = 0; i < date1.length; i++) {
        if(date1[i]!=""){
        let str = date1[i].split(",")
        for (let j = 0; j < str.length; j++){
          let froStr = str[j].replaceAll(':30', '.5').replaceAll(':00', '.0').replaceAll(' ', ''),
          setStr = [...froStr.split('~')],
              start = Number(setStr[0]) * 2,  // 这里是根据作者的点位找了一下规律
              end = Number(setStr[1])* 2 - 1;
              var obj = new Object();
              obj.rowIndex = i;
              obj.startIndex = start;
              obj.endIndex = end;
              obj.during=str[j].replaceAll(' ', '')
              objArr.push(obj);
        }}
      }
      return JSON.stringify(objArr);
    },
    handleMouseDown(i, day) {
      this.downEvent = true; //按下时鼠标不在范围内则不算
      this.beginDay = day;
      this.beginTime = i;
    },
    dian(event) {
      // console.log(event);
      this.px = event.pageX; //获取x坐标
      this.py = event.pageY;
    },
    yi(event) {
      if (this.px == "" || this.py == "") {
        return;
      }
      var px1 = this.px;
      var px2 = this.py;
      this.left = event.pageX;
      this.top = event.pageY;
      this.h = this.top - this.py;
      this.w = this.left - this.px;
      var hc = -this.h;
      var wc = -this.w;
      this.len = 1;
      this.back = "#31676f";
      if (this.h < 0 && this.w >= 0) {
        // console.log(1);
        this.h = hc;
        this.left = px1;
      } else if (this.h >= 0 && this.w < 0) {
        // console.log(2);
        this.w = wc;
        this.top = px2;
      } else if (this.h < 0 && this.w < 0) {
        // console.log(3);
        this.h = hc;
        this.w = wc;
      } else {
        // console.log(4);
        this.left = this.px;
        this.top = this.py;
      }
      if (this.w < 0) {
        this.w = 0 - this.w;
      }
      if (this.h < 0) {
        this.h = 0 - this.h;
      }
    },
    li() {
      this.px = "";
      this.py = "";
      this.h = "";
      this.w = "";
      this.top = "";
      this.left = "";
      this.len = 0;
      this.back = "";
    },
    handleMouseUp(i, day) {
      let _this = this;
      let begin = this.beginTime;
      let start = begin <= i ? begin : i; //x轴 起点
      let length = Math.abs(begin - i);
      let end = start + length; //x轴 终点

      let dayStart = this.beginDay <= day ? this.beginDay : day; //y轴 起点
      let dayLength = Math.abs(this.beginDay - day);
      let dayEnd = dayStart + dayLength; //y轴 终点

      //当框选范围内所有块都是选中状态时,执行反选
      function isAdd() {
        for (let x = dayStart; x < dayEnd + 1; x++) {
          for (let y = start; y < end + 1; y++) {
            if (_this.rowUnit[x][y].class == null) return true;
          }
        }
        return false;
      }
      //当点击事件是在table内才触发选取数据操作
      if (this.downEvent) {
        this.tableChanged= true;
        //选时间段
        if (isAdd()) {
          //没选中的全都选上
          for (let x = dayStart; x < dayEnd + 1; x++) {
            for (let y = start; y < end + 1; y++) {
              if (this.rowUnit[x][y].class == null) {
                this.rowUnit[x][y].class = "ui-selected";
                this.timeContent[x].arr.push(this.rowUnit[x][y].timeData);
              }
            }
          }
        } else {
          //反选
          for (let x = dayStart; x < dayEnd + 1; x++) {
            for (let y = start; y < end + 1; y++) {
              if (this.rowUnit[x][y].class == "ui-selected") {
                this.rowUnit[x][y].class = null;
                var c = this.rowUnit[x][y].timeData;
                var kong = "";
                for (let i = 0; i < this.timeContent[x].arr.length; i++) {
                  if (c == this.timeContent[x].arr[i]) {
                    kong = i;
                  }
                }
                console.log(kong);
                this.timeContent[x].arr.splice(kong, 1);
              }
            }
          }
        }
        //过滤时间段,将临近的时间段合并
        this.filterTime(dayStart, dayEnd);
      }
      this.downEvent = false;
    },
    filterTime(start, end) {
      //选中的x,y坐标信息 x:0-47  y:0-6
      function sortCut(arr) {
        //提取连续的数字
        var result = [];
        arr.forEach(function(v, i) {
          var temp = result[result.length - 1];
          if (!i) {
            result.push([v]);
          } else if (v % 1 === 0 && v - temp[temp.length - 1] == 1) {
            temp.push(v);
          } else {
            result.push([v]);
          }
        });
        return result;
      }
      function toStr(num) {
        if (Number.isInteger(num)) {
          let str = num < 10 ? "0" + num : num.toString();
          return str + ":00";
        } else {
          let str =
            Math.floor(num) < 10
              ? "0" + Math.floor(num)
              : Math.floor(num).toString();
          return str + ":30";
        }
      }
      function timeToStr(arr) {
        //把数组转成方便人看到字符串
        let str = "";
        arr.forEach((arr, index) => {
          let str1 = "";
          if (index == 0) {
            str1 = toStr(arr[0]) + "~" + toStr(arr[1]);
          } else {
            str1 = " , " + toStr(arr[0]) + "~" + toStr(arr[1]);
          }
          str += str1;
        });

        return str;
      }
      //排序,分割成
      for (let i = start; i < end + 1; i++) {
        let arr1 = sortCut(this.timeContent[i].arr.sort((a, b) => a - b));
        let arr2 = [];
        arr1.forEach(arr => {
          //转成带小数点的时间段,以及供前端显示的字符串
          let arr3 = [];
          arr3.push(arr[0] / 2);
          arr3.push(arr[arr.length - 1] / 2 + 0.5);
          arr2.push(arr3);
        });
        this.timeStr[i] = timeToStr(arr2);
        this.timeSection[i] = arr2;
      }
      console.log("timeSection:"+this.timeSection)
    },
    clear() {
      this.rowUnit.forEach(item => {
        item.forEach(item1 => {
          item1.class = null;
        });
      });
      this.timeContent.forEach(item => {
        item.arr = [];
      });
      this.timeSection.forEach(item => {
        //赋值成空数组[]出问题
        item.length = 0;
      });
      //遍历赋值成'',不管用
      this.timeStr.length = 0;
      for (let i = 0; i < 7; i++) {
        this.timeStr.push("");
      }
      //this.initState = true
    },
    //  格式化时间  我这里后台存的是时间 如果直接是点位就不需要转化  直接下面方法回显就可以
    formatDay(data) {
      let date1=['8:30-9:30,10:00-12:00','12:30-13:30,15:00-16:00','12:30-13:30,15:00-16:00','12:30-13:30,15:00-16:00'];
      // data1.forEach((item,index) => {
      //   let str = item.split(",")
      //   str.forEach(item => {
      //     let froStr = item.replaceAll(':30', '.5').replaceAll(':00', '.0'),
      //         setStr = [...froStr.split('-')],
      //         start = Number(setStr[0]) * 2,  // 这里是根据作者的点位找了一下规律
      //         end = Number(setStr[1])* 2 - 1;
      //     this.setEcho(index, start, end);
      //   })
      // })
      for (let i = 0; i < date1.length; i++) {
        let str = date1[i].split(",")
        for (let j = 0; j < str.length; j++){
          let froStr = str[j].replaceAll(':30', '.5').replaceAll(':00', '.0'),
          setStr = [...froStr.split('-')],
              start = Number(setStr[0]) * 2,  // 这里是根据作者的点位找了一下规律
              end = Number(setStr[1])* 2 - 1;
              this.setEcho(i, start, end);
        }
      }
    },
 
    // 数据回显   结合上面作者的代码回显修改都是没问题的
    setEcho(day, start, end) {
      let _this = this;
      for (let y = start; y < end + 1; y++) {
        if (_this.rowUnit[day][y].class == null) {
          _this.rowUnit[day][y].class = "ui-selected";
          _this.timeContent[day].arr.push(_this.rowUnit[day][y].timeData);
        }
      }
    },
        // 表单提交
      dataFormSubmit() {
      this.isSubmitDisable = true
      if(this.tableChanged){
        this.remark=this.formatValue()
      }
      // this.obj.timeStr=JSON.stringify(this.timeStr)
      // this.obj.offerList=JSON.stringify(this.offerList)
      this.appHttp({
            url: this.appHttp.adornAppUrl('/apsShiftTemplate'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id || undefined,
              'shiftTemplateName': this.dataForm.shiftTemplateName,
              'shiftTemplateNo': this.dataForm.shiftTemplateNo,
              'priority': this.dataForm.priority,
              'templateType': this.dataForm.templateType,
              'states': this.dataForm.states,
              'remark': this.remark,
              'describe': this.describe,
            })
          }).then(({data}) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: data.msg,
                type: 'success',
                duration: 1500
              });
              this.visible = false;
              this.$emit('refreshDataList')
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg)
            }
          })
      setTimeout(() => {
        this.isSubmitDisable = false
      }, 500)
    }
  }
};
</script>

<style scoped>
.byted-weektime .calendar {
  -webkit-user-select: none;
  position: relative;
  display: inline-block;
}
#tableBody {
  /* position: relative; */
}
/*.byted-weektime .calendar .schedule{background:#2F88FF;width:0;height:0;position:fixed;display:none;top:0;left:0;pointer-events:none;-webkit-transition:all 400ms ease;-moz-transition:all 400ms ease;-ms-transition:all 400ms ease;transition:all 400ms ease}*/
.byted-weektime .calendar .calendar-table {
  border-collapse: collapse;
  border-radius: 4px;
}
.byted-weektime .calendar .calendar-table tr .calendar-atom-time:hover {
  background: #ccc;
}
.byted-weektime .calendar .calendar-table tr .ui-selected {
  background: #2f88ff;
}
.byted-weektime .calendar .calendar-table tr .ui-selected:hover {
  background: #2f88ff;
}
.byted-weektime .calendar .calendar-table tr,
.byted-weektime .calendar .calendar-table td,
.byted-weektime .calendar .calendar-table th {
  border: 1px solid #ccc;
  font-size: 12px;
  text-align: center;

  line-height: 1.8em;
  -webkit-transition: background 200ms ease;
  -moz-transition: background 200ms ease;
  -ms-transition: background 200ms ease;
  transition: background 200ms ease;
}
.byted-weektime .calendar .calendar-table tbody tr {
  height: 30px;
}
.byted-weektime .calendar .calendar-table tbody tr td:first-child {
  background: #f8f9fa;
}
.byted-weektime .calendar .calendar-table thead th,
.byted-weektime .calendar .calendar-table thead td {
  background: #f8f9fa;
}
.byted-weektime .calendar .calendar-table .td-table-tip {
  line-height: 2.4em;
  padding: 0 12px 0 19px;
  background: #fff !important;
}
.byted-weektime .calendar .calendar-table .td-table-tip .clearfix {
  height: 46px;
  line-height: 46px;
}
.byted-weektime .calendar .calendar-table .td-table-tip .pull-left {
  font-size: 14px;
  color: #333333;
}
.byted-weektime .week-td {
  width: 75px;
  padding: 20px 0;
}
.byted-weektime a {
  cursor: pointer;
  color: #2f88ff;
  font-size: 14px;
}
#kuang {
  position: absolute;
  background-color: blue;
  opacity: 0.3;
}
</style>



