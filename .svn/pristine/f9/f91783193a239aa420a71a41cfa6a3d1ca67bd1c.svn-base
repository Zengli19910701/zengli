<template>
  <el-dialog
    class="dialogStyle"
    :title="'单件条码查看'"
    :visible.sync="visible"
    top="0px" 
    width="600px"
    append-to-body>
    <div>
      <div id="printDiv"  ref="printContent" style="height: 400px;">
        <div v-for="item in singleData" :key="item.singleNo" style="page-break-after: always;">
          <div>
            <table class="tableStyle">
              <tr>
                <td colspan="4" style="height:75px">
                  <img :src="item.singleNo | creatBarCode(item.singleNo)" id="qrImg" style="width: 250px;height:45px"/>
                  <div>{{item.singleNo}}</div>
                </td>
              </tr>
              <tr>
                <td  style="width: 35px;height: 25px;">
                  <label for="">工号</label>
                </td>
                <td> 
                  {{ projectName }}
                </td>
                <td style="width: 35px;"> 
                  <label>部门</label>
                </td>
                <td> 
                  {{ deptName }}
                </td>
              </tr>
              <tr>
                <td  style="width: 35px;">
                  <label for="">名称</label>
                </td>
                <td colspan="3"> 
                  {{ arDesart }}
                </td>
              </tr>
              <tr>
                <td  style="width: 35px;height: 45px;">
                  <label for="">图号</label>
                </td>
                <td colspan="3" style="font-size: 12px;"> 
                  {{ arCodice }}
                </td>
              </tr>
              <tr>
                <td  style="width: 35px;height: 25px;">
                  <label for="">批次</label>
                </td>
                <td colspan="3"> 
                  {{ olCodice }}({{ olQta }})
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button
          type="primary"
          icon="el-icon-printer"
          @click="print()"
          v-print="printObj">打印
        </el-button>
        <!-- <el-button type="primary" icon="el-icon-download" @click="saveToDisk()">保存
        </el-button> -->
        <el-button
          type="primary"
          icon="el-icon-circle-close"
          @click="visible = false">关闭
        </el-button>
    </span>
  </el-dialog>
</template>
​
<script>
import JsBarCode from "jsbarcode";
import print from "vue-print-nb";

export default {
  name: "BarCode",
  data() {
    return {
      visible: false,
      ImgUrl: "",
      projectName:'',
      deptName:'',
      arCodice:'',
      arDesart:'',
      olQta:'',
      singleData: [],
      olCodice: "",
      printObj: {
        id: "printDiv", //要打印的元素ID
        popTitle: "条码", //打印的标题
        extraCss: "", //打印可引入的外部的一个css样式
        extraHead: "",
      },
    };
  },
  directives: {
    print,
  },
  components: {
    JsBarCode,
  },
  filters:{
    creatBarCode(barCodeData){
      let canvas = document.createElement("canvas");
      JsBarCode(canvas,barCodeData,{
        format:"CODE128",
        font:'SimHei',
        displayValue: false,
        margin: 0,
        width: 2,
      });
      return canvas.toDataURL("image/png");
    }
  },
  methods: {

    init(val, singleData) {

      this.visible = true;
      this.singleData = singleData;
      this.olCodice = val.olCodice;
      this.projectName = val.projectname;
      this.deptName = val.deptname;
      this.arCodice = val.arCodice;
      this.arDesart = val.ardesart;
      this.olQta = val.olQta;
    },

    //打印条码
    print() {

    },

    //条码另存为
    saveToDisk() {
      var img = document.getElementById("barImg");
      this.ImgUrl = img.src;
      let a = document.createElement("a");
      let event = new MouseEvent("click");
      a.download = this.olCodice;
      a.href = this.ImgUrl;
      a.dispatchEvent(event);
    },
  },

};
</script>

<style>
.dialogStyle{
  position: sticky;
  position: -webkit-sticky;
  top:0px !important;
  margin: 0 auto !important;
  height: 80%;
  overflow: hidden;
}
 .tableStyle{
  border: 1px solid black;
  text-align: center;
  width: 300px;
  border-spacing: 0px;
  border-collapse: separate !important;
 }
 .tableStyle th, .tableStyle td{
  border: 1px solid black;
 }
</style>
