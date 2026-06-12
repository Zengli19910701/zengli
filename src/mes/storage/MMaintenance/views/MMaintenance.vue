<template>
  <article class="bac">
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <QRcode ref="qrcode" @refreshDataList="getQRcode"></QRcode>
    <barcode ref="barcode" @refresh="getDataList"></barcode>

    <single-page>
      <div slot="header">
        <vxe-toolbar
          style="height: 42px; padding-right: 10px"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
        </vxe-toolbar>

        <el-form
          :inline="true"
          :model="formDataList"
          label-width="87px"
          style="padding-top: 15px"
        >
          <el-form-item label="工号名称" prop="CODESCOM">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.CODESCOM"
              style="width: 90%"
              placeholder="请输入工号名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料名称" prop="MNAME">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.MNAME"
              style="width: 90%"
              placeholder="请输入物料名称"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="物料编码" prop="MNUM">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.MNUM"
              style="width: 90%"
              placeholder="请输入物料编码"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="规格型号" prop="GGXH">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.GGXH"
              style="width: 90%"
              placeholder="请输入规格型号"
              @keyup.enter.native="onSubmit"
            >
            </el-input> </el-form-item
          ><el-form-item label="图号" prop="ARCODICE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ARCODICE"
              style="width: 90%"
              placeholder="请输入图号"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-form-item label="条码/二维码" prop="ERPCODE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.ERPCODE"
              style="width: 90%"
              placeholder="请输入条码/二维码"
              @keyup.enter.native="onSubmit"
            >
            </el-input> </el-form-item
          ><el-form-item label="批次" prop="OLCODICE">
            <el-input
              class="textinput"
              clearable
              v-model="formDataList.OLCODICE"
              style="width: 90%"
              placeholder="请输入批次"
              @keyup.enter.native="onSubmit"
            >
            </el-input>
          </el-form-item>
          <el-button
            type="primary"
            icon="el-icon-search"
            round
            size="mini"
            @click="onSubmit"
            style="margin-left: 410px"
            >查 询
          </el-button>
          <el-button
            type="primary"
            icon="el-icon-plus"
            round
            size="mini"
            style="margin-left: 30px"
            @click="AddHandle('', '')"
            >新 增
          </el-button>
          <!-- <el-button
            type="primary"
            icon="el-icon-download"
            round
            size="mini"
            style="margin-left: 30px"
            @click="download()"
            >下载模板
          </el-button>
          <el-upload
            style="float: right"
            action
            :on-change="onChange"
            :auto-upload="false"
            :show-file-list="true"
            :limit="1"
            :file-list="fileList"
            :headers="headers"
          > -->
            <!-- <el-button
              type="primary"
              icon="el-icon-upload2"
              round
              size="mini"
              style="margin-right: 120px"
              >批量导入
            </el-button> -->
          </el-upload>
        </el-form>
      </div>
      <vxe-table
        slot="body"
        align="center"
        size="mini"
        show-overflow
        export-config
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        border
        :loading="dataListLoading"
        :data="dataList"
      >
        <vxe-table-column
          title="id"
          field="id"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          field="erpcode"
          title="条码/二维码"
        ></vxe-table-column>
        <vxe-table-column field="olcodice" title="批次号"></vxe-table-column>
        <vxe-table-column field="codescom" title="工号名称"></vxe-table-column>
        <vxe-table-column field="arcodice" title="图号"></vxe-table-column>
        <vxe-table-column field="mname" title="物料名称"></vxe-table-column>
        <vxe-table-column field="ggxh" title="规格型号"></vxe-table-column>
        <vxe-table-column field="mnum" title="物料编码"></vxe-table-column>
        <vxe-table-column field="param1" title="参数1"></vxe-table-column>
        <vxe-table-column field="param2" title="参数2"></vxe-table-column>
        <vxe-table-column field="param3" title="参数3"></vxe-table-column>
        <vxe-table-column
          field="createdate"
          title="创建日期"
          :formatter="FormData"
        ></vxe-table-column>
        <vxe-table-column field="name" title="创建人"></vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="320"
          title="操作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-edit"
              title="修改"
              @click="AddHandle(scope.row.id, scope.row.createman)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-set-up"
              label="生成条码"
              @click="getBarcode(scope.row)"
              >生成条码
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-full-screen"
              label="生成二维码"
              @click="getQRcode(scope.row)"
              >生成二维码
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-delete"
              title="删除"
              @click="delHandle(true, scope.row.id, scope.row.createman)"
              >删除
            </el-button>
          </template>
        </vxe-table-column></vxe-table
      ><vxe-pager
        style="margin-right: 40px"
        slot="footer"
        perfect
        size="small"
        :current-page="current"
        :page-size="size"
        :total="total"
        :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]"
        @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../compinents/AddMMaintenance";
import QRcode from "../../../superTools/qrcode/qrcode";
import barcode from "../../../superTools/barCode/barcode";
import XEAjax from "xe-ajax";
//import XLSX from ""
import Utils from "@/utils.js";

export default {
  name: "MMaintenance",
  data() {
    return {
      formDataList: {
        CODESCOM: "",
        MNAME: "",
        MNUM: "",
        GGXH: "",
        ARCODICE: "",
        ERPCODE: "",
        OLCODICE: "",
      },
      dataList: [],
      file: {},
      headers: { "Content-Type": "multipart/form-data" },
      fileType: ["xls", "xlsx"],
      filename: "",
      fileData: { name: "", size: "" },
      fileList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 15,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      isAloneDelete: "",
    };
  },
  components: {
    addOrUpdate,
    QRcode,
    barcode,
  },
  created() {
    //console.log("created");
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

    //下载数据模板
    download() {
      var a = document.createElement("a");
      a.href = "http://127.0.0.1:2100/znzz-szf-a/MMaintenance/download";
      a.click();
    },

    //table显示时，格式化时间类型
    FormData({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var dt = new Date(cellValue);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        var hh = dt.getHours();
        var mm = dt.getMinutes();
        var ss = dt.getSeconds();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d;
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

    //上传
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
      console.log(file, fn);
      this.fileData = file;
      if (this.beforeUpload(file)) {
        this.readExcel();
      }
    },
    readExcel() {
      //console.log(e);
      let that = this;
      const files = that.fileData;

      const fileReader = new FileReader();
      // fileReader.onload = ev =>{
      //   try{
      //     const data = ev.target.result
      //     const workbook=this.XLSX.read(data,{type:"binary"})
      //     console.log(workbook.SheetNames);

      //   }
      // }
    },

    //生成二维码
    getQRcode(row) {
      //console.log(JSON.stringify("row:" + row.id));
      var tagstr = "二维码：" + row.erpcode;
      var qcstr = "erpcode:" + row.erpcode;
      this.$nextTick(() => {
        this.$refs.qrcode.getQRcodes(row.erpcode, tagstr, qcstr);
      });
    },
    //生成条码
    getBarcode(row) {
      //console.log("row:" + JSON.stringify(row));
      var tagstr = "条码：" + row.erpcode;
      this.$nextTick(() => {
        this.$refs.barcode.init(row.erpcode, tagstr);
      });
    },

    // 新增 / 修改
    AddHandle(id, createman) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (id == null || id == "") {
        this.$nextTick(() => {
          this.$refs.addOrUpdate.init(id);
        });
      } else {
        if (createman != this.userInfo.user.userName) {
          alert("只能修改自己创建的数据！");
          return;
        }
        this.$nextTick(() => {
          this.$refs.addOrUpdate.init(id);
        });
      }
      // this.getDataList();
    },

    delHandle(isAloneDelete, id, createman) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      let ids = id;
      if (ids == null || ids == "") {
        alert("找不到数据id！");
        return;
      }
      if (createman != this.userInfo.user.userName) {
        alert("只能删除自己创建的数据！");
        return;
      }
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对数据进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/storageMaintenance"),
            method: "delete",
            data: this.appHttp.adornParams(ids),
          }).then((result) => {
            let data = result.data;
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: "操作成功",
                type: "success",
                //duration: 1500,
                onClose: () => {},
              });
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      var json = JSON.stringify(this.formDataList);
      this.appHttp({
        url: this.appHttp.adornAppUrl("MMaintenance"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          fsearchModel: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList = data.map.InfoList;
            this.total = data.map.total;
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

    onSubmit() {
      this.current = 1;
      this.getDataList();
    },
  },
};
</script>

<style scoped>
.textinput {
  width: 170px;
}
</style>