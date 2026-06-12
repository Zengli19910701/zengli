<template>
  <el-dialog
    custom-class="qrWidth"
    :title="'二维码查看'"
    :visible.sync="visible"
  >
    <div id="printImg" ref="printContent" style="text-align: center">
      <img :src="QRImgUrl" id="qrImg" />
    </div>
    <el-tag>{{ val }}</el-tag>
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
import QRCode from "qrcode";
import print from "vue-print-nb";

export default {
  name: "QRCode",
  data() {
    return {
      visible: false,
      QRImgUrl: "",
      QRlink: "www.cote.com",
      val: "",
      na: "",
      printObj: {
        id: "printImg", //要打印的元素ID
        popTitle: "生产订单二维码", //打印的标题
        extraCss: "", //打印可引入的外部的一个css样式
        extraHead: "",
      },
    };
  },
  directives: {
    print,
  },
  components: {
    QRCode,
  },

  methods: {
    //生成二维码
    getQRcodes(imgna, tagStr, qrStr) {
      this.visible = true;

      let opts = {
        errorCorrectionLevel: "L", //容错界别
        type: "image/png", //生成的二维码类型
        quality: 0.3, //二维码质量
        margin: 6, //二维码留白边距
        width: 300, //宽
        height: 300, //高
        text: "http:www.cote.com", //二维码内容
        color: {
          dark: "#000", //前景色
          light: "#fff", //背景色
        },
      };
      //var qrString = "smnum:" + row.smnum + ",prname:" + row.projectname;

      QRCode.toDataURL(qrStr, opts, (err, url) => {
        if (err) throw err;
        this.QRImgUrl = url;
      });

      //设置二维码下的标签显示
      this.val = tagStr;
      //设置二维码保存时文件名
      this.na = "二维码" + imgna;
    },

    //打印二维码
    print() {},

    //二维码另存为
    saveToDisk() {
      let a = document.createElement("a");
      let event = new MouseEvent("click");
      a.download = this.na;
      a.href = this.QRImgUrl;
      a.dispatchEvent(event);
    },
  },
};
</script>

<style>
#qrcode {
  display: inline-block;
}

#qrcode img {
  width: 300px;
  height: 300px;
  background-color: #fff;
  padding: 6px;
}

.qrWidth {
  width: 350px !important;
  min-width: 10px !important;
}
</style>
