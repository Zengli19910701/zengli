<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <!-- 生成条码 -->
    <barcode ref="barcode" @refresh="refresh"></barcode>

    <single-page>
      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
 <template v-slot:tools>
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrUpdateHandle()"
              icon="vxe-icon--plus"
              style="margin-right:10px"
            ></vxe-button>
            <vxe-button
              title="批量删除"
              type="submit"
              :circle="true"
              icon="el-icon-delete"
              @click="deleteHandle(false, '', '')"
              :disabled="dataListSelectionsId.length <= 0"
              style="margin-right: 12px"
              v-if="false"
            ></vxe-button>
          </template>
</vxe-toolbar>

       <el-form :inline="true"  style="margin-top:-53px;"  @submit.native.prevent>
             <el-form-item>
           
                <el-input
                  placeholder="请输入批次号/单件编号进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                   style="width: 380px;"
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
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
        :data="dataList"
      >
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column>
        <!-- <vxe-table-column title="ID" field="id" :show-overflow-tooltip="true" width="80">
        </vxe-table-column> -->
        <vxe-table-column
          title="批次号"
          field="olCodice"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单件编号"
          field="singleNo"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="顺序号"
          field="orderno"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="ERP条码"
          field="erpCode"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否有效"
          field="isVaild"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
          <template slot-scope="scope">
            <p v-if="scope.row.isVaild === '1'" style="color: #05be50">
              ● 有效
            </p>
            <p v-if="scope.row.isVaild === '0'" style="color: red">● 无效</p>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="是否合格"
          field="cstatus"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
          <template slot-scope="scope">
            <p v-if="scope.row.cstatus === '1'" style="color: #05be50">
              ● 合格
            </p>
            <p v-if="scope.row.cstatus === '0'" style="color: red">● 不合格</p>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="报工id"
          field="fbId"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="返工次数"
          field="fgTimes"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="不合格次数"
          field="bhTimes"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单件状态"
          field="olsStatus"
          :show-overflow-tooltip="true"
          min-width="10%"
        >
          <template slot-scope="scope">
            <p v-if="scope.row.olsStatus === '0'">提交首件检验</p>
            <p v-if="scope.row.olsStatus === '5'">首件通过</p>
            <p v-if="scope.row.olsStatus === '10'">首件不通过</p>
            <p v-if="scope.row.olsStatus === '15'">自检中</p>
            <p v-if="scope.row.olsStatus === '20'">专检中</p>
            <p v-if="scope.row.olsStatus === '25'">流检中</p>
            <p v-if="scope.row.olsStatus === '35'">返工</p>
            <p v-if="scope.row.olsStatus === '40'">返修</p>
          </template>
        </vxe-table-column>

        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="240"
          title="操 作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-full-screen"
              label="条码"
              @click="getBarcode(scope.row)"
              >条码
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="修改"
              icon="el-icon-edit"
              @click="addOrUpdateHandle(scope.row.id)"
              v-if="false"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              icon="el-icon-delete"
              @click="deleteHandle(true, scope.row.id, scope.row.singleNo)"
              v-if="false"
              >删除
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
​
<script>
import addOrUpdate from "../components/Addsingle";
import barcode from "../../../superTools/barCode/barcode";

export default {
  name: "Singleinfo",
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
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  components: {
    addOrUpdate,
    barcode,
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
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].singleNo);
      }
    },
    refresh() {
      this.search = "";
      this.getDataList();
    },

    //生成条码
    getBarcode(row) {
      var tagstr = "条码：" + row.singleNo;
      this.$nextTick(() => {
        this.$refs.barcode.init(row.singleNo, tagstr);
      });
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basSingleinfo"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log(data);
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
    // 新增 / 修改
    addOrUpdateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
    },

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
      let ids = isAloneDelete ? [id] : this.dataListSelectionsId;
      let names = isAloneDelete ? [name] : this.dataListSelectionsName;
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对单件编号为&nbsp ${names.join(
                          ", "
                        )} &nbsp进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/basSingleinfo"),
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
</style>
