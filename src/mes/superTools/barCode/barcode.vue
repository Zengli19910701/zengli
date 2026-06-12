<template>
  <el-dialog
    custom-class="barWidth"
    :title="'条码查看'"
    :visible.sync="visible"
    min-width="100px"
  >
    <div id="printImg" ref="printContent" style="text-align: center">
      <img class="barcode" :src="ImgUrl" id="barImg" />
    </div>
    <el-tag>{{ tagstr }}</el-tag>
    <span slot="footer" class="dialog-footer">
      <el-row align="center">
        <el-button
          type="primary"
          icon="el-icon-printer"
          @click="print()"
          v-print="printObj"
          >打印</el-button
        >
        <el-button type="primary" icon="el-icon-download" @click="saveToDisk()"
          >保存</el-button
        >
        <el-button
          type="primary"
          icon="el-icon-circle-close"
          @click="visible = false"
          >关闭</el-button
        >
      </el-row>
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
      val: "",
      tagstr: "",
      na: "",
      printObj: {
        id: "printImg", //要打印的元素ID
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

  methods: {
    init(val, tagstr) {
      this.visible = true;
      this.tagstr = tagstr;
      this.val = val;
      let ops = {
        format: "CODE128",
        displayValue: true,
        font: "Arial",
        fontSize: 24,
        lineColor: "#000",
        width: 2,
        height: 40,
        textAlign: "center",
        margin: 15,
      };
      this.$nextTick(() => {
        JsBarCode("#barImg", val, ops);
      });
      //设置条码保存时文件名
      this.na = "条码" + val;
    },
    //打印条码
    print() {},

    //条码另存为
    saveToDisk() {
      var img = document.getElementById("barImg");
      this.ImgUrl = img.src;
      let a = document.createElement("a");
      let event = new MouseEvent("click");
      a.download = this.na;
      a.href = this.ImgUrl;
      a.dispatchEvent(event);
    },
  },
};
</script>

<style>
.barWidth {
  width: 650px !important;
  min-width: 10px !important;
}
</style>
