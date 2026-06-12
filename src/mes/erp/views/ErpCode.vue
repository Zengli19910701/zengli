<template>
  <article>
    <!-- 弹窗-->
    <QRcode ref="qrcode" @refreshDataList="getQRcode"></QRcode>
    <single-page>
      <div slot="header" class="plist">
        <el-form label-width="98px" :inline="true" :model="formInline">
          <el-row style="margin-top: 20px">
            <el-form-item label="二维码" prop="erpCode">
              <el-input
                clearable
                v-model="formInline.erpCode"
                placeholder="请输入二维码"
                style="width: 170px"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="物料名称" prop="mname">
              <el-input
                clearable
                v-model="formInline.mname"
                placeholder="请输入物料名称"
                style="width: 170px"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="物料编码" prop="mnum">
              <el-input
                clearable
                v-model="formInline.mnum"
                placeholder="请输入物料编码"
                style="width: 170px"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="项目名称" prop="cocodice">
              <el-input
                clearable
                v-model="formInline.cocodice"
                placeholder="请输入项目名称"
                style="width: 170px"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="零件图号" prop="LJTH">
              <el-input
                clearable
                v-model="formInline.LJTH"
                placeholder="请输入零件图号"
                style="width: 170px"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="规格型号" prop="ggxh">
              <el-input
                clearable
                v-model="formInline.ggxh"
                placeholder="请输入规格型号"
                style="width: 170px"
              >
              </el-input>
            </el-form-item>
            <el-button
              style="background-color: #409eff; color: #fff; margin-left: 40px"
              round
              size="mini"
              type="primary"
              @click="refresh"
              icon="el-icon-search"
            >
              查 询
            </el-button>
          </el-row>
        </el-form>
      </div>

      <div slot="body" style="margin-top: 10px">
        <vxe-toolbar
          style="padding: 10px 10px 0px 0px"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
          <!-- <template v-slot:buttons>
          </template> -->
          <!-- <template v-slot:tools>
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrder()"
              icon="vxe-icon--plus"
              style="margin-right: 12px"
            ></vxe-button>
          </template> -->
        </vxe-toolbar>

        <vxe-table
          slot="body"
          align="center"
          size="small"
          show-overflow
          :print-config="{}"
          :export-config="{}"
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
        >
          <vxe-table-column
            type="seq"
            title="序号"
            min-width="4%"
          ></vxe-table-column>
          <vxe-table-column
            title="二维码"
            field="erpcode"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="物料名称"
            field="mname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="物料编码"
            field="mnum"
            align="center"
            :show-overflow-tooltip="true"
            min-width="7%"
          />
          <vxe-table-column
            title="项目名称"
            field="projectname"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="零件图号"
            field="virtualGGXH"
            align="center"
            :show-overflow-tooltip="true"
            min-width="7%"
          />
          <vxe-table-column
            title="规格型号"
            field="ggxh"
            align="center"
            :show-overflow-tooltip="true"
            min-width="8%"
          />
          <vxe-table-column
            title="材料牌号"
            field="clph"
            align="center"
            :show-overflow-tooltip="true"
            min-width="7%"
          />
          <vxe-table-column
            title="现行编码"
            field="xxbm"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="批次号"
            field="olcodice"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            title="品牌"
            field="pp"
            align="center"
            :show-overflow-tooltip="true"
            min-width="5%"
          />
          <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="120"
            title="二维码打印"
          >
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="text"
                icon="el-icon-full-screen"
                label="工装刀具"
                :disabled="scope.row.erpcode == null"
                @click="getQRcode(scope.row)"
              >
                工装刀具
              </el-button>
              <!-- <el-button
                size="mini"
                type="text"
                icon="el-icon-plus"
                label="新增"
                @click="addOrder(scope.row)"
                >新增
              </el-button> -->
              <!-- <el-button
                size="mini"
                type="text"
                icon="el-icon-edit"
                label="修改"
                :disabled="scope.row.erpcode == null"
                @click="editHandle(scope.row)"
                >修改
              </el-button> -->
              <!-- <el-button
                size="mini"
                type="text"
                icon="el-icon-delete"
                label="删除"
                :disabled="scope.row.erpcode == null"
                @click="deleteHandle(scope.row)"
                >删除
              </el-button> -->
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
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
      </div>
    </single-page>
  </article>
</template>

<script>
import QRcode from "../../superTools/qrcode/dgjcode";

export default {
  name: "ErpCode",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      WBNum: "",
      formInline: {
        erpCode: "",
        mname: "",
        mnum: "",
        cocodice: "",
        LJTH: "",
        ggxh: "",
      },
      filename: "",
      tableData: [],
      tableHead: [],
    };
  },
  components: {
    QRcode,
  },

  created() {
    //  this.getDataList();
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
      this.current = 1;
      this.getDataList();
    },

    getDataList() {
      this.dataList = [];
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.dataListLoading = true;
      var json = JSON.stringify(this.formInline);
      this.appHttp({
        url: this.appHttp.adornAppUrl("/WarehouseBarcode/getDGJlist"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          userId: this.userInfo.user.userName,
          searchModel1: json,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            console.log(JSON.stringify(this.dataList));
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
      var tagec = row.erpcode;
      var tagmnum = row.mnum;
      var tagmname = row.mname;
      var tagcoDescom = row.projectname;
      // var tagarCodice = row.arCodice;
      // var tagggxh = row.ggxh;
      var tagarCodice = "";
      if (typeof row.clph != "undefined") {
        tagarCodice = row.clph;
      }
      var tagggxh = "";
      if (typeof row.ggxh != "undefined") {
        tagggxh = row.ggxh;
      }
      var qcstr = row.erpcode;
      // var tagbjcj = row.bjcj;
      this.$nextTick(() => {
        this.$refs.qrcode.getQRcodes(
          row.erpcode,
          tagec,
          qcstr,
          tagmnum,
          tagmname,
          tagcoDescom,
          tagarCodice,
          tagggxh
        );
      });
    },

    //新增单据
    // addOrder(row) {
    //   this.appHttp({
    //     url: this.appHttp.adornAppUrl("/WarehouseBarcode/getSHNo"),
    //     method: "get",
    //   }).then(({ data }) => {
    //     if (data && data.code === 40000) {
    //       this.WBNum = data.WBNum;
    //       this.$nextTick(() => {
    //         this.$refs.editBarcodeSH.initSet("0", this.WBNum, row, row.id);
    //       });
    //     } else {
    //       this.messageBox && this.messageBox.close();
    //       this.messageBox = this.$message.error(data.msg);
    //     }
    //   });
    // },

    //修改单据
    // editHandle(row) {
    //   console.log(row);
    //   this.appHttp({
    //     url: this.appHttp.adornAppUrl("/WarehouseBarcode/checkUpdate"),
    //     method: "put",
    //     data: this.appHttp.adornParams(row),
    //   }).then(({ data }) => {
    //     if (data && data.code === 40000) {
    //       this.$nextTick(() => {
    //         this.$refs.editBarcodeSH.initSet("1", row.erpcode, row, row.aid);
    //       });
    //     } else {
    //       this.messageBox && this.messageBox.close();
    //       this.messageBox = this.$message.error(data.mes);
    //     }
    //   });
    // },

    //删除方法
    // deleteHandle(row) {
    //   //console.log("row:" + JSON.stringify(row.id));
    //   let names = row.ardesart;
    //   this.$confirm("p", "提示", {
    //     message: `
    //                     <p style="word-wrap:break-word">
    //                     您确定要对物料名称为&nbsp ${names} &nbsp的信息进行删除操作?
    //                     </p>
    //                 `,
    //     dangerouslyUseHTMLString: true,
    //     confirmButtonText: "确定",
    //     cancelButtonText: "取消",
    //     type: "warning",
    //   })
    //     .then(() => {
    //       this.appHttp({
    //         url: this.appHttp.adornAppUrl("/WarehouseBarcode/delete1"),
    //         method: "delete",
    //         data: this.appHttp.adornData(row),
    //       }).then((result) => {
    //         let data = result.data;
    //         if (data && data.code === 40000) {
    //           this.messageBox && this.messageBox.close();
    //           this.messageBox = this.$message({
    //             message: "删除成功",
    //             type: "success",
    //             //duration: 1500,
    //             onClose: () => {},
    //           });
    //           this.getDataList();
    //         } else {
    //           this.messageBox && this.messageBox.close();
    //           this.messageBox = this.$message.error(data.mes);
    //         }
    //       });
    //     })
    //     .catch(() => {});
    // },

    // //重写导出
    // exportExcel() {
    //   this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    //   this.appHttp({
    //     url: this.appHttp.adornAppUrl("/WarehouseBarcode/exportData"),
    //     method: "post",
    //     responseType: "blob",
    //     data: this.appHttp.adornParams({}),
    //   }).then((res) => {
    //     const url = URL.createObjectURL(new Blob([res.data]));
    //     const link = document.createElement("a");
    //     link.href = url;
    //     link.download = "备件导出模板" + ".xlsx";
    //     link.click();
    //     this.messageBox && this.messageBox.close();
    //     this.messageBox = this.$message({
    //       message: "数据导出成功",
    //       type: "success",
    //     });
    //   });
    // },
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