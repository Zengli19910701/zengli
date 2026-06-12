<template>
  <article class="bac">
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <single-page>
      <!-- <div slot="header">
        <vxe-toolbar
          style="height: 35px; margin-right: 1%"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
        </vxe-toolbar>
      </div> -->
      <div slot="header" style="padding-top: 10px">
        <el-form :inline="true" :model="formDataList" label-width="87px">
          <el-form-item label="请扫码" prop="code">
            <el-input
              class="input"
              style="width: 400px"
              type="textarea"
              v-model="formDataList.code"
            ></el-input>
            &nbsp;&nbsp; &nbsp;<el-button
              type="success"
              class="button3"
              size="mini"
              @click="deleteCode"
              >清空
            </el-button></el-form-item
          >
          <br />
          <el-form-item>
            &nbsp;&nbsp; &nbsp;<el-button
              type="success"
              class="button3"
              size="mini"
              @click="resdText"
              >读取</el-button
            >
            <!-- &nbsp;&nbsp; &nbsp;<el-button
              type="success"
              class="button2"
              size="mini"
              round
              :disabled="this.buttonFlag == 0"
              @click="saveText"
              >保存
            </el-button> -->
          </el-form-item>
          &nbsp;
          <el-button
            type="primary"
            style="float: right; margin-right: 1%"
            size="mini"
            class="button2"
            @click="zbHandle()"
            >执行
          </el-button>
        </el-form>
      </div>

    <div slot="body">
      <vxe-toolbar
      style="padding:10px 10px 0px 0px"
       custom print export :refresh="{ query: this.getDataList }">
        </vxe-toolbar>
      <vxe-table
        slot="body"
        align="center"
        size="mini"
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
        <vxe-table-column type="seq" title="序号" width="60"></vxe-table-column>
        <vxe-table-column
          title="aid"
          field="aid"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="whid"
          field="whid"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column title="业务类型" field="type" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.type == '1'" type="success" effect="dark"
              >出库</el-tag
            >
            <el-tag v-if="scope.row.type == '0'" effect="dark">入库</el-tag>
            <el-tag v-if="scope.row.type == '2'" type="warning" effect="dark"
              >借用</el-tag
            ><el-tag v-if="scope.row.type == '3'" type="warning" effect="dark"
              >领用</el-tag
            >
            <el-tag v-if="scope.row.type == '4'" type="warning" effect="dark"
              >归还</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="库房"
          field="whName"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="库位编码"
          field="psname"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料条码"
          field="erpcode"
          :show-overflow-tooltip="true"
          sortable
        >
        </vxe-table-column>
        <vxe-table-column
          title="数量"
          field="qty"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="图号"
          field="arCodice"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="规格型号"
          field="ggxh"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="操作人"
          field="fsuser"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="150"
          title="操作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              title="修改"
              icon="el-icon-edit"
              @click="updateHandle(scope.row.aid)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="撤销"
              icon="el-icon-refresh-left"
              @click="deleteHandle(true, scope.row.aid)"
              >撤销
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
      </div>
      <!-- <vxe-pager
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
      ></vxe-pager> -->
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../components/wareAppscanwin";

export default {
  name: "wareAppscan",
  data() {
    return {
      maCodiceData: [],
      formDataList: {
        code: "",
      },
      activeName: ["model"],
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  components: {
    addOrUpdate,
  },
  created() {
    this.getDataList();
  },
  methods: {
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareAppscan/getPre"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataList = data.map.pageList;
            console.log("this.dataList:" + JSON.stringify(this.dataList));
          } else {
            this.dataList = [];
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },

    deleteCode() {
      this.formDataList.code = "";
    },

    updateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
      //this.getDataList();
    },

    resdText() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareAppscan/readCode"),
        method: "get",
        params: this.appHttp.adornParams({
          readCode: this.formDataList.code,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          this.formDataList.code = "";
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    zbHandle() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareAppscan/dealWare"),
        method: "get",
        params: this.appHttp.adornParams({
          dataList: JSON.stringify(this.dataList),
          userId: this.userInfo.user.userName,
          whid: this.formDataList.whid,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.getDataList();
          this.formDataList.code = "";
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    deleteHandle(isAloneDelete, id) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      let ids = id;
      console.log("eeeeeeeeeeeeeeeeee:" + id);
      if (ids == null || ids == "") {
        alert("找不到数据id！");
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
            url: this.appHttp.adornAppUrl("/wareAppscan"),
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
  },
};
</script>

<style scoped>
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

.el-button--mini,
.el-button--mini.is-round {
  padding: 7px 1px;
}
.button {
  color: #2d6be9;
  background-color: #eaf0fc;
  border-color: #eaf0fc;
  width: 80px;
}
.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 90px;
}
.button3 {
  color: black;
  border-color: rgb(197, 195, 195);
  background-color: #fff;
  width: 90px;
}
.kg {
  width: 170px;
  height: 80px;
}
.bac {
  background-color: white;
  margin-right: 1%;
  margin-top: 1%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.textinput {
  width: 170px;
}
</style>