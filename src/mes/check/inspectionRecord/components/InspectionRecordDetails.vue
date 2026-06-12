<template>
    <el-dialog
            :title="'检验记录表'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            class="center-title-dialog"
            top="0"
            width="60%"
            id="dataForm"
            append-to-body>
            <single-page>
                <div  slot="header">
                  <div>
                    <el-button
                      type="primary"
                      icon="el-icon-printer"
                      v-print="printObj"
                      >打印
                    </el-button>
                    <el-button @click="close" type="primary" fixed="right">取消</el-button>
                  </div>
                  <div id="printDiv">
                    <h2 align="center">{{ tit }}</h2>
                    <div style="height: 15px"></div>
                    <table id="mainTable" class="tablePrint">
                      <tbody>
                        <tr>
                          <td style="width:271px;border-right: 0.5px solid;">
                            <span>资料编号</span>
                          </td>
                          <td style="width:25%;border-right: 0.5px solid;">
                            <span id="zlbh"></span>
                          </td>
                          <td style="width:25%;border-right: 0.5px solid;">
                            <span>第&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;页</span>
                          </td>
                          <td style="width:25%;border-right: 0.5px solid;">
                            <span>共&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;页</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="border-right: 0.5px solid;">
                            <span>工程编号</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="projectname"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span>零件名称</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="ardesart"></span>
                          </td>
                        </tr>
                        <tr>
                          <td style="border-right: 0.5px solid;">
                            <span>零件图号</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="arcodice"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span>设备名称</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="deviceName"></span>
                          </td>
                        </tr>
                        <tr>
                          <td style="border-right: 0.5px solid;">
                            <span>材料牌号</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="clph"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span>炉批号</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="lph"></span>
                          </td>
                        </tr>
                        <tr>
                          <td style="border-right: 0.5px solid;">
                            <span>零件编号</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="singleNo"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span>工序号/工序名称</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="processName"></span>
                          </td>
                        </tr>
                      </tbody>  
                    </table>
                    <table id="ljTable" class="tablePrint" style="border-top: 0px !important;">
                      <tbody>
                        <tr>
                          <td colspan="4" style="width: 542px;border-right: 0.5px solid;">
                            <span>专检量具</span>
                          </td>
                          <td colspan="4" style="width: 542px;">
                            <span>监/船/军检量具</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="border-right: 0.5px solid;">
                            <span>名称</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span>编号</span>
                          </td>
                          <td colspan="2" style="border-right: 0.5px solid;">
                            <span>有效期</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span>名称</span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span>编号</span>
                          </td>
                          <td colspan="2" style="border-right: 0.5px solid;">
                            <span>有效期</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="border-right: 0.5px solid;">
                            <span id="ljname"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="ljcode"></span>
                          </td>
                          <td colspan="2" style="border-right: 0.5px solid;">
                            <span id="ljyxq"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <div style="width:102%;border-top:1px solid;transform: rotate(-15deg);"></div>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <div style="width:102%;border-top:1px solid;transform: rotate(-15deg);"></div>
                          </td>
                          <td colspan="2" style="border-right: 0.5px solid;">
                            <div style="width:100%;border-top:1px solid;transform: rotate(-10deg);"></div>
                          </td>
                        </tr>
                      </tbody>  
                    </table>
                    <table id="checkResultTable" class="tablePrint" style="border-top: 0px !important;">
                      <tbody>
                        <tr>
                          <td rowspan="2" style="width: 40px;border-right: 0.5px solid;">
                            <span>序号</span>
                          </td>
                          <td rowspan="2" style="width: 160px;border-right: 0.5px solid;">
                            <span>检验内容</span>
                          </td>
                          <td colspan="2" style="width: 250px;border-right: 0.5px solid;">
                            <span>自检</span>
                          </td>
                          <td colspan="3" style="width: 390px;border-right: 0.5px solid;">
                            <span>专检</span>
                          </td>
                          <td colspan="2" style="width: 150px;border-right: 0.5px solid;">
                            <span>监/船/军检</span>
                          </td>
                          <td rowspan="2" style="width: 100px;border-right: 0.5px solid;">
                            <span>备注</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="width: 120px;border-right: 0.5px solid;">
                            <span>备注</span>
                          </td>
                          <td style="width: 130px;border-right: 0.5px solid;">
                            <span>测量值</span>
                          </td>
                          <td style="width: 100px;width: 130px;width: 100px;border-right: 0.5px solid;">
                            <span>量具编号</span>
                          </td>
                          <td style="width: 130px;border-right: 0.5px solid;">
                            <span>备注</span>
                          </td>
                          <td style="width: 130px;border-right: 0.5px solid;">
                            <span>测量值</span>
                          </td>
                          <td style="width: 60px;border-right: 0.5px solid;">
                            <span>记录</span>
                          </td>
                          <td style="width: 80px;border-right: 0.5px solid;">
                            <span>签字/章</span>
                          </td>
                        </tr>
                        <tr>
                          <td style="border-right: 0.5px solid;">
                            <span id="order_1"></span>
                            <span name="index" type="hidden"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="requires_1"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="selfrst_1"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="selfval_1"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="result_1"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span id="val_1"></span>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <div style="width:102%;border-top:1px solid;transform: rotate(-30deg);"></div>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <div style="width:102%;border-top:1px solid;transform: rotate(-25deg);"></div>
                          </td>
                          <td style="border-right: 0.5px solid;">
                            <span></span>
                          </td>
                        </tr>
                      </tbody>  
                    </table>
                    <table class="tablePrintFoot" style="border-top: 0px !important;">
                      <tbody>
                        <tr style="height: 40px;">
                          <td colspan="6" style="width: 1090px;text-align: left;">注：G表示关键特性值、Z表示重要特性值、☆表示接口尺寸、▲表示配做尺寸。</td>
                        </tr>
                        <tr style="height: 50px;border-bottom: 0px !important;">
                          <td style="width: 1090px;text-align: center;">
                          自检结论：
                          </td>
                          <td style="width: 1090px;text-align: center;">
                              <input type="checkbox" id="hgResult" class="checkbox-input" value="合格" v-model="this.singleData.selfResult">&nbsp;
                              <label>合格</label>&nbsp;
                              <input type="checkbox" id="bhgResult" value="不合格">&nbsp;
                              <label>不合格</label>&nbsp;
                          </td>
                          <td style="width: 1090px;text-align: center;">
                          操作者：
                          </td>
                          <td style="width: 1090px;text-align: center;">
                            <span id="selfcheckName"></span>
                          </td>
                          <td style="width: 1090px;text-align: center;">
                          日期：
                          </td>
                          <td style="width: 1090px;text-align: center;">
                            
                          </td>
                        </tr>
                        <tr style="height: 50px;border-bottom: 0px !important;">
                          <td style="width: 1090px;text-align: center;">
                            专检结论：
                            </td>
                            <td style="width: 1090px;text-align: center;">
                              <span id="olsResult"></span>
                            </td>
                            <td style="width: 1090px;text-align: center;">
                              检验员：
                            </td>
                            <td style="width: 1090px;text-align: center;">
                              <span id="checkName"></span>
                            </td>
                            <td style="width: 1090px;text-align: center;">
                            日期：
                            </td>
                            <td style="width: 1090px;text-align: center;">
                              
                            </td>
                        </tr>
                        <tr style="height: 50px;">
                          <td style="width: 1090px;text-align: center;">
                            监/船/军检结论：
                            </td>
                            <td style="width: 1090px;text-align: center;">
                              <input type="checkbox"  class="checkbox-input" value="合格">&nbsp;
                              <label>合格</label>&nbsp;
                              <input type="checkbox"  value="不合格">&nbsp;
                              <label>不合格</label>&nbsp;
                            </td>
                            <td style="width: 1090px;text-align: center;">
                              监理/验船师/军代表：
                            </td>
                            <td style="width: 1090px;text-align: center;">
                              
                            </td>
                            <td style="width: 1090px;text-align: center;">
                            日期：
                            </td>
                            <td style="width: 1090px;text-align: center;">
                              
                            </td>
                        </tr>
                      </tbody>
                    </table>
                    <table style="border-top: 0px !important;">
                      <tbody>
                        <tr>
                          <td colspan="6" style="width: 1090px;text-align: left;font-size: 18px;">
                            <span>WQ•860-3/A</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  </div>
                  <div style="height: 10px"></div>
                <span slot="footer" class="dialog-footer" >
                </span>
            </single-page>
            
    </el-dialog>
</template>
​
<script>
    import { Table, TableColumn } from "element-ui";
    import print from "vue-print-nb";
    export default {
      name: "InspectionRecordDetails",
      data() {
        return {
          mainData:"",
          singleData:"",
          dataList: [],
          dataList2: [],
          singleNo: "",
          osId: "",
          dataListLoading: true,
          visible: false,
          tit: "机加工产品检验记录表（通用）",
          data: {
            path: "",
            name: "",
            title: "",
            url: "",
          },
          printContent:null,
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
      mounted() {
    
      },
      computed: {

      },
      methods: {
        init(singleData,val){
            this.visible = true;
            debugger;
            this.mainData = val;
            this.singleData = singleData;
            this.osId = singleData.osId;
            this.laId = val.laId;
            this.getInfo();
        },

        addLineCheck() {
          // 找到当前问题描述表格
          var currentTable = window.top.$("#checkResultTable");
          // 根据当前包含报告编号的单元的的数量获取到测量列表的行数
          var trNums = currentTable.find("span[name='index']").length + 1;
          // 生成行
          var tr = $("<tr>").attr("id", "rowId_" + trNums).css({"height" : "40px"}).appendTo(currentTable);
          // 这里的data用于计算的时候拼接id
          tr.data("rowIndex", trNums);
          // 生成编号列
          var td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<span  name="index" type="hidden"/>').appendTo(td);
          $('<span  id="order_' + trNums + '"/>').appendTo(td);
          // 检验要求
          td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<span  id="requires_' + trNums + '"/>').appendTo(td);
          // 自检备注
          td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<span  id="selfrst_' + trNums + '"/>').appendTo(td);
          // 自检值
          td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<span  id="selfval_' + trNums + '"/>').appendTo(td);
          // 量具序号
          td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<span/>').appendTo(td);
          // 专检备注
          td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<span  id="result_' + trNums + '"/>').appendTo(td);
          // 专检测量值
          td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<span  id="val_' + trNums + '"/>').appendTo(td);
          // 记录
          td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<div/>').css({"border-top" : "1px solid","width":"102%","transform":"rotate(-30deg)"}).appendTo(td);
          // 签字/章
          td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<div/>').css({"border-top" : "1px solid","width":"102%","transform":"rotate(-25deg)"}).appendTo(td);
          // 备注
          td = $("<td>").css({"border-right" : "0.5px solid"}).appendTo(tr);
          $('<span/>').appendTo(td);
        },
        
        close(){
          this.visible = false;
          
        },

        //清理数据
        cleanLine() {
          //清除第一行数据
          $(dataForm).find("#order_1").text("");
          $(dataForm).find("#requires_1").text("");
          $(dataForm).find("#selfval_1").text("");
          $(dataForm).find("#selfrst_1").text("");
          $(dataForm).find("#val_1").text("");
          $(dataForm).find("#result_1").text("");
          //遍历删除行
          for (var i = 0; i < this.dataList2.length; i++) {
            var idx = i + 1;
            if(idx == '1'){
              continue;
            }
            debugger;
            $(dataForm).find("#rowId_" + idx).remove();
          }
        },

        getInfo() {

          this.dataListLoading = true;
          this.appHttp({
            url: this.appHttp.adornAppUrl("/inspectionSheet/getViewDetailList"),
            method: "get",
            params: this.appHttp.adornParams({
              laId: this.laId,
              osId: this.osId,
            }),
          }).then(({ data }) => {
            //主表重新赋值
            //工程编号
            $(dataForm).find("#projectname").text(this.mainData.projectname);
            //材料牌号
            // this.dataList1[1].d = val.projectno;
            //零件图号
            $(dataForm).find("#arcodice").text(this.mainData.arcodice);
            //炉批号
            // this.dataList1[2].d = val.arcodice;
            //零件名称
            $(dataForm).find("#ardesart").text(this.mainData.ardesart);
            //零件编号
            $(dataForm).find("#singleNo").text(this.mainData.singleNo);
            //工序号/工序名称
            $(dataForm).find("#processName").text('序'+' ' + this.mainData.laCodseq+' ' + this.mainData.processName);
            //设备名称
            $(dataForm).find("#deviceName").text(this.mainData.deviceName);

            //自检结论
            debugger;
            $(dataForm).find("#selfResult").text(this.singleData.selfResult);
            //专检结论
            $(dataForm).find("#olsResult").text(this.singleData.olsResult);
            //操作者
            $(dataForm).find("#selfcheckName").text(this.singleData.selfcheckName);
            //检验员
            $(dataForm).find("#checkName").text(this.singleData.checkName);


            if (data && data.code === 40000) {
              //清理原表格数据
              this.cleanLine();
              //检验量具表
              this.dataList = data.info.CheckMachineList;
              //检验结果表
              debugger;
              this.dataList2 = data.info.CheckResultList;
              for (var i = 0; i < this.dataList2.length; i++) {
								var checkData = this.dataList2[i];
								if (i > 0) {
									this.addLineCheck();
								}
								var idx = i + 1;
                $(dataForm).find("#order_" + idx).text(idx);
                $(dataForm).find("#requires_" + idx).text(checkData.requires);
                $(dataForm).find("#selfval_" + idx).text(checkData.selfval);
                $(dataForm).find("#selfrst_" + idx).text(checkData.selfrst);
                $(dataForm).find("#val_" + idx).text(checkData.val);
                $(dataForm).find("#result_" + idx).text(checkData.result);
							}

            } else {
              this.cleanLine();
            }
            this.dataListLoading = false;
          });
        },
        cellStyle({ row, rowIndex, column, columnIndex }) {
          if (columnIndex === 1) {
            if (row.pgstatus === "15") {
              return {
                color: "green",
              };
            }
            if (row.pgstatus === "20") {
              return {
                color: "Plum",
              };
            }
            if (row.pgstatus === "23") {
              return {
                color: "Snow3",
              };
            }
            if (row.pgstatus === "25") {
              return {
                color: "Gold",
              };
            }
            if (row.pgstatus === "30") {
              return {
                color: "Peru",
              };
            }
            if (row.pgstatus === "35") {
              return {
                color: "Purple",
              };
            }
            if (row.pgstatus === "45") {
              return {
                color: "Magenta",
              };
            }
            if (row.pgstatus === "50") {
              return {
                color: "ForesGreen",
              };
            }
          }
        },
      },
    };
    </script>
    
    <style scoped>
      .top {
        position: sticky;
        position: -wb;
        top: 0;
      }
      .h2 {
        border-right-color: darkgrey;
      }
      .custom-border {
        border: 1px solid #000;
      }
      .diagonal {
        position: absolute;
        top: 0;
        left: 0;
        width: 1px;
        opacity: 0.3;
        display: block;
        transform-origin: bottom;
        transform: rotate(-45deg);
      }
      .tablePrint {
          border-collapse: collapse;
          border: 0.5px solid #000 !important;
          text-align: center;
        }
      .tablePrint tr{
        height: 40px;
        border-bottom: 0.5px solid;
      }
      .tablePrint input{
        height: 100%;
        width: 100%;
      }
      .tablePrintFoot {
          border-collapse: collapse;
          border: 0.5px solid #000 !important;
          text-align: center;
        }
      .tablePrintFoot tr{
      height: 40px;
      border-bottom: 0.5px solid;
      }
        .checkbox-input {
          background-color: initial;
          cursor: default;
          appearance: checkbox;
          box-sizing: border-box;
          padding: initial;
          border: initial;
        }
      @media print {
        
      }
    </style>