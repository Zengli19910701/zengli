<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                  placeholder="请输入工号编码/订单号进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="margin-right: 10px; width: 80%"
                >
                  <el-button
                    slot="append"
                    icon="el-icon-search"
                    @click="getDataList"
                  ></el-button>
                </el-input>
                <el-button-group>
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
              </el-col>
            </el-row>
          </template>
          <!-- <template v-slot:tools>
            <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                        icon="vxe-icon--plus"></vxe-button>
            <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"
                        :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
          </template> -->
        </vxe-toolbar>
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
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
      >
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="订单状态"
          field="rcCodseq"
          align="center"
          min-width="8%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.rcCodseq === 1" type="danger" effect="dark"
              >未确认</el-tag
            >
            <el-tag v-if="scope.row.rcCodseq === 0" type="success" effect="dark"
              >确认</el-tag
            >
          </template>
        </vxe-table-column>
        <!-- <vxe-table-column title="订单描述" field="rcId" :show-overflow-tooltip="true" min-width="8%">
        </vxe-table-column> -->
        <vxe-table-column
          title="工号编码"
          field="rcCocodice"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号名称"
          field="coDescom"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="主承制部门"
          field="deptName"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="订单号"
          field="rcCodice"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="创建时间"
          field="createtime"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="BOM序号"
          field="bomOrder"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零部件图号"
          field="rcArcodice"
          :show-overflow-tooltip="true"
          min-width="15%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零部件名称"
          field="materialName"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零组件名称"
          field="arDesart"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料编码"
          field="arUdm2"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="订单状态"
          field="srCodice"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="数量"
          field="rcQta"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="船检钢印标识"
          field="boatcheckState"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计调员"
          field="distapcher"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="技术员"
          field="rounter"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="关重属性"
          field="weights"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.weights == 1" type="danger" effect="dark"
              >x</el-tag
            >
            <el-tag v-if="scope.row.weights == 0" type="success" effect="dark"
              >√</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="BOM路径"
          field="bomUrl"
          :show-overflow-tooltip="true"
          min-width="30%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="二级部套编码"
          field="partno2"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="成本对象编码"
          field="objectCode"
          :show-overflow-tooltip="true"
          min-width="15%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="物料属性"
          field="ctCodice"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="炉批号"
          field="batchno"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计划开始日期"
          field="rcDtinprv"
          :show-overflow-tooltip="true"
          min-width="10%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计划结束日期"
          field="rcDtcons"
          :show-overflow-tooltip="true"
          min-width="10%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="销售子订单编号"
          field="rcNumriga"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号编码"
          field="rcCocodice"
          :show-overflow-tooltip="true"
          min-width="15%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工艺路线编码"
          field="rcSottocom"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="分解最大层级"
          field="rcColor"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="生成可考虑库存"
          field="rcEsplosa"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.rcEsplosa == 1" type="danger" effect="dark"
              >x</el-tag
            >
            <el-tag v-if="scope.row.rcEsplosa == 0" type="success" effect="dark"
              >√</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="匹配物料"
          field="replaceType"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.replaceType == 1"
              type="danger"
              effect="dark"
              >x</el-tag
            >
            <el-tag
              v-if="scope.row.replaceType == 0"
              type="success"
              effect="dark"
              >√</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="零件消耗程度"
          field="rcHold"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.rcHold == 1" type="danger" effect="dark"
              >x</el-tag
            >
            <el-tag v-if="scope.row.rcHold == 0" type="success" effect="dark"
              >√</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="最大使用程度"
          field="rcIndipendente"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="补投类型"
          field="btType"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="APS排产优先级"
          field="weighaps"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="备注"
          field="beizhu"
          :show-overflow-tooltip="true"
          min-width="8%"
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
              title="查看"
              @click="addOrUpdateHandle(scope.row.rcId)"
              >查看
            </el-button>
            <!-- <el-button
                size="mini"
                type="text"
                title="修改"
                @click="addOrUpdateHandle(scope.row.rcId)">修改
            </el-button> -->
            <!-- <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.rcCodice,scope.row.rcArcodice)">删除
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
    </single-page>
  </article>
</template>
​
<script>
import addOrUpdate from "../components/AddProOrder";

export default {
  name: "ProOrder",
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

    refresh() {
      this.search = "";
      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].rcCodice);
        this.dataListSelectionsName.push(val.records[i].rcArcodice);
      }
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/proOrder"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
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
                        您确定要对订单号为&nbsp ${names.join(
                          ", "
                        )} &nbsp的项目信息进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/proOrder"),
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
