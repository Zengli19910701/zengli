<template>
  
  <div>
    <!-- 弹窗，选择模板-->
    <selectModel ref="selectModel" @choseData="choseDataResult(arguments)"></selectModel>
    <vxe-toolbar ref="toolbarRef" export print custom>
      <template #buttons>
        <div style="margin-left: 10px;">
          <vxe-button @click="selectModel" v-show="(id == undefined || id == '')">选择模板</vxe-button>

          <!-- <vxe-button @click="insertEvent">新增</vxe-button> -->
          <vxe-button @click="$refs.tableRef.setAllTreeExpand(true)">展开所有</vxe-button>
          <vxe-button @click="$refs.tableRef.clearTreeExpand()">关闭所有</vxe-button>
          <vxe-button @click="setData" v-show="!iscz">保存数据</vxe-button>
          <vxe-button @click="printEvent" v-show="!iscz">打印表格(请在保存数据后使用)</vxe-button>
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
      <vxe-column field="name" title="检验内容" min-width="400" tree-node  :edit-render="{}">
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
      <!-- <vxe-column title="操作" width="660">
        <template #default="{ row }">
          <vxe-button type="text" status="primary" @click="insertRow(row, 'current')">当前位置插入节点</vxe-button>
          <vxe-button type="text" status="primary" @click="insertNextRow(row, 'current')">下一行位置插入新节点</vxe-button>
          <vxe-button type="text" status="primary" @click="insertRow(row, 'top')">顶部插入子节点</vxe-button>
          <vxe-button type="text" status="primary" @click="insertRow(row, 'bottom')">尾部插入子节点</vxe-button>
          <vxe-button type="text" status="danger" @click="removeRow(row)">删除节点</vxe-button>
        </template>
      </vxe-column> -->
    </vxe-table>
  </div>
</template>

<script>
import XEUtils from 'xe-utils'
import VXETable from 'vxe-table'
import input from '../../../../platform/vendor/elementui/input/src/input.vue'
import selectModel from "./selectModel.vue";

export default {
  name: 'SetRecord',
  components: { input },
  data () {
    return {
      //message实例容器  用于关闭上一个message
      messageBox: null,
      loading: false,

      //操作栏显示
      iscz: true,
      //主表id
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
  components: {
    selectModel,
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
    //获取人员权限
    var userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    console.log(userInfo);
    var rolesArr = userInfo.roles
    for (let i = 0; i < rolesArr.length; i++) {
      if(rolesArr[i].name=='检验员'){
        // this.isjyy = true;
        console.log("检验员");
      }else if(rolesArr[i].name=='自检员'){
        // this.iszjy = true;
        console.log("自检员");
      }else if(rolesArr[i].name=='入库检员'){
        // this.isrky = true;
        console.log("入库检员");
      }else if(rolesArr[i].name=='专检员'){
        // this.iszy = true;
        console.log("专检员");
      }
    }
    //获取检验记录表id
    this.id = this.$route.query.id;
    this.init();
  },
  methods: {
    init(){
      console.log("id:",this.id);
      if(typeof this.id == "undefined" || this.id == "") {
        //检验记录表新增
      }else{
        //检验记录表修改
        this.appHttp({
          url: this.appHttp.adornAppUrl("RecordMain/getRecord"),
          method: "get",
          params: this.appHttp.adornParams({
            id: this.id,
          }),
        }).then(({ data }) => {
          // console.log("检验记录表修改data:",data);
          if (data && data.code === 40000) {
            this.iscz = false;
            this.mainData = data.resultMap.recordMain
            this.tableData = data.resultMap.tableList
            this.$message.success(data.info);
          } else {
            this.$message.error(data.info);
          }
          this.dataListLoading = false;
        });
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

      this.mainData.billnum="DJ"+year+'-'+month+'-'+day+'-'+hours+'-'+minutes+'-'+seconds+'-'+(Math.floor(Math.random() * 100) + 1);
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
    
    // 打印配置
    printEvent () {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain/printEvent"),
        method: "get",
        params: this.appHttp.adornParams({
          id: this.id,
        }),
      }).then(({ data }) => {
        console.log("检验表打印data:",data);
        if (data && data.code === 40000) {
          window.open(data.resultMap, "_blank");
          this.$message.success(data.info);
        } else {
          this.$message.error(data.info);
        }
        this.dataListLoading = false;
      });
    },

    //选择模板
    selectModel() {
      this.$nextTick(() => {
        this.$refs.selectModel.init();
      });
    },
    //使用模板
    choseDataResult(arg){
      this.iscz = false;
      this.$nextTick(()=>{
        this.selectionOrder = arg[0];
        //检验记录表模板获取
        this.appHttp({
          url: this.appHttp.adornAppUrl("RecordMain/getRecord"),
          method: "get",
          params: this.appHttp.adornParams({
            id: arg[0].id,
          }),
        }).then(({ data }) => {
          console.log("使用模板data:",data);
          if (data && data.code === 40000) {
            this.iscz = false;
            this.mainData = data.resultMap.recordMain;
            this.tableData = data.resultMap.tableList;
            this.getBillnum();

            this.$message.success(data.info);
          } else {
            this.$message.error(data.info);
          }
          this.dataListLoading = false;
        });
      })
    },

    //批量导入数据保存
    setData() {
      console.log(this.id);
      if(typeof this.id == "undefined" || this.id == "") {
        //检验记录表新增
        this.setMain();
      }else{
        //检验记录表修改
        this.updateMain();
      }
    },
    //新增主表信息
    setMain() {
      // console.log("新增主表信息:",this.mainData);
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
          this.setTable();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    //新增表格信息
    setTable() {
      // console.log("新增表格信息:",this.$refs.tableRef.data);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain/setTable"),
        method: "post",
        data: this.appHttp.adornData({
          'tableList': this.$refs.tableRef.data,
          'billnum': this.mainData.billnum
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "表格信息保存成功",
            type: "success",
            duration: 1500,
          });
          this.getDataID();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    //获取保存数据后主表id
    getDataID() {
      this.formInline.billnum = this.mainData.billnum
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.id = "";
      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.id =  data.page.records[0].id;
          } else {
            console.log("单据编号:"+this.mainData.billnum+",下无数据");
          }
        } else {
          console.log("单据编号:"+this.mainData.billnum+",错误");
        }
      });
    },
    //修改主表信息
    updateMain() {
      // console.log("修改主表信息:",this.mainData);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain/updateMain"),
        method: "put",
        data: this.appHttp.adornParams(this.mainData),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "主表信息修改成功",
            type: "success",
            duration: 1500,
          });
          this.updateTable();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    //修改表格信息
    updateTable() {
      console.log("修改表格信息:",this.$refs.tableRef.data);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain/updateTable"),
        method: "put",
        data: this.appHttp.adornData({
          'tableList': this.$refs.tableRef.data,
          'billnum': this.mainData.billnum
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "表格信息修改成功",
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    updateTable1(tables) {
      console.log("修改表格信息:",tables);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/RecordMain/updateTable"),
        method: "put",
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
            message: "表格信息修改成功",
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
