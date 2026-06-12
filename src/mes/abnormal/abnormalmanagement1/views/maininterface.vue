<style scoped>
.vxe-pager.is--perfect .vxe-pager--num-btn:not(.is--disabled).is--active {
  background-color: #3a74ea;
  border-color: #3a74ea;
}

.el-button.el-button--text.el-button--mini {
  color: #3a74ea;
}

.el-button--primary {
  background-color: #3a74ea;
  border-color: #3a74ea;
  padding: 8px 15px !important;
}

.el-button--mini,
.el-button--small {
  font-size: 13px;
}

.vxe-cell--label .statuschange {
  color: #3a74ea;
}

.el-tag--plain {
  border-color: #fff !important;
}

.vxe-table--render-default .vxe-body--row.row--current {
  background-color: #eaf0fc;
}

.site-sidebar__inner .el-menu-item.is-active {
  background-color: #3a74ea;
}

/* #409EFF */
/* #3080fe */
</style>

<template>
  <article>
    <!-- 弹窗，新增/修改/评价-->
    <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
    <scores ref="scores" @refreshDataList="getDataList"></scores>

    <single-page>
      <div slot="header">
        <el-form :inline="true" :model="formInline" style="margin-left:20px">
          <div style="height: 13px"></div>
          <el-form-item label="异常状态:">
            <el-select v-model="formInline.a_status" placeholder="异常状态" @change="getDataList">
              <el-option :value="''" label=""></el-option>
              <el-option :key="'已接收'" :value="'已接收'" :label="'已接收'"></el-option>
              <el-option :key="'未接收'" :value="'未接收'" :label="'未接收'"></el-option>
              <el-option :key="'已关闭'" :value="'已关闭'" :label="'已关闭'"></el-option>
              <el-option :key="'已撤销'" :value="'已撤销'" :label="'已撤销'"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="异常类型:">
            <el-select v-model="formInline.a_type" placeholder="异常类型" @change="getDataList">
              <el-option :value="''" label=""></el-option>
              <el-option :key="'设备异常'" :value="'设备异常'" :label="'设备异常'"></el-option>
              <el-option :key="'物料异常'" :value="'物料异常'" :label="'物料异常'"></el-option>
              <el-option :key="'生产异常'" :value="'生产异常'" :label="'生产异常'"></el-option>
              <el-option :key="'技术资料异常'" :value="'技术资料异常'" :label="'技术资料异常'"></el-option>
              <el-option :key="'其他异常'" :value="'其他异常'" :label="'其他异常'"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="关联设备:">
            <el-input clearable v-model="formInline.ma_codice" placeholder="请输入关联设备"></el-input>
          </el-form-item>

          <el-form-item label="关联任务:">
            <el-input clearable v-model="formInline.la_id" placeholder="请输入关联任务"></el-input>
          </el-form-item>

          <el-form-item label="异常单号:">
            <el-input clearable v-model="formInline.orderno" placeholder="请输入异常单号"></el-input>
          </el-form-item>

          <el-button size="mini" type="primary" @click="onSubmit">查询</el-button>
          <!-- <el-button type="primary" size="mini" @click="refresh()">重置 </el-button> -->
          <el-button type="primary" size="mini" @click="addOrUpdateHandle()">新增
          </el-button>
        </el-form>
      </div>

      <vxe-table slot="body" align="center" size="mini" show-overflow :print-config="{}" :export-config="{}" highlight-current-row highlight-current-column resizable row-key :loading="dataListLoading" :data="dataList">
        <vxe-table-column title="序号" type="seq" width="45px"></vxe-table-column>
        <vxe-table-column title="异常单号" field="orderno" :show-overflow-tooltip="true"></vxe-table-column>
        <vxe-table-column title="异常状态" field="astatus" :show-overflow-tooltip="true">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.astatus === '已接收'" style="color: #10cf5d" effect="plain">● 已接收</el-tag>
            <el-tag v-if="scope.row.astatus === '未接收'" style="color: #fca816" effect="plain">● 未接收</el-tag>
            <el-tag v-if="scope.row.astatus === '已撤销'" style="color: #d3d3d3" effect="plain">● 已撤销</el-tag>
            <el-tag v-if="scope.row.astatus === '已关闭'" effect="plain">● 已关闭</el-tag>
          </template>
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
        <vxe-table-column title="处理意见" field="dealNote" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="接收时间" field="acceptTime" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column title="关闭时间" field="closeTime" :show-overflow-tooltip="true">
        </vxe-table-column>
        <vxe-table-column fixed="right" header-align="center" align="center" title="操 作" width="150px">
          <!-- 接收更改v-if -->
          <template slot-scope="scope">
            <div v-if="scope.row.astatus === '未接收'">
              <el-button size="mini" type="text" title="修改" icon="el-icon-edit" @click="addOrUpdateHandle(scope.row.id)">修改
              </el-button>
              <el-button size="mini" type="text" title="撤销" icon="el-icon-refresh-left" @click="rollBack(scope.row.id)">
                撤销
              </el-button>
            </div>
            <div v-else-if="scope.row.astatus === '已接收'">
              <el-button size="mini" type="text" style="color: #409eff" title="评价" icon="el-icon-star-off" @click="evaluate(scope.row.id, scope.row.rateScore)">评价
              </el-button>
            </div>
            <div v-else></div>
          </template>
        </vxe-table-column>
      </vxe-table>
      <vxe-pager slot="footer" perfect size="small" :background="false" :current-page="current" :page-size="size" :total="total" :layouts="[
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
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";
import addOrUpdate from "../components/addmaininterface";
import scores from "../components/scores";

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
        createuser: "",
        create_time: "",
        anote: "",
        ma_codice: "",
        la_id: "",
        acceptUser: "",
        dealNote: "",
        accept_time: "",
        close_time: "",
        stop: "",
        orderno: "",
        rateScore: "",
        pickerOptions: "",
        // {
        //   disabledDate:(time)=>{
        //     return this.dealDisabledDate(time)
        //   }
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
    scores,
    singleSelectionTree,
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

    // changestatus(row){
    //   if(row.aststus=='已接收'){
    // return 'color:red' ;
    // }
    // },

    scoresHandle(id) {
      this.$refs.scores.init(id);
    },

    getDataList() {
      this.dataList = [];
      // this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.dataListLoading = true;
      // var json = JSON.stringify(this.formInline);

      this.appHttp({
        url: this.appHttp.adornAppUrl("/abnManagement"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.formInline,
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

    //撤销
    rollBack(val) {
      this.appHttp({
        url: this.appHttp.adornAppUrl(
          "/abnManagement/abnManagement/updateExceById"
        ),
        method: "post",
        params: this.appHttp.adornParams({
          id: val,
        }),
      }).then(({ data }) => {
        this.getDataList();
        this.dataListLoading = false;
      });
    },

    // 新增 / 修改
    addOrUpdateHandle(id) {
      debugger
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
      console.log("row:" + JSON.stringify(row));
    },

    // 评价
    evaluate(id, rateScore) {
      this.$nextTick(() => {
        this.$refs.scores.init(id, rateScore);
      });
    },

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    // deleteHandle(isAloneDelete, id, name) {
    //   let ids = isAloneDelete ? [id] : this.dataListSelectionsId
    //   let names = isAloneDelete ? [name] : this.dataListSelectionsName
    //   this.$confirm('p', '提示', {
    //     message: `
    //                     <p style="word-wrap:break-word">
    //                     您确定要对关联设备为&nbsp ${names.join(', ')} &nbsp的异常进行删除操作?
    //                     </p>
    //                 `,
    //     dangerouslyUseHTMLString: true,
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //     type: 'warning'
    //   }).then(() => {
    //     this.appHttp({
    //       url: this.appHttp.adornAppUrl('/abnManagement'),
    //       method: 'delete',
    //       data: this.appHttp.adornParams(ids)
    //     }).then(result => {
    //       let data = result.data
    //       if (data && data.code === 40000) {
    //         this.messageBox && this.messageBox.close()
    //         this.messageBox = this.$message({
    //           message: '操作成功',
    //           type: 'success',
    //           //duration: 1500,
    //           onClose: () => {
    //           }
    //         })
    //         this.getDataList()
    //       } else {
    //         this.messageBox && this.messageBox.close()
    //         this.messageBox = this.$message.error(data.msg)
    //       }
    //     })
    //   }).catch(() => {
    //   })
    // },

    onSubmit() {
      this.getDataList();
    },
  },
};
</script>