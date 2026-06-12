<template>
    <el-dialog custom-class="qWidth" :title="'二维码查看'" :visible.sync="visible">
        <div id="printImg" ref="printContent" style="padding-left: 5px;padding-top:20px;" class="table">
            <table class="tableStyle">
                <tr>
                    <td rowspan="3" width="30%"><img :src="QRImgUrl" id="qrImg" />
                    </td>
                    <td colspan="1">
                        物资编码
                    </td>
                    <td colspan="1">
                        {{ valmn }}
                    </td>
                </tr>
                <tr>
                    <td width="25%" class="text-wrapper" colspan="1">
                        生产厂家
                    </td>
                    <td width="45%" class="text-wrapper" colspan="1">
                        {{ valbjcj }}
                    </td>
                </tr>
                <tr>
                    <td width="20%" colspan="1">
                        备件名称
                    </td>
                    <td width="50%" colspan="1">
                        {{valmname}}
                    </td>
                </tr>
                <tr width="100%">
                    <td width="30%" height="34px" rowspan="1" colspan="1">
                        规格/型号
                    </td>
                    <td width="70%" height="34px" rowspan="1" colspan="2">
                        {{ valggxh }}
                    </td>
                </tr>
                <tr>
                    <td width="30%" height="34px" rowspan="1" colspan="1">
                        序列号
                    </td>
                    <td width="70%" height="34px" rowspan="1" colspan="2">
                        {{ valxlh }}
                    </td>
                </tr>
            </table>
        </div>

        <span slot="footer" class="dialog-footer">
            <el-row align="center">
                <el-button type="primary" icon="el-icon-printer" @click="print()" v-print="printObj">打印</el-button>
                <el-button type="primary" icon="el-icon-download" @click="saveToDisk()">保存</el-button>
                <el-button type="primary" icon="el-icon-circle-close" @click="visible = false">关闭</el-button>
            </el-row>
        </span>
    </el-dialog>
</template>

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
                valec: "",
                valggxh: "",
                valxlh: "",
                valmn: "",
                valbjcj: "",
                valmname: "",
                printObj: {
                    id: "printImg", //要打印的元素ID
                    popTitle: "", //打印的标题
                    extraCss: "", //打印可引入的外部的一个css样式
                    extraHead: "",
                },
            }
        },

        directives: {
            print,
        },

        components: {
            QRCode,
        },

        methods: {

            getQRcodes(imgna, tagec, qrStr, tagggxh, tagxlh, tagmn, tagbjcj, tagmname) {
                this.visible = true;

                let opts = {
                    errorCorrectionLevel: "L", //容错界别
                    type: "image/png", //生成的二维码类型
                    quality: 0.3, //二维码质量
                    margin: 1, //二维码留白边距
                    width: 110, //宽
                    height: 110, //高
                    text: "http:www.cote.com", //二维码内容
                    color: {
                        dark: "#000", //前景色
                        light: "#fff", //背景色
                    },
                };
                QRCode.toDataURL(qrStr, opts, (err, url) => {
                    if (err) throw err;
                    this.QRImgUrl = url;
                });

                //设置二维码下的标签显示
                this.valec = tagec;
                this.valggxh = tagggxh;
                this.valxlh = tagxlh;
                if (tagmn.length > 30) {
                    this.valmn = tagmn.substring(0, 30);
                } else {
                    this.valmn = tagmn;
                }
                this.valbjcj = tagbjcj;
                this.valmname = tagmname

                //设置二维码保存时文件名
                this.na = "二维码" + imgna;
            },

            //打印二维码
            print() { },

            //二维码另存为
            saveToDisk() {
                let a = document.createElement("a");
                let event = new MouseEvent("click");
                a.download = this.na;
                a.href = this.QRImgUrl;
                a.dispatchEvent(event);
            },

        }
    }
</script>

<style>
    #qrcode {
        display: inline-block;
    }

    #qrcode img {
        width: 100%;
        height: 100%;
        background-color: #fff;
        padding: 6px;
    }

    .qWidth {
        width: 400px !important;
        min-width: 10px;
    }

    .mytag {
        font-size: 15px;
        background: #ffffff;
        border: none;
    }

    .tableStyle {
        border: 1px solid black;
        text-align: center;
        width: 300px;
        border-spacing: 0px;
        border-collapse: separate !important;
    }

    .tableStyle th,
    .tableStyle td {
        border: 1px solid black;
    }

    .text-wrapper {
        word-break: break-all;
        word-wrap: break-word;
    }
</style>