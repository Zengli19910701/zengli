<template>
  <el-dialog
    :title="'刀工具新增'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1100px"
    append-to-body
  >
    <div>
      <div>
        <el-form :inline="true">
          &nbsp; &nbsp;
          <el-form-item>
            <el-input
              placeholder="请输入编号/名称/规格型号进行搜索"
              size="small"
              v-model.trim="search"
              clearable
              style="margin-right: 10px; width: 80%"
            >
              <el-button
                slot="append"
                icon="el-icon-search"
                @click="onQue"
              ></el-button> </el-input
            ><el-button-group>
              <el-tooltip
                class="item"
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
          </el-form-item>
          <el-button
            type="primary"
            round
            size="mini"
            class="button2"
            @click="AddDgj()"
            >添加
          </el-button>
          <el-button
            type="primary"
            round
            size="mini"
            class="button2"
            @click="qxbtn()"
            style="margin-right: 12px"
            >取消
          </el-button>
        </el-form>
        <vxe-table
          style="width: 1005px; margin-left: 2%"
          align="center"
          size="mini"
          show-overflow
          export-config
          highlight-current-row
          highlight-current-column
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
          resizable
          row-key
          border
          :loading="dataListLoading"
          :edit-config="{ trigger: 'click', mode: 'row' }"
          :data="dataList"
        >
          <vxe-table-column type="checkbox" width="60" />
          <vxe-table-column field="maNumber" title="名称"></vxe-table-column>
          <vxe-table-column
            field="materialNumber"
            title="编码"
          ></vxe-table-column>
          <vxe-table-column field="wlToolGg" title="规格"></vxe-table-column>
          <vxe-table-column field="wlToolDept" title="品牌"></vxe-table-column>
          <vxe-table-column field="wlToolSl" title="数量"></vxe-table-column>
          <vxe-table-column
            title="配送数量"
            field="qtyps"
            :edit-render="{}"
            :show-overflow-tooltip="true"
          >
            <template #edit="{ row }">
              <vxe-input v-model="row.qtyps" type="text"></vxe-input>
            </template>
          </vxe-table-column> </vxe-table
        ><vxe-pager
          style="margin-right: 34px; margin-left: 2%"
          slot="footer"
          perfect
          size="small"
          @page-change="currentChangeHandle"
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
        ></vxe-pager>
      </div>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: "addOrUpdate",
  data() {
    return {
      search: "",
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      setaListSelectionsId: "",
      //fsearchModel: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      //勾选传到后台的数据
      paramss: [],
    };
  },
  mounted() {
    this.smid = this.$route.query.id;
  },
  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.onQue();
    },

    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        console.log("12345689" + this.current);
        this.onQue();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.paramss = [];
      for (let i = 0; i < val.records.length; i++) {
        this.paramss.push(val.records[i]);
      }
    },

    //查询所在部门的刀工具库
    onQue() {
      this.visible = true;
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/taskOperate/getKniftoolsBydept"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          // console.log("data.page.records:" + JSON.stringify(data));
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
    //点击 添加
    AddDgj() {
      var msg = "";
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.paramss.length == 0) {
        msg = "请勾选要添加的刀工具信息!";
        this.$message.error(msg);
        return;
      }
      for (var p in this.paramss) {
        if (
          this.paramss[p].qtyps === "" ||
          this.paramss[p].qtyps === undefined ||
          this.paramss[p].qtyps === "0"
        ) {
          msg = "请填写[" + this.paramss[p].maNumber + "]配送数量！";
          this.$message.error(msg);
          return;
        }
      }
      //console.log("123456paramss" + JSON.stringify(this.paramss));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/processTools/addList"),
        method: "get",
        params: this.appHttp.adornParams({
          paramss: JSON.stringify(this.paramss),
          smid: this.smid,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            onClose: () => {},
          });
          this.visible = false;
          this.$emit("refreshDataList");
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    qxbtn() {
      this.visible = false;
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
.bac {
  background-color: white;
  margin-top: 1%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.textinput {
  width: 155px;
}
</style>