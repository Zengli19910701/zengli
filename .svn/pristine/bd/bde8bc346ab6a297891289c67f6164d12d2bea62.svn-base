<template>
  <article>
    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
    <!-- 弹窗，新增/修改-->
    <!-- <technology-edit ref="technologyEdit"></technology-edit>
    <OrderSplit ref="OrderSplit" @refreshDataList="getDataList"></OrderSplit>
    <version-bind ref="versionBind" @refreshDataList="getDataList"></version-bind>
    <enclosure-manage ref="enclosureManage"></enclosure-manage> -->
    <!-- <split-complex-page> -->
      <single-page>
      <div slot="header">
        <vxe-toolbar custom print export>
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12" class="text-align-left">
                <el-col>
                  <el-input
                      placeholder="输入模板编号/模板名称进行搜索"
                      size="small"
                      v-model.trim="search"
                      clearable
                      style="margin-right: 10px;">
                    <el-button slot="append"
                               icon="el-icon-search" @click="getDataList"></el-button>
                  </el-input>
                  <!-- <el-button-group>
                    <el-tooltip class="item" content="重置刷新" placement="top-start"
                                effect="light">
                      <el-button class="reset-btn"
                                 type="media"
                                 size="small"
                                 icon="el-icon-refresh"
                                 @click="refresh()">
                      </el-button>
                    </el-tooltip>
                  </el-button-group> -->
                </el-col>
              </el-col>
            </el-row>
          </template>
          <template v-slot:tools>
            <vxe-button title="新增" type="submit" :circle="true"
                        @click="addOrUpdateHandle()"
                        style="text-align: right;margin-right: 12px"
                        icon="vxe-icon--plus"></vxe-button>
            <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete"-->
            <!--                            @click="deleteHandle(false)"-->
            <!--                            :disabled="dataListSelectionsId.length <= 0"-->
            <!--                            style="margin-right: 12px"></vxe-button>-->
          </template>
        </vxe-toolbar>
      </div>
      <div slot="body">
        <vxe-table
            size="small"
            show-overflow
            export-config
            show-header-overflow
            highlight-current-row
            highlight-current-column
            resizable
            row-key
            :cell-class-name="cellClassName"
            :height="upTableHeight"
            :loading="dataListLoading"
            @current-change="rowClickHandle"
            @checkbox-change="selectionChangeHandle"
            @checkbox-all="selectionChangeHandle"
            :data="dataList">
          <!--              <vxe-table-column-->
          <!--                  type="checkbox"-->
          <!--                  header-align="center"-->
          <!--                  align="center"-->
          <!--                  width="50">-->
          <!--              </vxe-table-column>-->
          <vxe-table-column
              type="seq"
              align="center"
              width="60">
          </vxe-table-column>
          <vxe-table-column
              field="id"
              v-if="false">
          </vxe-table-column>
          <vxe-table-column
              field="shiftTemplateName"
              align="center"
              title="模板名称"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              field="shiftTemplateNo"
              align="center"
              title="模板编码"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              field="priority"
              align="center"
              title="优先级">
          </vxe-table-column>
          <vxe-table-column
             field="templateType"
             align="center"
             title="类型">
          <template slot-scope="scope">
          <el-tag v-if="scope.row.templateType===0" effect="dark" size="small">周</el-tag>
          <el-tag v-else-if="scope.row.templateType===1" effect="dark" size="small">日</el-tag>
          </template>
          </vxe-table-column>
          <vxe-table-column
              field="states"
              align="center"
              title="状态">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.states==='1'" size="small">启用</el-tag>
            <el-tag v-else-if="scope.row.states==='0'" size="small" type="danger">禁用</el-tag>
          </template>
          </vxe-table-column>
          <vxe-table-column
              field="createUserName"
              align="center"
              title="创建人">
          </vxe-table-column>
          <vxe-table-column
              field="createTime"
              align="center"
              title="创建时间">
          </vxe-table-column>
          <vxe-table-column
              field="describe"
              align="center"
              title="描述"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="150"
          title="操作">
        <template slot-scope="scope">
          <el-button
              size="mini"
              type="text"
              title="修改"
              @click="addOrUpdateHandle(scope.row.id)">修改
          </el-button>
          <el-button
              size="mini"
              type="text"
              title="删除"
              @click="deleteHandle(scope.row.id)">删除
          </el-button>
        </template>
      </vxe-table-column>
        </vxe-table>
        <vxe-pager
            perfect
            size="small"
            :current-page="current"
            :page-size="size"
            :total="total"
            :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
            @page-change="currentChangeHandle"
        ></vxe-pager>

        <el-tabs type="border-card" v-model="tab1" style="max-height: 800px">
          <div class="byted-weektime">
            <!-- <div class="byted-weektime" @mousedown="dian" @mousemove="yi" @mouseup="li"> -->
            <div class="calendar">
              <table class="calendar-table" style="width:1400px">
                <thead class="calendar-head">
                  <tr>
                    <template>
                    <th rowspan="6" class="week-td" v-if="isShow==0">星期/时间</th>
                    <th rowspan="6" class="week-td" v-else>时间</th>
                    </template>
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
                    <td v-if="isShow==0">星期一</td>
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
                  <tr v-show="isShow==0">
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
                  <tr v-show="isShow==0">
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
                  <tr v-show="isShow==0">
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
                  <tr v-show="isShow==0">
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
                  <tr v-show="isShow==0">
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
                  <tr v-show="isShow==0">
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
                        <!-- <a @click="formatValue" class="pull-left">设置</a>
                        <a @click="clear" class="pull-right">清空</a> -->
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
        </el-tabs>
      </div>
    </single-page>  
    <!-- </split-complex-page> -->
  </article>
</template>
​
<script>
// import FileUploader from "@/platform/common/components/uploader/FileUploader"
// import technologyEdit from '../conponents/TechnologyEdit'
// import enclosureManage from '../conponents/EnclosureManage'
import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
import addOrUpdate from '../components/addApsShiftTemp'
// import versionBind from '../conponents/VersionBind'

export default {
  name: 'ErpOrder页面',
  data() {
    return {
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
      rowUnit: [], //每一个单元格
      timeContent: [], //选中的时间段原始数据
      timeSection: [], //时间段，可以返回给后台的数据
      timeStr: [], //时间段，前端显示的数据
      beginDay: 0,
      beginTime: 0,
      downEvent: false,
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
      
      customColors: [
        {color: '#f56c6c', percentage: 20},
        {color: '#e6a23c', percentage: 40},
        {color: '#5cb87a', percentage: 60},
        {color: '#1989fa', percentage: 80},
        {color: '#6f7ad3', percentage: 100}
      ],

      upTableHeight: document.documentElement.clientHeight - 680,
      downTableHeight: 305,
      tab1: "1",
      tab2: '1',
      configurationKey: 'erpOrderEnclosure',
      formId1: '',
      formId2: '',
      formId3: '',
      formId4: '',
      formId5: '',

      scope: '',

      allowUpload: true,
      allowDelete: true,
      allowDownload: true,


      filterText: '',
      defaultProps: {
        label: 'name',
        id: 'id',
        children: 'children'
      },
      isDisabled: false,
      dataList: [],
      offerList: [],
      dataListLoading: false,
      currentOrgGroupId: '',
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      tableData: [],
      firstDataId: '',
      firstDataName: '',
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      search: '',
      isLeaf: '',
      isShow:1
    }
  },
  components: {
    // FileUploader,
    // technologyEdit,
    // addOrUpdate,
    singleSelectionTree,
    addOrUpdate,
    // versionBind,
    // enclosureManage
  },

  watch: {
    filterText(val) {
      this.$refs.selectTree.filter(val)
    },
  },

  created() {
    // this.getTreeData();
    this.getDataList()
    this.init();
  },

  methods: {
    init() {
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
    setEcho(day, start, end) {
      let _this = this;
      for (let y = start; y < end + 1; y++) {
        if (_this.rowUnit[day][y].class == null) {
          _this.rowUnit[day][y].class = "ui-selected";
          _this.timeContent[day].arr.push(_this.rowUnit[day][y].timeData);
        }
      }
    },
    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },
    // 当前页
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    rowClickHandle(val) {
      this.offerList = [];
      this.clear();
      this.appHttp({
          url: this.appHttp.adornAppUrl(`/apsShiftTemplate/findShiftTemplateInfo/` + val.row.id),
          methods: 'get'
        }).then(({data}) => {
        if (data && data.code === 40000) {
          this.offerList = data.list;
          this.isShow=val.row.templateType;
          this.setEcho1();
          // this.dataList1 = data.nodeList;}
        }
      })
    },
    setEcho1(){
      for(let y = 0; y < this.offerList.length; y++) {
            this.setEcho(this.offerList[y].rowIndex,this.offerList[y].startIndex,this.offerList[y].endIndex);
            this.timeStr[this.offerList[y].rowIndex]=this.timeStr[this.offerList[y].rowIndex]+'  '+this.offerList[y].during;
          }
    },
    refresh() {
      this.search = ''
      this.getDataList()
    },
    getSelectedDataId(val) {
      this.firstDataId = val
      this.getDataList()
    },

    getSelectedDataName() {

    },

    getSelectedDataIsLeaf(val) {
      this.isLeaf = val;
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id)
        this.dataListSelectionsName.push(val.records[i].processName)
      }
    },

    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/apsShiftTemplate'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'firstDataId': this.firstDataId,
          'search': this.search,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records
            this.total = data.page.total
          } else {
            this.dataList = []
            this.total = 0
          }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })
    },
    addOrUpdateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id)
      })
    },

    deleteHandle(id) {
      this.$confirm('p', '提示', {
        message: `
                <p style="word-wrap:break-word">
                您确定要进行删除操作?
                </p>
            `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/apsShiftTemplate'),
          method: 'delete',
          data: this.appHttp.adornParams(id)
        }).then(result => {
          let data = result.data
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message({
              message: '操作成功',
              type: 'success',
              //duration: 1500,
              onClose: () => {
              }
            })
            this.getDataList()
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {

      })
    },

    cellClassName({row, rowIndex, column, columnIndex}) {


    },
  }
}
</script>
<style scoped>
.col-red {
  color: red;
  /*background-color: #ec8e00;*/
  font-family: iconfont
}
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
  width: 120px;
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