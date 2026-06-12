<template>
  <article>
    <!-- 弹窗-->
    <QRcode ref="qrcode" @refreshDataList="getQRcode"></QRcode>
    <editWarehouseBarcode ref="editWarehouseBarcode" @refresh="refresh"></editWarehouseBarcode>
    <single-page>
      <div slot="header" class="plist">

        <el-form label-width="98px" :inline="true" :model="formInline">
          <el-row style="margin-top: 20px;">
            <el-form-item label="二维码">
              <el-input clearable v-model="formInline.erpCode" placeholder="请输入识别码" style="width: 170px;">
              </el-input>
            </el-form-item>
            <el-form-item label="备件名称">
              <el-input clearable v-model="formInline.mname" placeholder="请输入备件名称" style="width: 170px;">
              </el-input>
            </el-form-item>
            <el-form-item label="型号规格">
              <el-input clearable v-model="formInline.ggxh" placeholder="请输入型号规格" style="width: 170px;">
              </el-input>
            </el-form-item>
            <el-form-item label="序列号">
              <el-input clearable v-model="formInline.xlh" placeholder="请输入序列号" style="width: 170px;">
              </el-input>
            </el-form-item>
            <el-form-item label="类型">
              <el-select v-model="formInline.bjlx" placeholder="请选择类型" @change="getDataList" filterable clearable
                style="width: 170px;">
                <el-option :value="''" label=""></el-option>
                <el-option :key="'机械'" :value="'机械'" :label="'机械'"></el-option>
                <el-option :key="'电器'" :value="'电器'" :label="'电器'"></el-option>
                <el-option :key="'液压'" :value="'液压'" :label="'液压'"></el-option>
                <el-option :key="'数控'" :value="'数控'" :label="'数控'"></el-option>
                <el-option :key="'低值易耗'" :value="'低值易耗'" :label="'低值易耗'"></el-option>
                <el-option :key="'其他'" :value="'其他'" :label="'其他'"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="是否备件">
              <el-select v-model="formInline.isbj" placeholder="请选择是否备件" @change="getDataList" filterable clearable
                style="width: 170px;">
                <!-- <el-option :value="''" label=""></el-option> -->
                <el-option :key="'0'" :value="'0'" :label="'否'"></el-option>
                <el-option :key="'1'" :value="'1'" :label="'是'"></el-option>
              </el-select>
            </el-form-item>
            <el-button style="background-color:#409Eff;color:#fff;margin-left:40px" round size="mini" type="primary"
              @click="refresh" icon="el-icon-search">
              查 询
            </el-button>
          </el-row>
        </el-form>
        <el-row>
          <el-form :inline="true" :model="formInline" size="mini">
            <el-upload style="float: right" action :on-change="onChange" :auto-upload="false" :show-file-list="true"
              :limit="1" :file-list="fileList" :headers="headers">
              <el-button type="primary" icon="el-icon-upload2" class="button2" size="mini">
                批量导入
              </el-button>
            </el-upload>

            <el-button size="mini" type="primary" @click="exportExcel" class="button2"
              style="margin-right: 10px;float: right">
              模板导出
            </el-button>

          </el-form>

        </el-row>
      </div>

      <div slot="body" style="margin-top:10px">
        <vxe-toolbar style="padding:10px 10px 0px 0px" custom print export :refresh="{ query: this.getDataList }">
          <!-- <template v-slot:buttons>
          </template> -->
          <template v-slot:tools>
            <vxe-button title="新增" type="submit" :circle="true" @click="addOrder()" icon="vxe-icon--plus"
              style="margin-right: 12px"></vxe-button>
          </template>
        </vxe-toolbar>

        <vxe-table slot="body" align="center" size="small" show-overflow :print-config="{}" :export-config="{}"
          highlight-current-row highlight-current-column resizable row-key :loading="dataListLoading" :data="dataList">
          <vxe-table-column title="识别码" field="erpCode" align="center" :show-overflow-tooltip="true" min-width="10%" />
          <vxe-table-column title="备件名称" field="mname" align="center" :show-overflow-tooltip="true" min-width="5%" />
          <vxe-table-column title="物料编码" field="mnum" align="center" :show-overflow-tooltip="true" min-width="5%" />
          <!-- <vxe-table-column title="ERP条码" field="erpCode" align="center" :show-overflow-tooltip="true" min-width="5%" /> -->
          <vxe-table-column title="厂家" field="bjcj" align="center" :show-overflow-tooltip="true" min-width="10%" />
          <vxe-table-column title="型号规格" field="ggxh" align="center" :show-overflow-tooltip="true" min-width="10%" />
          <vxe-table-column title="序列号" field="xlh" align="center" :show-overflow-tooltip="true" min-width="18%" />
          <vxe-table-column title="类型" field="bjlx" align="center" :show-overflow-tooltip="true" min-width="5%" />
          <vxe-table-column title="是否备件" field="isbj" align="center" :show-overflow-tooltip="true" min-width="5%" />
          <vxe-table-column title="备注" field="beizhu" align="center" :show-overflow-tooltip="true" min-width="5%" />
          <vxe-table-column title="创建人" field="createman" align="center" :show-overflow-tooltip="true" min-width="5%" />
          <vxe-table-column title="创建时间" field="createDate" align="center" :show-overflow-tooltip="true"
            min-width="10%" />

          <vxe-table-column fixed="right" header-align="center" align="center" width="260" title="操  作">
            <template slot-scope="scope">
              <el-button size="mini" type="text" icon="el-icon-full-screen" label="生成二维码" @click="getQRcode(scope.row)">
                生成二维码
              </el-button>
              <el-button size="mini" type="text" icon="el-icon-full-screen" label="修 改" @click="editHandle(scope.row)">修
                改
              </el-button>
              <el-button size="mini" type="text" icon="el-icon-full-screen" label="删 除"
                @click="deleteHandle(scope.row)">删
                除
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>

        <vxe-pager slot="footer" perfect size="small" :current-page="current" :page-size="size" :total="total" :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]" @page-change="currentChangeHandle"></vxe-pager>
      </div>
    </single-page>
  </article>
</template>

<script>
  import QRcode from "../../superTools/qrcode/wbqrcode";
  import editWarehouseBarcode from "../components/editWarehouseBarcode";
  import * as XLSX from "xlsx";

  export default {
    name: "WarehouseBarcode",
    data() {
      return {
        dataList: [],
        dataListLoading: false,
        currentOrgGroupId: "",
        current: 1,
        size: 18,
        total: 0,
        //message实例容器  用于关闭上一个message
        messageBox: null,
        dataListSelectionsId: "",
        dataListSelectionsName: "",
        isAloneDelete: "",
        WBNum: "",
        formInline: {
          erpCode: '',
          mname: '',
          ggxh: '',
          xlh: '',
          bjlx: '',
          isbj: '是'
        },
        fileType: ["xls", "xlsx"],
        filename: "",
        tableData: [],
        tableHead: [],
      };
    },
    components: {
      QRcode,
      editWarehouseBarcode,
    },

    created() {
      this.getDataList();
    },
    methods: {
      // 每页数
      sizeChangeHandle(val) {
        this.size = val;
        this.current = 1;
        this.getDataList();
      },
      //分页改变
      currentChangeHandle({ type, currentPage, pageSize }) {
        if (type === "current") {
          this.current = currentPage;
          this.getDataList();
        } else {
          this.sizeChangeHandle(pageSize);
        }
      },

      refresh() {
        this.getDataList();
      },

      onChange(file, fileList) {
        //保留原始文件名称
        this.filename = file.name;
        //如果文件名太长，截取显示
        var fn = file.name;
        if (fn.length > 10) {
          var hzwz = fn.lastIndexOf(".");
          var hz = fn.substr(hzwz);
          fn = fn.slice(0, 8) + "***" + hz;
          file.name = fn;
        }
        // console.log(file, fn);
        if (this.beforeUpload(file)) {
          this.readExcel(file);
        }
      },

      //上传前校验
      beforeUpload(file) {
        if (file.type != "" || file.type != null || file.type != undefined) {
          //截取文件后缀,判断文件类型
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
            this.$message.error("上传的文件格式不正确!");
            return false;
          }
        }
      },

      //读取Excel数据
      readExcel(rawFile) {
        const fileReader = new FileReader();
        console.log("rawFile:" + JSON.stringify(rawFile));
        fileReader.onload = (ev) => {
          try {
            const data = ev.target.result;
            console.log("data:" + JSON.stringify(data));
            const workbook = XLSX.read(data, { type: "binary" });
            const params = [];
            //取对应表生成JSON表格内容
            workbook.SheetNames.forEach((item) => {
              debugger
              params.push({
                name: item,
                dataList: XLSX.utils.sheet_to_json(workbook.Sheets[item]),
              });
              this.tableData.push(
                XLSX.utils.sheet_to_json(workbook.Sheets[item])
              );
            });

            console.log(
              "params[0].dataList:" + JSON.stringify(params[0].dataList)
            );
            this.upload(params[0].dataList);
            //表头无合并情况
            if (this.tableData.length > 0) {
              //获取Excel中第一个表格数据tableData[0][0],并且将表头提取出来
              for (const key in this.tableData[0][0]) {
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

      //数据传递到后台
      upload(datalist) {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/WarehouseBarcode/upload"),
          method: "post",
          data: this.appHttp.adornParams(datalist),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message({
              message: data.msg,
              type: "success",
            });
            this.getDataList();
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      },

      getDataList() {
        this.dataList = [];
        this.dataListLoading = true;
        this.appHttp({
          url: this.appHttp.adornAppUrl("/WarehouseBarcode"),
          method: "get",
          params: this.appHttp.adornParams({
            current: this.current,
            size: this.size,
            formInline: JSON.stringify(this.formInline),
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            if (data.page !== undefined) {
              this.dataList = data.page.records;
              this.total = data.page.total;
              for (let i = 0; i < this.dataList.length; i++) {
                this.dataList[i].isbj = this.dataList[i].isbj === "1" ? '是' : '否'
              }
            } else {
              this.dataList = [];
              this.total = 0;
            }
          } else {
            this.dataList = [];
          }
          this.dataListLoading = false;
        });
      },

      //生成二维码
      getQRcode(row) {
        var tagec = row.erpCode;
        var tagggxh = row.ggxh;
        var tagmname = row.mname;
        var tagxlh = "";
        if (typeof row.xlh != "undefined") {
          tagxlh = row.xlh;
        }
        var tagmn = "";
        if (typeof row.mnum != "undefined") {
          tagmn = row.mnum;
        }
        var qcstr = row.erpCode
        var tagbjcj = row.bjcj
        this.$nextTick(() => {
          this.$refs.qrcode.getQRcodes(
            row.erpCode,
            tagec,
            qcstr,
            tagggxh,
            tagxlh,
            tagmn,
            tagbjcj,
            tagmname
          );
        });
      },

      //新增单据
      addOrder() {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/WarehouseBarcode/getWBNo"),
          method: "get",
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.WBNum = data.WBNum;
            this.$nextTick(() => {
              this.$refs.editWarehouseBarcode.initSet("0", this.WBNum, "");
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      },

      //修改单据
      editHandle(row) {
        console.log(row);
        this.appHttp({
          url: this.appHttp.adornAppUrl("/WarehouseBarcode/checkUpdate"),
          method: "put",
          data: this.appHttp.adornParams(row),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.$nextTick(() => {
              this.$refs.editWarehouseBarcode.initSet("1", row.erpCode, row);
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.mes);
          }
        });
      },

      //删除方法
      deleteHandle(row) {
        //console.log("row:" + JSON.stringify(row.id));
        let names = row.mname;
        this.$confirm("p", "提示", {
          message: `
                        <p style="word-wrap:break-word">
                        您确定要对物料名称为&nbsp ${names} &nbsp的信息进行删除操作?
                        </p>
                    `,
          dangerouslyUseHTMLString: true,
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(() => {
            this.appHttp({
              url: this.appHttp.adornAppUrl("/WarehouseBarcode"),
              method: "delete",
              data: this.appHttp.adornData(row),
            }).then((result) => {
              let data = result.data;
              if (data && data.code === 40000) {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message({
                  message: "删除成功",
                  type: "success",
                  //duration: 1500,
                  onClose: () => { },
                });
                this.getDataList();
              } else {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message.error(data.mes);
              }
            });
          })
          .catch(() => { });
      },

      //重写导出
      exportExcel() {
        this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        this.appHttp({
          url: this.appHttp.adornAppUrl("/WarehouseBarcode/exportData"),
          method: "post",
          responseType: 'blob',
          data: this.appHttp.adornParams({}),
        }).then((res) => {
          const url = URL.createObjectURL(new Blob([res.data]))
          const link = document.createElement('a')
          link.href = url
          link.download = "备件导出模板" + ".xlsx"
          link.click()
          this.messageBox && this.messageBox.close()
          this.messageBox = this.$message({
            message: '数据导出成功',
            type: 'success',
          })
        }
        );
      },
    },
  };
</script>

<style>
  .button2 {
    color: #fff;
    background-color: #2d6be9;
    width: 110px;
  }
</style>