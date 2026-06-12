<template>
  <article class="bac" v-if="buttonFlag === '0'">
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <single-page>
      <!-- <div slot="header">
        <vxe-toolbar
          style="height: 35px"
          custom
          print
          export
          :refresh="{ query: this.getDataList }"
        >
        </vxe-toolbar>
      </div> -->
      <div slot="header" style="padding-top: 10px" class="plist">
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
              class="button2"
              size="mini"
              @click="resdText"
              >读取
            </el-button>
            &nbsp;&nbsp; &nbsp;<el-button
              type="primary"
              size="mini"
              class="button3"
              @click="AddHandle()"
              >手工添加
            </el-button>
          </el-form-item>
          <el-form-item label="库房类型" prop="whid" style="padding-left: 58%">
            <el-select
              v-model="formDataList.whid"
              filterable
              default-first-option
              placeholder="请选择库房类型"
              size="small"
              @change="selectChange"
              style="width: 90%"
            >
              <el-option
                v-for="item in whidData"
                :key="item.whid"
                :label="item.kfmc"
                :value="item.whid"
              >
              </el-option>
            </el-select>
          </el-form-item>
          &nbsp;<el-button
            type="primary"
            size="mini"
            class="button2"
            @click="zbHandle()"
            >呼叫AGV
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
          title="id"
          field="id"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="eagvpositionno"
          field="eagvpositionno"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="sagvpositionno"
          field="sagvpositionno"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="code"
          field="code"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="type"
          field="type"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="whArea"
          field="whArea"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="goodsName"
          field="goodsName"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="serialNumber"
          field="serialNumber"
          :visible="false"
        ></vxe-table-column>
        <vxe-table-column
          title="取货区域"
          field="sagvposition"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="取货站点"
          field="sagvpositionname"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="送货区域"
          field="eagvposition"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="送货站点"
          field="eagvpositionname"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="托盘规格"
          field="agvsize"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="托盘条码"
          field="stockBarcode"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="呼叫人"
          field="name"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>

        <vxe-table-column
          title="物料条码"
          field="goodsCode"
          :show-overflow-tooltip="true"
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料数量"
          field="quantity"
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
              @click="AddHandle(scope.row.id)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="撤销"
              icon="el-icon-refresh-left"
              @click="deleteHandle(true, scope.row.id)"
              >撤销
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
    </div>
    </single-page>
  </article>
</template>

<script>
import addOrUpdate from "../components/AGVCalloutWin";

export default {
  name: "AGVCallout",
  data() {
    return {
      buttonFlag: "0",
      whidData: [
        { whid: "11", kfmc: "在制品库" },
        { whid: "8", kfmc: "刀工具库" },
        { whid: "6", kfmc: "成品配套库" },
      ],
      formDataList: {
        code: "",
        whid: "",
      },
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

    //新增/修改
    AddHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
      //this.getDataList();
    },

    setButtonFlag(arg) {
      this.buttonFlag = arg;
      if (arg === "0") {
        this.getDataList();
      }
    },

    deleteCode() {
      this.formDataList.code = "";
    },

    resdText() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/readCode"),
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
      // if (this.paramss1.length == 0) {
      //   alert("请选择要撤回的记录");
      //   return;
      // }
      //console.log("123456789paramss1" + JSON.stringify(this.paramss1));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/agvCalling"),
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

    getDataList() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/getList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          // console.log(data);
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
            console.log(
              "1111111this.dataList:" + JSON.stringify(this.dataList)
            );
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

    deleteHandle(isAloneDelete, id) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      let ids = id;
      console.log(
              "eeeeeeeeeeeeeeeeee:" + id
            );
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
            url: this.appHttp.adornAppUrl("/AGVCalling"),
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

    selectChange(val) {
      this.whid = val;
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
  width: 150px;
}
.bac {
  background-color: white;
  margin-left: 0%;
  margin-top: 0%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.textinput {
  width: 170px;
}
</style>