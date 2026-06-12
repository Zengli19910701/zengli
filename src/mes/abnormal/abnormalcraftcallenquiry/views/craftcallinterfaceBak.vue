<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>

    <single-page>
      <div slot="header">
        <el-form :inline="true" :model="formInline">
          <div style="height: 13px"></div>
          <el-col :span="4">
            <el-form-item label="类别:">
              <el-select v-model="formInline.a_class" placeholder="---请选择---" @change="getDataList">
                <el-option :value="''" label=""></el-option>
                <el-option :key="'优化建议'" :value="'优化建议'" :label="'优化建议'"></el-option>
                <el-option :key="'技术配合需求'" :value="'技术配合需求'" :label="'技术配合需求'"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="4">
            <el-form-item label="分类:">
              <el-select v-model="formInline.a_type" placeholder="---请选择---" @change="getDataList">
                <el-option v-for="item in classOption" :key="item.value" :label="item.label" :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="4">
            <el-option :value="''" label=""></el-option>
            <el-form-item label="状态:">
              <el-select v-model="formInline.a_status" placeholder="---请选择---" @change="getDataList">
                <el-option :value="''" label=""></el-option>
                <el-option :key="'已接受'" :value="'已接受'" :label="'已接受'"></el-option>
                <el-option :key="'已闭环'" :value="'已闭环'" :label="'已闭环'"></el-option>
                <el-option :key="'未接受'" :value="'未接受'" :label="'未接受'"></el-option>
                <el-option :key="'已改进'" :value="'已改进'" :label="'已改进'"></el-option>
                <el-option :key="'已评价'" :value="'已评价'" :label="'已评价'"></el-option>
                <el-option :key="'已关闭'" :value="'已关闭'" :label="'已关闭'"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item label="关联设备:">
              <el-input clearable v-model="formInline.ma_codice" placeholder="请输入关联设备"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item label="描述:">
              <el-input clearable v-model="formInline.description" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-button size="mini" type="primary" @click="onSubmit" icon="el-icon-search">查询</el-button>
          <el-button size="mini" type="primary" @click="addOrUpdate()" icon="el-icon-plus">新增</el-button>
        </el-form>
      </div>

      <vxe-table slot="body" align="center" size="mini" show-overflow :print-config="{}" :export-config="{}"
        highlight-current-row highlight-current-column resizable row-key :loading="dataListLoading" :data="dataList">
        <vxe-table-column fixed="left" header-align="center" align="center" min-width="12%" title="操  作">
          <template slot-scope="scope">
            <el-button size="mini" style="background: #00BFFF;" label="查 看" @click="">查看
            </el-button>
            <el-button size="mini" style="background: #00BFFF;" label="撤销" @click="">撤销
            </el-button>
            <el-button size="mini" style="background: #00BFFF;" label="提级" @click="">提级
            </el-button>
            <el-button size="mini" style="background: #00BFFF;" label="关闭" @click="">关闭
            </el-button>
            <el-button size="mini" style="background: #00BFFF;" label="评价" @click="">评价
            </el-button>
          </template>
        </vxe-table-column>
        <vxe-table-column title="反馈类别" field="orderno" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="状态" field="status" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="技术配合建议分类" field="" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="紧急程度" field="" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="发起人" field="createUser" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="发起时间" field="createTime" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="问题和建议描述" field="anote" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="关联设备编号" field="maCodice" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="关联设备" field="maCodice" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="接收人" field="acceptUser" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="接收时间" field="acceptTime" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="处理意见" field="dealNote" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="闭环处理意见" field="" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="关闭时间" field="closeTime" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="id" field="closeTime" :show-overflow-tooltip="true">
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
  import addOrUpdate from "../components/addcraftcallreceive";

  export default {
    name: "Process",
    inject: ["reload"],
    data() {
      return {
        classOption: [{
          value: '',
          label: ''
        },
        {
          value: '图纸问题',
          label: '图纸问题'
        },
        {
          value: '工艺路线问题',
          label: '工艺路线问题'
        },
        {
          value: '工艺卡片问题',
          label: '工艺卡片问题'
        },
        {
          value: '记录表问题',
          label: '记录表问题'
        },
        {
          value: '首制需要技术交底',
          label: '首制需要技术交底'
        },
        {
          value: '编程需求反馈',
          label: '编程需求反馈'
        },
        {
          value: '检测问题',
          label: '检测问题'
        },
        {
          value: '技术原因导致的质量问题',
          label: '技术原因导致的质量问题'
        },
        {
          value: '非技术原因导致的质量问题',
          label: '非技术原因导致的质量问题'
        },
        {
          value: '其他',
          label: '其他'
        },
        {
          value: '图纸优化建议',
          label: '图纸优化建议'
        },
        {
          value: '工艺路线优化建议',
          label: '工艺路线优化建议'
        },
        {
          value: '工序优化建议',
          label: '工序优化建议'
        },
        {
          value: '工时优化',
          label: '工时优化'
        }
        ],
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
          a_class: "",
          emDegree: "",
          create_user: "",
          create_time: "",
          anote: "",
          ma_codice: "",
          description: "",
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

      addHandler() {

        this.$router.openTaskWindow({ flowCode: "TepTechChangeApplication" });
      },

      addOrUpdate() {
        this.$refs.addOrUpdate.init('');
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

  .el-button-operator {
    width: 6px;
    height: 6px;
    background: #00BFFF;
  }
</style>