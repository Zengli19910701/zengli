<template>
  <article>
    <!-- 弹窗-->
    <QRcode ref="qrcode" @refreshDataList="getQRcode"></QRcode>
    <editPorder ref="editPorder" @refresh="refresh"></editPorder>
    <single-page>
      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:tools>
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrder()"
              icon="vxe-icon--plus"
              style="margin-right: 12px"
            ></vxe-button>
          </template>
          </vxe-toolbar>

          <el-form :inline="true"  style="margin-top:-53px;">
             <el-form-item>
                <el-input
                  placeholder="请输入工号名称/订单号等进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                 style="width: 380px;"
                  @keyup.enter.native="getDataList"
                >
                  </el-input>
              </el-form-item>

                  <vxe-button
                    class="searchicon"
                    icon="el-icon-search"
                    @click="getDataList"
                  ></vxe-button>
            
                <el-button-group>
                  <el-tooltip
                    class="refreshicon"
                    content="重置刷新"
                    placement="top-start"
                    effect="light"
                  >
                    <el-button
                      class="reset-btn"
                      type="media"
                      size="small"
                      icon="el-icon-refresh"
                      @click="refresh()"
                    >
                    </el-button>
                  </el-tooltip>
                </el-button-group>
          </el-form>
      </div>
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
          title="订单号"
          field="fnumber"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="工号名称"
          field="proname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="物料编码"
          field="materialno"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="物料名称"
          field="materialname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="10%"
        />
        <vxe-table-column
          title="图号"
          field="th"
          align="center"
          :show-overflow-tooltip="true"
          min-width="18%"
        />
        <vxe-table-column
          title="数  量"
          field="qty"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          title="净 重"
          field="weight"
          align="center"
          :show-overflow-tooltip="true"
          min-width="5%"
        />
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="260"
          title="操  作"
        >
          <template slot-scope="scope">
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
              icon="el-icon-full-screen"
              label="修 改"
              @click="editHandle(scope.row)"
              >修 改
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-full-screen"
              label="删 除"
              @click="deleteHandle(scope.row)"
              >删 除
            </el-button>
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
    </single-page>
  </article>
</template>

<script>
import QRcode from "../../superTools/qrcode/wlqrcode";
import editPorder from "../components/editPlannerOrder";

export default {
  name: "ERPPLannerOrder",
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
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      qrNum: "",
    };
  },
  components: {
    QRcode,
    editPorder,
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

    refresh() {
      this.search = "";
      this.getDataList();
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/handlQR"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          // console.log(JSON.stringify(data.page.records));
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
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
      //console.log(JSON.stringify("row:" + row.id));
      var tagstr = "[识别码]  " + row.fnumber;
      var taggh = "[工号]  " + row.proname;
      var tagmc = "[名称]  " + row.materialname;
      var tagth = "[图号] " + "";
      if (typeof row.th != "undefined") {
        tagth = "[图号] " + row.th;
      }
      var qcstr =
        "fnumber:" +
        row.fnumber +
        ",cfproname:" +
        row.proname +
        ",materialname:" +
        row.materialname +
        ",cfdrawingno:" +
        row.th +
        ",fqty:" +
        row.qty +
        ",cfnetweight:" +
        row.weight;
      this.$nextTick(() => {
        this.$refs.qrcode.getQRcodes(
          row.fnumber,
          tagstr,
          qcstr,
          taggh,
          tagmc,
          tagth
        );
      });
    },

    //新增单据
    addOrder() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/handlQR/getHandlQRNo"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.qrNum = data.qrNum;
          this.$nextTick(() => {
            this.$refs.editPorder.initSet("0", this.qrNum, "");
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    //修改单据
    editHandle(row) {
      this.$nextTick(() => {
        this.$refs.editPorder.initSet("1", row.fnumber, row);
      });
    },

    //删除方法
    deleteHandle(row) {
      //console.log("row:" + JSON.stringify(row.id));
      let names = row.materialname;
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
            url: this.appHttp.adornAppUrl("/handlQR"),
            method: "delete",
            data: this.appHttp.adornData(row.id),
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
  },
};
</script>
