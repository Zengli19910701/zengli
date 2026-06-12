<template>
  <article>
    <div>
      <!-- 弹窗,修改日期信息-->
      <setDayinfo ref="setDayinfo" @refreshDataList="getDataList"></setDayinfo>
      <!-- 编辑工作日 -->
      <calendarDrawer ref="calendarDrawer" @refreshDataList="getDataList" :holidays="holidays"></calendarDrawer>

      <!-- 日历区域 -->
      <el-card>
        <div class="Calendarselect">
          <el-date-picker v-model="value" size="mini"  type="month"  style="width:150px"/>
          <button type="button" class="el-button el-button--plain el-button--mini" style="left:40px;position: relative;" @click="infoOnClick()">
            <span>编辑工作日</span>
          </button>
        </div>
        <!-- el-calendar通过dateCell的scope-slot来定义日历单元格中显示的内容。在scope-slot可以获取date（当前单元格的日期），data（包括type，isSelected，day属性）。 -->
        <el-calendar  v-model="value" :first-day-of-week="1" >
          <template slot="dateCell" slot-scope="{data}">
            <div slot="reference" class="div-Calendar" :class="data.isSelected ? 'is-selected' : ''" >
              <!-- 日历块里的日期显示 -->
              {{ data.day.split('-').slice(2).join('-') }}
              
              <!-- 设置日期信息 -->
              <div v-for="item in holidays" :key="item.id" @click="setDayinfo(item.id)" class="holidays">
                <div v-if="item.day == data.day" >
                  <!-- 休假信息 -->
                  <div v-if="item.state =='0'" :class="data.type == 'current-month' ? 'is-holidays' : 'holidays'">
                    <div>休假</div>
                  </div>
                  <div v-else>
                    <div>上班</div>
                  </div>
                  <!-- 值班信息 -->
                  <div v-if="data.type == 'current-month'" class="description">
                    <el-tag v-if="item.workstaff == '0'" type="primary" effect="dark" style="width:100%;text-align: center;">普通</el-tag>
                    <el-tag v-if="item.workstaff == '1'" type="primary" effect="dark" style="width:100%;text-align: center;">早班</el-tag>
                    <el-tag v-if="item.workstaff == '2'" type="primary" effect="dark" style="width:100%;text-align: center;">中班</el-tag>
                    <el-tag v-if="item.workstaff == '3'" type="primary" effect="dark" style="width:100%;text-align: center;">晚班</el-tag>
                  </div>
                  <div v-else class="description">
                    <el-tag v-if="item.workstaff == '0'" type="info" effect="dark" style="width:100%;text-align: center;">普通</el-tag>
                    <el-tag v-if="item.workstaff == '1'" type="info" effect="dark" style="width:100%;text-align: center;">早班</el-tag>
                    <el-tag v-if="item.workstaff == '2'" type="info" effect="dark" style="width:100%;text-align: center;">中班</el-tag>
                    <el-tag v-if="item.workstaff == '3'" type="info" effect="dark" style="width:100%;text-align: center;">晚班</el-tag>
                  </div>
                </div>
              </div>

                
                
            </div>
            
          </template>
        </el-calendar>
      </el-card>
      
      
    </div>
  </article>
</template>
​
<script>
import { remove } from 'xe-utils'
import setDayinfo from '../components/setDayinfo'
import calendarDrawer from '../components/Calendar-drawer.vue'

export default {
  name: 'davCalendar',
  data() {
    return {
      value: new Date(),
      holidays: [],
    }
  },
  components: {
    setDayinfo,
    calendarDrawer
  },
  created:function() {
    this.$nextTick(() => {
      // 点击上一年
      let reduceYear = document.querySelector(".el-calendar__button-group .el-button-group>button:nth-child(4)")
      reduceYear.addEventListener("click", () => {
        let d = new Date(this.value)
        this.value = d.getFullYear() - 1 + "-" + this.handleTime(d.getMonth()+1)
        // this.$notify.info({
        //   title:"上一年",
        //   message:"上一年：" + this.value,
        //   position:"top-left"
        // })
      })
      // 点击下一年
      let addYear = document.querySelector(".el-calendar__button-group .el-button-group>button:nth-child(5)")
      addYear.addEventListener("click", () => {
        let d = new Date(this.value)
        this.value = d.getFullYear() + 1 + "-" + this.handleTime(d.getMonth()+1)
      })
      //日历样式修改
      this.$el.querySelector("div.el-calendar__title").remove();
      
      this.getDataList()
    });
  },
  mounted: function() {
    // 获取元素
    let setBtn = document.querySelector(".el-calendar__button-group .el-button-group>button:nth-child(3)")
    // 获取button的父节点
    let parent = setBtn.parentNode
    // 创建button元素
    let button = document.createElement("button")
    button.type = 'button' //类型
    button.textContent = '上一年' //文本
    button.className ='el-button el-button--plain el-button--mini' //calendar默认按钮样式
    // button.onclick = function(){//触发事件
    //   reduceYear()
    // }
    parent.appendChild(button) //添加按钮
    // function reduceYear() {//事件内容
    //   console.log("点击上一年");
    // }

    let setBtn1 = document.querySelector(".el-calendar__button-group .el-button-group>button:nth-child(4)")
    let parent1 = setBtn1.parentNode
    let button1 = document.createElement("button")
    button1.type = 'button'
    button1.textContent = '下一年'
    button1.className ='el-button el-button--plain el-button--mini'
    parent1.appendChild(button1)
  },
  methods:{
    //处理时间
    handleTime(s) {
      return s<10?"0"+s :s;
    },
    // 编辑工作日
    infoOnClick() {
      var years =new Date(this.value).getFullYear().toString()
      this.$refs.calendarDrawer.init(years)
    },
    // 编辑日期信息
    setDayinfo(id) {
      this.$refs.setDayinfo.init(id)
    },
    // 获取节假日信息
    getDataList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/BasCalendar'),
        method: 'get',
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.holidays = data.page
        } else {
          this.holidays = []
        }
      })

      
    },
  }
}

</script>

<style  scoped>
.Calendarselect{
  top: 40px;
  left: 33px;
  position: relative;
  text-align: center;
}
.div-Calendar{
  position:relative;

  height: 100%;
  /* text-align: center; */
  font-size: 14px;
  line-height: 20px;
}
.is-selected {
  background-color: #aad3ff;
  color: #007bff;
  /* background-color: #2482e7;
  color: #ffffff; */
}
.is-holidays{
  color: #f83535;
  text-align: right;
}
.holidays{
  text-align: right;
}

.description{
  width: 100%;
  position:absolute;
  bottom: 0px;
}

</style>


<style>

.el-calendar-table .el-calendar-day {
    padding: 0;
    height: 100px;
}
.el-calendar-table thead th:before{
  content: '周';
}

/* .el-button-group>.el-button:nth-child(4):before {
  content: 'w11';
  
} */
/* .el-button-group>.el-button:nth-child(5):before {
  content: 'w1166';
  
} */
/* .el-button-group>.el-button:first-child:before {
  content: '<';
}
.el-button-group>.el-button:last-child:before {
  content: '>';
}
.el-button-group>.el-button:first-child span, .el-button-group>.el-button:last-child span {
  display: none;
} */

</style>
