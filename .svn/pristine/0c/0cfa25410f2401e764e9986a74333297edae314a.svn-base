<template>
  <div>
    <vxe-toolbar ref="toolbarRef" export print custom><!-- :refresh="findList" -->
      <template #buttons>
        <el-upload style="margin-left: 10px;"
          action
          :on-change="onChange"
          :auto-upload="false"
          :show-file-list="false"
          :limit="1"
          :file-list="fileList"
          :headers="headers"
        >
          <vxe-button>导入数据</vxe-button>
        </el-upload>
        <div style="margin-top: -34px;margin-left: 110px;">
          <vxe-button @click="insertEvent">新增</vxe-button>
          <vxe-button @click="$refs.tableRef.setAllTreeExpand(true)">展开所有</vxe-button>
          <vxe-button @click="$refs.tableRef.clearTreeExpand()">关闭所有</vxe-button>
          <vxe-button @click="printEvent1">打印表格(请在关闭所有后使用)</vxe-button>
          <vxe-button @click="setData" v-show="!iscz">保存数据</vxe-button>
        </div>
      </template>
    </vxe-toolbar>
    
 
    <table
      ref="top1"
      border="1"
      style="text-align: center;"
      cellpadding="1"
      cellspacing="0"
      width="100%"
      height="50px"
    >
      <tr>
        <th>资料编号</th>
        <th><input v-model="mainData.zlbh" placeholder="资料编号" style="width: 100%;"></th>
        <th>第 ？ 页</th>
        <th>共？页</th>
      </tr>
      <tr>
        <th>零件编号</th>
        <th><input v-model="mainData.ljbh" placeholder="零件编号" style="width: 100%;"></th>
        <th>工程编号</th>
        <th><input v-model="mainData.gcbh" placeholder="工程编号" style="width: 100%;"></th>
      </tr>
      <tr>
        <th>零件图号</th>
        <th><input v-model="mainData.ljth" placeholder="零件图号" style="width: 100%;"></th>
        <th>材料牌号</th>
        <th><input v-model="mainData.clph" placeholder="材料牌号" style="width: 100%;"></th>
      </tr>
      <tr>
        <th>零件名称</th>
        <th><input v-model="mainData.ljmc" placeholder="零件名称" style="width: 100%;"></th>
        <th>炉批号</th>
        <th><input v-model="mainData.lph" placeholder="炉批号" style="width: 100%;"></th>
      </tr>
      <tr>
        <th>工序号/工序名称</th>
        <th><input v-model="mainData.gxh" placeholder="工序号/工序名称" style="width: 100%;"></th>
        <th>版本号</th>
        <th><input v-model="mainData.bbh" placeholder="版本号" style="width: 100%;"></th>
      </tr>
    </table>
    <br/>
    <table
      ref="top2"
      border="1"
      style="text-align: center;"
      cellpadding="1"
      cellspacing="0"
      width="100%"
      height="50px"
    >
      <tr>
        <th colspan="11">质检量具</th>
        <th colspan="12">专检量具</th>
      </tr>
      <tr>
        <th colspan="1">序号</th>
        <th colspan="4">名称</th>
        <th colspan="4">编号</th>
        <th colspan="2">有效期</th>
        <th colspan="2">序号</th>
        <th colspan="2">名称</th>
        <th colspan="6">编号</th>
        <th colspan="2">有效期</th>
      </tr>
      <tr>
        <th colspan="1" style="width: 4%;"><input v-model="mainData.zjxh" placeholder="序号" style="width: 100%;"></th>
        <th colspan="4" style="width: 12%;"><input v-model="mainData.zjmc" placeholder="名称" style="width: 100%;"></th>
        <th colspan="4" style="width: 12%;"><input v-model="mainData.zjbh" placeholder="编号" style="width: 100%;"></th>
        <th colspan="2" style="width: 8%;"><input v-model="mainData.zjyxq" placeholder="有效期" style="width: 100%;"></th>
        <th colspan="2" style="width: 12%;"><input v-model="mainData.zxh" placeholder="序号" style="width: 100%;"></th>
        <th colspan="2" style="width: 12%;"><input v-model="mainData.zmc" placeholder="名称" style="width: 100%;"></th>
        <th colspan="6" style="width: 12%;"><input v-model="mainData.zbh" placeholder="编号" style="width: 100%;"></th>
        <th colspan="2" style="width: 8%;"><input v-model="mainData.zyxq" placeholder="有效期" style="width: 100%;"></th>
      </tr>
    </table>
     

    <vxe-table
      border
      resizable
      show-overflow
      header-align="center"
      ref="tableRef"
      :row-config="{keyField: 'id'}"
      :print-config="{}"
      :export-config="{}"
      :loading="loading"
      :tree-config="{transform: true, rowField: 'jlbmcid', parentField: 'parentId'}"
      :edit-rules="validRules"
      :edit-config="{trigger: 'click', mode: 'row', showStatus: true}"
      :data="tableData">
      <!-- <vxe-column type="checkbox" width="50"></vxe-column> -->
      <vxe-column field="id" title="ID" v-if="false"></vxe-column>
      <vxe-column field="jlbmcid" title="检验记录表格ID" v-if="false"></vxe-column>
      <vxe-column type="seq" title="序号" width="50"></vxe-column>
      <vxe-column field="name" title="检验内容" width="400" tree-node  :edit-render="{}">
        <template #edit="{ row }">
          <vxe-input v-model="row.name" type="text"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="zjrecord" title="自检记录" width="100" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-input v-model="row.zjrecord" type="text"></vxe-input>
        </template>
      </vxe-column>
      <vxe-colgroup title="入库检">
        <vxe-column field="rkljxh" title="量具序号" width="100" :edit-render="{}">
          <template #edit="{ row }">
            <vxe-input v-model="row.rkljxh" type="text"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="rkrecord" title="记录" width="100" :edit-render="{}">
          <template #edit="{ row }">
            <vxe-input v-model="row.rkrecord" type="text"></vxe-input>
          </template>
        </vxe-column>
      </vxe-colgroup>
      <vxe-colgroup title="专检">
        <vxe-column field="zljxh" title="量具序号" width="100" :edit-render="{}">
          <template #edit="{ row }">
            <vxe-input v-model="row.zljxh" type="text"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="zrecord" title="记录" width="100" :edit-render="{}">
          <template #edit="{ row }">
            <vxe-input v-model="row.zrecord" type="text"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="zconclusion" title="结论" width="100" :edit-render="{}">
          <template #edit="{ row }">
            <vxe-input v-model="row.zconclusion" type="text"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="zqz" title="签字/章" width="100" :edit-render="{}">
          <template #edit="{ row }">
            <vxe-input v-model="row.zqz" type="text"></vxe-input>
          </template>
        </vxe-column>
      </vxe-colgroup>
      <vxe-column field="bz" title="备注" width="100" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-input v-model="row.bz" type="text"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column title="操作" width="660">
        <template #default="{ row }">
          <vxe-button type="text" status="primary" @click="insertRow(row, 'current')">当前位置插入节点</vxe-button>
          <!-- <vxe-button type="text" status="primary" @click="insertNextRow(row, 'current')">下一行位置插入新节点</vxe-button> -->
          <vxe-button type="text" status="primary" @click="insertRow(row, 'top')">顶部插入子节点</vxe-button>
          <vxe-button type="text" status="primary" @click="insertRow(row, 'bottom')">尾部插入子节点</vxe-button>
          <vxe-button type="text" status="danger" @click="removeRow(row)">删除节点</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script>
import XEUtils from 'xe-utils'
import VXETable from 'vxe-table'
import input from '../../../../platform/vendor/elementui/input/src/input.vue'
import * as XLSX from "xlsx";

// 打印样式
const printStyle = `
.title {
  text-align: center;
}
.my-list-row {
  display: inline-block;
  width: 100%;
}
.my-list-col {
  float: left;
  width: 25%;
  height: 28px;
  line-height: 28px;
}
.my-top,
.my-bottom {
  font-size: 12px;
}
.my-top {
  margin-bottom: 5px;
}
.my-bottom {
  margin-top: 30px;
  text-align: left;
}
  @media print {
    @page {
      margin-top: 200px; /* 例如，设置 50px 的空白距离 */
    }
    .print-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      text-align: center;
      background-color: #fff;
      padding: 10px;
      border-bottom: 1px solid #ddd;
    }
    // .content-wrapper {
    //   position: fixed;
    //   top: 0;
    //   left: 0;
    //   right: 0;
    //   text-align: center;
    //   background-color: #fff;
    //   padding: 10px;
    //   border-bottom: 1px solid #ddd;
    //   margin-top: 290px; /* 将每页内容下移290px */
    // }
  }
`

export default {
  name: 'InspectionRecord',
  components: { input },
  data () {
    return {
      //message实例容器  用于关闭上一个message
      messageBox: null,
      loading: false,

      //批量导入
      headers: { "Content-Type": "muiltipart/form-data" },
      fileType: ["xls", "xlsx"],
      filename: "",
      fileList: [],
      //操作栏显示
      iscz: true,

      id: "",
      //表格数据
      tableData: [],
      //主表数据
      mainData: {
        billnum:'',//单据编号

        jlbmc:'',//检验记录表名称
        zlbh:'',//资料编号
        ljbh:'',//零件编号
        gcbh:'',// 工程编号
        ljth:'',//零件图号
        clph:'',//材料牌号
        ljmc:'',//零件名称
        lph:'',//炉批号
        gxh:'',//工序号/工序名称
        bbh:'',//版本号
        zjxh:'',//质检序号
        zjmc:'',//质检名称
        zjbh:'',//质检编号
        zjyxq:'',//质检有效期
        zxh:'',//专检序号
        zmc:'',//专检名称
        zbh:'',//专检编号
        zyxq:'',//专检有效期
        ftmc:'',//附图名称
      },

      validRules: {
        name: [
          { required: true, message: '检验内容必须填写' }
        ]
      },
      
    }
  },
  mounted() {
    this.id = this.$route.query.id;
  },
  created () {
    this.$nextTick(() => {
      // 将表格和工具栏进行关联
      const $table = this.$refs.tableRef
      const $toolbar = this.$refs.toolbarRef
      if ($table && $toolbar) {
        $table.connect($toolbar)
      }
    })
    this.findList()
  },
  methods: {
    init(){
      if(typeof this.id == "undefined" || this.id == "") {
        //检验记录表新增
      }else{
        //检验记录表修改
      }
    },
    //获取单据编号
    getBillnum(){
      // 创建一个 Date 对象
      const now = new Date();
      // 获取年份
      const year = now.getFullYear();
      // 获取月份（注意月份是从 0 开始的，所以要加 1）
      const month = now.getMonth() + 1;
      // 获取日期
      const day = now.getDate();
      // 获取小时
      const hours = now.getHours();
      // 获取分钟
      const minutes = now.getMinutes();
      // 获取秒钟
      const seconds = now.getSeconds();

      this.mainData.billnum="MB"+year+'-'+month+'-'+day+'-'+hours+'-'+minutes+'-'+seconds;
      console.log(this.mainData.billnum);
    },
    //刷新
    findList () {
      this.loading = true
      return new Promise(resolve => {
        setTimeout(() => {
          this.tableData = [
            { id: "001", jlbmcid: "001", parentId: null, name: '主视图相关尺寸', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: '' },
            { id: "001001001", jlbmcid: "001001001", parentId: "001", name: '①15±0.2' , zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'Y' },
            { id: "001001002", jlbmcid: "001001002", parentId: "001", name: '①Ra12.5' , zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'Y' },
            { id: "001002001", jlbmcid: "001002001", parentId: "001", name: '②166±0.5' , zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'Y' },
            { id: "001002002", jlbmcid: "001002002", parentId: "001", name: '②Ra12.5' , zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'Y' },
            { id: "001003001", jlbmcid: "001003001", parentId: "001", name: '③166±0.5' , zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'Y' },
            { id: "001003002", jlbmcid: "001003002", parentId: "001", name: '③Ra12.5' , zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'Y' },
            { id: "001004001", jlbmcid: "001004001", parentId: "001", name: '④15±0.2' , zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'Y' },
            { id: "001004002", jlbmcid: "001004002", parentId: "001", name: '④Ra12.5' , zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'Y' },
            { id: "001005001", jlbmcid: "001005001", parentId: "001", name: '⑤235', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },
            { id: "001005002", jlbmcid: "001005002", parentId: "001", name: '⑤Ra1.6', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },
            { id: "001005003", jlbmcid: "001005003", parentId: "001", name: '⑤垂直度0.02|M', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },
            { id: "001005004", jlbmcid: "001005004", parentId: "001", name: '⑤直线度0.015', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },
            { id: "001007001", jlbmcid: "001007001", parentId: "001", name: '⑦-1', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },
            { id: "001007001001", jlbmcid: "001007001001", parentId: "001007001", name: 'Φ26±0.2 通孔', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },
            { id: "001007001002", jlbmcid: "001007001002", parentId: "001007001", name: '位置度Φ0.8|B', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },
            { id: "001007002", jlbmcid: "001007002", parentId: "001", name: '⑦-2', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },
            { id: "001007002001", jlbmcid: "001007002001", parentId: "001007002", name: 'Φ26±0.2 通孔', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },
            { id: "001007002002", jlbmcid: "001007002002", parentId: "001007002", name: '位置度Φ0.8|B', zjrecord: '', rkljxh: '', rkrecord: '', zljxh: '', zrecord: '', zconclusion: '', zqz: '', bz: 'SZ' },

          ]
          this.loading = false
          resolve()
        }, 300)
      })
    },
   
    insertEvent () {
      const $table = this.$refs.tableRef
      const rid = Date.now()
      const record = {
        name: `新数据${rid}`,
        id: rid,
        date: XEUtils.toDateString(new Date(), 'yyyy-MM-dd')
      }
      $table.insert(record).then(({ row }) => $table.setActiveRow(row))
    },
    async insertRow (currRow, locat) {
      const $table = this.$refs.tableRef
      // 如果 null 则插入到目标节点顶部
      // 如果 -1 则插入到目标节点底部
      // 如果 row 则有插入到效的目标节点该行的位置
      const rid = Date.now()
      if (locat === 'current') {
        const record = {
          name: `新数据${rid}`,
          id: rid,
          parentId: currRow.parentId, // 父节点必须与当前行一致
          date: XEUtils.toDateString(new Date(), 'yyyy-MM-dd')
        }
        const { row: newRow } = await $table.insertAt(record, currRow)
        await $table.setActiveRow(newRow) // 插入子节点
      } else if (locat === 'top') {
        const record = {
          name: `新数据${rid}`,
          id: rid,
          parentId: currRow.id, // 需要指定父节点，自动插入该节点中
          date: XEUtils.toDateString(new Date(), 'yyyy-MM-dd')
        }
        const { row: newRow } = await $table.insert(record)
        await $table.setTreeExpand(currRow, true) // 将父节点展开
        await $table.setActiveRow(newRow) // 插入子节点
      } else if (locat === 'bottom') {
        const record = {
          name: `新数据${rid}`,
          id: rid,
          parentId: currRow.id, // 需要指定父节点，自动插入该节点中
          date: XEUtils.toDateString(new Date(), 'yyyy-MM-dd')
        }
        const { row: newRow } = await $table.insertAt(record, -1)
        await $table.setTreeExpand(currRow, true) // 将父节点展开
        await $table.setActiveRow(newRow) // 插入子节点
      }
      console.log(12,this.$refs.tableRef.tableData);
    },
    async insertNextRow (currRow, locat) {
      const $table = this.$refs.tableRef
      // 如果 null 则插入到目标节点顶部
      // 如果 -1 则插入到目标节点底部
      // 如果 row 则有插入到效的目标节点该行的位置
      const rid = Date.now()
      if (locat === 'current') {
        const record = {
          name: `新数据${rid}`,
          id: rid,
          parentId: currRow.parentId, // 父节点必须与当前行一致
          date: XEUtils.toDateString(new Date(), 'yyyy-MM-dd')
        }
        const { row: newRow } = await $table.insertAt(record, currRow)
        await $table.setActiveRow(newRow) // 插入子节点
      }
    },
    async removeRow (row) {
      const $table = this.$refs.tableRef
      await $table.remove(row)
    },

    
    // 打印顶部内容模板
    generateTopHtml(content) {
      // 打印顶部内容模板
      const topHtml = `
      <table
        border="1"
        style="text-align: center;"
        cellpadding="1"
        cellspacing="0"
        width="100%"
        height="50px"
        class="page-break"
      >
        <tr>
          <th>资料编号</th>
          <th>${this.mainData.zlbh}</th>
          <th>第 ？ 页</th>
          <th>共？页</th>
        </tr>
        <tr>
          <th>零件编号</th>
          <th>${this.mainData.ljbh}</th>
          <th>工程编号</th>
          <th>${this.mainData.gcbh}</th>
        </tr>
        <tr>
          <th>零件图号</th>
          <th>${this.mainData.ljth}</th>
          <th>材料牌号</th>
          <th>${this.mainData.clph}</th>
        </tr>
        <tr>
          <th>零件名称</th>
          <th>${this.mainData.ljmc}</th>
          <th>炉批号</th>
          <th>${this.mainData.lph}</th>
        </tr>
        <tr>
          <th>工序号/工序名称</th>
          <th>${this.mainData.gxh}</th>
          <th>版本号</th>
          <th>${this.mainData.bbh}</th>
        </tr>
      </table>
      <table
        border="1"
        style="text-align: center;"
        cellpadding="1"
        cellspacing="0"
        width="100%"
        height="50px"
      >
        <tr>
          <th colspan="11">质检量具</th>
          <th colspan="12">专检量具</th>
        </tr>
        <tr>
          <th colspan="1">序号</th>
          <th colspan="4">名称</th>
          <th colspan="4">编号</th>
          <th colspan="2">有效期</th>
          <th colspan="2">序号</th>
          <th colspan="2">名称</th>
          <th colspan="6">编号</th>
          <th colspan="2">有效期</th>
        </tr>
        <tr>
          <th colspan="1" style="width: 4%;">${this.mainData.zjxh}</th>
          <th colspan="4" style="width: 12%;">${this.mainData.zjmc}</th>
          <th colspan="4" style="width: 12%;">${this.mainData.zjbh}</th>
          <th colspan="2" style="width: 8%;">${this.mainData.zjyxq}</th>
          <th colspan="2" style="width: 12%;">${this.mainData.zxh}</th>
          <th colspan="2" style="width: 12%;">${this.mainData.zmc}</th>
          <th colspan="6" style="width: 12%;">${this.mainData.zbh}</th>
          <th colspan="2" style="width: 8%;">${this.mainData.zyxq}</th>
        </tr>
      </table>
      `;
      return topHtml;
    },
    // 打印底部内容模板
    getbottomHtml() {
      const now = new Date();
      // 获取年、月、日
      const year = now.getFullYear(); // 年
      const month = String(now.getMonth() + 1).padStart(2, '0'); // 月（注意要加1，且补零）
      const day = String(now.getDate()).padStart(2, '0'); // 日（补零）
      // 组合成 YYYY-MM-DD 格式
      const formattedDate = `${year}-${month}-${day}`;
      // 打印底部内容模板
      const bottomHtml = `
        <table
          border="1"
          style="text-align: center;"
          cellpadding="1"
          cellspacing="0"
          width="100%"
          height="50px"
        >
          <tr>
            <th>注：Y 表示用常用量具测量、G 表示可用机床测量、S 表示用三坐标测测量仪测量，第二个字母 Z 表示重要尺寸。</th>
          </tr>
          <tr>
            <th>
              <div class="my-list-row">
                <div class="my-list-col">自检结论：</div>
                <div class="my-list-col">□合格 □不合格</div>
                <div class="my-list-col">操作员：</div>
                <div class="my-list-col">日期：`+ formattedDate +`</div>
              </div>
              <div class="my-list-row">
                <div class="my-list-col">专检结论：</div>
                <div class="my-list-col">□合格 □不合格</div>
                <div class="my-list-col">操作员：</div>
                <div class="my-list-col">日期：`+ formattedDate +`</div>
              </div>
            </th>
          </tr>
          <tr>
            <th>附图详见:${this.mainData.ftmc}</th>
          </tr>
        </table>
        <div class="my-bottom">
          <div class="my-list-row">
            <div class="my-list-col">批准：</div>
            <div class="my-list-col">校核：</div>
            <div class="my-list-col">编制：</div>
            <div class="my-list-col">创建日期：`+ formattedDate +`</div>
            <div class="my-list-col">页码： <span class="pageNumber"></span></div>
          </div>
        </div>
        `;
      return bottomHtml;
    },
    // 打印配置
    printEvent1 () {
      this.$refs.tableRef.setAllTreeExpand(true)
      
      this.$refs.tableRef.print({
        sheetName: this.mainData.jlbmc,
        style: printStyle,
        beforePrintMethod: ({ content }) => {
          // 打印顶部标题
          const title = `<h1 class="title">${this.mainData.jlbmc}</h1>`
          // 打印顶部内容模板
          // const topHtml =this.$refs.top1.outerHTML+'<br/>'+this.$refs.top2.outerHTML
          const topHtml =this.generateTopHtml(content)
          // 打印底部内容模板
          const bottomHtml = this.getbottomHtml();
          
          // 拦截打印之前，返回自定义的 html 内容
          // return title + topHtml + content + bottomHtml
         
          // 将样式和顶部内容添加到打印内容中
          return `
            <div>${title}</div>

            <div>${content}</div>
            <div>${bottomHtml}</div>
          `;
        },
      })
    },

    //点击 批量导入 按钮
    onChange(file, fileList) {
      this.iscz = false;
      //保留原始文件名
      this.filename = file.name;
      //如果文件名太长，截取显示
      var fn = file.name;
      if (fn.length > 10) {
        var hzwz = fn.lastIndexOf(".");
        var hz = fn.substr(hzwz);
        fn = fn.slice(0, 8) + "***" + hz;
        file.name = fn;
      }
      if (this.beforeUpload(file)) {
        this.readExcel(file);
      }
    },
    //上传前校验
    beforeUpload(file) {
      if (file.type != "" || file.type != null || file.type != undefined) {
        //截取文件后缀，判断文件类型
        const FileExt = this.filename.replace(/.+\./, "").toLowerCase();
        //计算文件大小，并限制5M以内
        const isLt5M = file.size / 1024 / 1024 < 5;
        if (!isLt5M) {
          this.$message.error("上传文件大小不能超过5M");
          return false;
        }
        //如果文件类型不在允许上传的范围内，不允许上传
        if (this.fileType.includes(FileExt)) {
          return true;
        } else {
          this.$message.error("上传的文件格式不对");
          return false;
        }
      }
    },
    //读取Excel数据
    readExcel(rawFile) {
      console.log(11, rawFile);
      const fileReader = new FileReader();
      fileReader.onload = (ev) => {
        try {
          const data = ev.target.result;
          const workbook = XLSX.read(data, { type: "binary" });
          const params = [];
          //取对应表生成JSON表格内容
          workbook.SheetNames.forEach((item) => {
            params.push({
              name: item,
              dataList: XLSX.utils.sheet_to_json(workbook.Sheets[item]),
            });
            console.log(111,item);
            console.log(12, XLSX.utils.sheet_to_json(workbook.Sheets['记录信息']));
            const jlxx = XLSX.utils.sheet_to_json(workbook.Sheets['记录信息']);
            this.mainData.jlbmc = jlxx[0].检验记录表名称;//检验记录表名称
            this.mainData.zlbh = jlxx[0].资料编号;//资料编号
            this.mainData.ljbh = jlxx[0].零件编号;//零件编号
            this.mainData.gcbh = jlxx[0].工程编号;// 工程编号
            this.mainData.ljth = jlxx[0].零件图号;//零件图号
            this.mainData.clph = jlxx[0].材料牌号;//材料牌号
            this.mainData.ljmc = jlxx[0].零件名称;//零件名称
            this.mainData.lph = jlxx[0].炉批号;//炉批号
            this.mainData.gxh = jlxx[0]["工序号/工序名称"];//工序号/工序名称
            this.mainData.bbh = jlxx[0].版本号;//版本号
            this.mainData.zjxh = jlxx[0].质检量具序号;//质检序号
            this.mainData.zjmc = jlxx[0].质检量具名称;//质检名称
            this.mainData.zjbh = jlxx[0].质检量具编号;//质检编号
            this.mainData.zjyxq = jlxx[0].质检量具有效期;//质检有效期
            this.mainData.zxh = jlxx[0].专检量具序号;//专检序号
            this.mainData.zmc = jlxx[0].专检量具名称;//专检名称
            this.mainData.zbh = jlxx[0].专检量具编号;//专检编号
            this.mainData.zyxq = jlxx[0].专检量具有效期;//专检有效期
            this.mainData.ftmc = jlxx[0].附图名称;//附图名称
            this.getBillnum()
            
            console.log(12, XLSX.utils.sheet_to_json(workbook.Sheets['表格信息']));
            const bgxx = XLSX.utils.sheet_to_json(workbook.Sheets['表格信息']);
            this.tableData = bgxx;
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: "导入数据成功",
              type: "success",
              duration: 1500,
            });

            //获取xlsx数据，判断是否重复
            // this.dataList = params[0].dataList;
            // console.log(123,this.dataList);
            // if(params[0].dataList[0].projectName == undefined || params[0].dataList[0].projectName == undefined){
            //   for(let i = 0; i < params[0].dataList.length;i++){
            //     this.dataList[i].projectId = params[0].dataList[i].项目id
            //     this.dataList[i].projectNumber = params[0].dataList[i].项目编号
            //     this.dataList[i].projectName = params[0].dataList[i].项目名称
            //   }
            // }
          });
          this.upload(params.dataList);
          //表头无合并情况
          if (this.dataList.length > 0) {
            //获取Excel中第一个表格数据tableData[0][0]，并且把表头提前出来
            for (const key in this.dataList[0][0]) {
              this.tableHead.push(key);
            }
          }
        } catch (e) {
          console.log("error" + e);
          return false;
        }
      };
      fileReader.readAsBinaryString(rawFile.raw);
    },
    //批量导入数据保存
    setData() {
      this.setMain();
    },
    //主表信息设置
    setMain() {
      console.log("主表信息:",this.mainData);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain/setMain"),
        method: "post",
        data: this.appHttp.adornParams(this.mainData),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "主表信息保存成功",
            type: "success",
            duration: 1500,
          });
          for (let i = 0; i < this.$refs.tableRef.data.length; i++) {
            const element = this.$refs.tableRef.data[i];
            this.setTable(element);
          }
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    //表格信息设置
    setTable(tables) {
      console.log("表格信息:",tables);

      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain/setTable"),
        method: "post",
        data: this.appHttp.adornParams({
          id: tables.id,
          billnum: this.mainData.billnum,
          parentId: tables.parentId,
          jlbmcid: tables.jlbmcid,
          name: tables.name,
          zjrecord: tables.zjrecord,
          rkljxh: tables.rkljxh,
          rkrecord: tables.rkrecord,
          zljxh: tables.zljxh,
          zrecord: tables.zrecord,
          zconclusion: tables.zconclusion,
          zqz: tables.zqz,
          bz: tables.bz,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "表格信息保存成功",
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
  }
}
</script>
<style scoped>
  .vxe-table--header th {
    border: 1px solid #1b1b1b;
  }
</style>
