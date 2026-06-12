<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>

    <single-page>
      <div slot="header">
        <el-form :inline="true" :model="formInline">
          <div style="height: 13px"></div>

          <el-col :span="4">
            <el-select v-model="formInline.a_status" placeholder="异常状态" @change="getDataList">
              <el-option :value="''" label=""></el-option>
              <el-option :key="'已接收'" :value="'已接收'" :label="'已接收'"></el-option>
              <el-option :key="'未接收'" :value="'未接收'" :label="'未接收'"></el-option>
              <el-option :key="'已关闭'" :value="'已关闭'" :label="'已关闭'"></el-option>
              <!-- <el-option :key="'已撤销'" :value="'已撤销'" :label="'已撤销'"></el-option> -->
            </el-select>
          </el-col>

          <el-col :span="4">
            <el-select v-model="formInline.a_type" placeholder="异常类型" @change="getDataList">
              <el-option :value="''" label=""></el-option>
              <el-option :key="'设备异常'" :value="'设备异常'" :label="'设备异常'"></el-option>
              <el-option :key="'物料异常'" :value="'物料异常'" :label="'物料异常'"></el-option>
              <el-option :key="'生产异常'" :value="'生产异常'" :label="'生产异常'"></el-option>
              <el-option :key="'技术资料异常'" :value="'技术资料异常'" :label="'技术资料异常'"></el-option>
              <el-option :key="'其他异常'" :value="'其他异常'" :label="'其他异常'"></el-option>
            </el-select>
          </el-col>

          <el-form-item label="关联设备:">
            <el-input clearable v-model="formInline.ma_codice" placeholder="请输入关联设备"></el-input>
          </el-form-item>

          <el-form-item label="关联任务:">
            <el-input clearable v-model="formInline.la_id" placeholder="请输入关联任务"></el-input>
          </el-form-item>

          <el-form-item label="发起人:">
            <el-input clearable v-model="formInline.create_user" placeholder="请输入发起人"></el-input>
          </el-form-item>
          <el-button size="mini" type="primary" @click="onSubmit" icon="el-icon-search">查询</el-button>
        </el-form>
      </div>

      <vxe-table slot="body" align="center" size="mini" show-overflow :print-config="{}" :export-config="{}"
        highlight-current-row highlight-current-column resizable row-key :loading="dataListLoading" :data="dataList">
        <vxe-table-column title="序号" type="seq" width="50px"></vxe-table-column>
        <vxe-table-column title="异常状态" field="astatus" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="异常类型" field="atype" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="紧急程度" field="emDegree" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="发起人" field="createUser" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="发起时间" field="createTime" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="异常描述" field="anote" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="关联设备" field="maCodice" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="关联任务" field="laId" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="接收人" field="acceptUser" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="接收时间" field="acceptTime" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="处理意见" field="dealNote" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column fixed="right" header-align="center" align="center" title="操 作" width="150px">
          <template slot-scope="scope">
            <div v-if="scope.row.astatus === '未接收'">
              <el-button size="mini" type="text" title="接收" icon="el-icon-circle-check"
                @click="addOrUpdateHandle(scope.row.id)">接收
              </el-button>
            </div>
            <div v-else></div>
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
    </single-page>
  </article>
</template>

<script>
  import addOrUpdate from "../components/addreceive";

  export default {
    name: "Process",
    inject: ["reload"],
    data() {
      return {
        pickerOptions: {
          // disabledDate(time)
          // {
          //     return time.getTime()>Date.now();
          // },
          shortcuts: [
            {
              text: "今天",
              onClick(picker) {
                picker.$emit("pick", new Date());
              },
            },
            {
              text: "昨天",
              onClick(picker) {
                const date = new Date();
                date.setTime(date.getTime() - 3600 * 1000 * 24);
                picker.$emit("pick", date);
              },
            },
            {
              text: "一周前",
              onClick(picker) {
                const date = new Date();
                date.setTime(date.getTime() - 3600 * 1000 * 24 * 7);
                picker.$emit("pick", date);
              },
            },
          ],
        },
        disabled: true,
        formInline: {
          id: "",
          a_status: "",
          a_type: "",
          emDegree: "",
          create_user: "",
          create_time: "",
          anote: "",
          ma_codice: "",
          la_id: "",
          acceptuser: "",
          accept_time: "",
          stop: "",
          rateScore: "",
          dealNote: "",
        },
        dataList: [],
        dataListLoading: false,
        currentOrgGroupId: "",
        current: 1,
        size: 15,
        total: 0,
        //message实例容器  用于关闭上一个message
        messageBox: null,
        dataListSelectionsId: "",
        dataListSelectionsName: "",
        isAloneDelete: "",
        data: {
          path: "",
          name: "",
          title: "",
          url: "",
        },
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

      scoresHandle(id) {
        this.$refs.scores.init(id);
      },

      getDataList() {
        this.dataList = [];
        // this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        this.dataListLoading = true;
        // var json = JSON.stringify(this.formInline);

        this.appHttp({
          url: this.appHttp.adornAppUrl("/abnReceive"),
          method: "get",
          params: this.appHttp.adornParams({
            current: this.current,
            size: this.size,
            search: this.formInline,
          }),
        }).then(({ data }) => {
          console.log(JSON.stringify(data));
          if (data && data.code === 40000) {
            console.log(2, data);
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
                        您确定要对关联设备为&nbsp ${names.join(
            ", "
          )} &nbsp的异常进行删除操作?
                        </p>
                    `,
          dangerouslyUseHTMLString: true,
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(() => {
            this.appHttp({
              url: this.appHttp.adornAppUrl("/abnReceive"),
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
                  onClose: () => { },
                });
                this.getDataList();
              } else {
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message.error(data.msg);
              }
            });
          })
          .catch(() => { });
      },

      onSubmit() {
        this.getDataList();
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
    padding: 9px 7px;
  }
</style>