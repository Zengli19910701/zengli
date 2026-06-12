<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <!-- 生产二维码 -->
    <QRcode ref="qrcode" @refreshDataList="getQRcode"></QRcode>

    <single-page style="overflow: hidden">

      <div slot="header" style="padding-top: 16px">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:tools>
            <vxe-button
              title="新增"
              type="submit"
              :circle="true"
              @click="addOrUpdateHandle()"
              icon="vxe-icon--plus"
            ></vxe-button>
            <vxe-button
              title="批量删除"
              type="submit"
              :circle="true"
              icon="el-icon-delete"
              @click="deleteHandle(false, '', '')"
              :disabled="dataListSelectionsId.length <= 0"
              style="margin-right: 12px"
            ></vxe-button>
          </template>
        </vxe-toolbar>

         <el-form :inline="true"  style="margin-top:-53px;"  @submit.native.prevent>
             <el-form-item>
                <el-input
                  placeholder="请输入物料编码/工装名称进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="width: 380px;"
                  @keyup.enter.native="queryData"
                >
                 </el-input>
              </el-form-item>
              
                  <vxe-button
                   class="searchicon"
                    icon="el-icon-search"
                    @click="queryData"
                  ></vxe-button>

                <el-button-group>
                  <el-tooltip
                    class="item"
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
          title="物料编码"
          field="materialNumber"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工装名称"
          field="maNumber"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工作中心名称"
          field="wcname"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工具状态"
          field="maStato"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工具描述"
          field="maDescription"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否关键件"
          field="weigh"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
          <template slot-scope="scope">
            <p v-if="scope.row.weigh === '1'" style="color: #05be50">● 是</p>
            <p v-if="scope.row.weigh === '0'" style="color: red">● 否</p>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="标准号"
          field="drawno"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="是否消耗件"
          field="isused"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
          <template slot-scope="scope">
            <p v-if="scope.row.isused === '1'" style="color: #05be50">● 是</p>
            <p v-if="scope.row.isused === '0'" style="color: red">● 否</p>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="一级分类号"
          field="num1Type"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="二级分类号"
          field="num2Type"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="三级分类号"
          field="num3Type"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="四级分类号"
          field="num4Type"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="主参数1"
          field="param1"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="主参数2"
          field="param2"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="主参数3"
          field="param3"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="数量"
          field="wlToolSl"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单位"
          field="wlToolDw"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件图号"
          field="wlToolLjth"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="型号"
          field="wlToolXh"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="材料"
          field="wlToolCl"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="规格"
          field="wlToolGg"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="品牌"
          field="wlToolDept"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="供货商"
          field="fsupplier"
          :show-overflow-tooltip="true"
          min-width="8%"
        >
        </vxe-table-column>
        <!-- <vxe-table-column title="库位" field="psName" :show-overflow-tooltip="true" min-width="8%">
        </vxe-table-column> -->
        <vxe-table-column
          title="创建时间"
          field="creatime"
          :show-overflow-tooltip="true"
          min-width="15%"
        >
        </vxe-table-column>
        <vxe-table-column
          title="领用标识"
          field="lingyongFlag"
          :show-overflow-tooltip="true"
          min-width="15%"
        >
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
              label="二维码"
              @click="getQRcode(scope.row)"
              >生成二维码
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="修改"
              icon="el-icon-edit"
              @click="addOrUpdateHandle(scope.row.id)"
              >修改
            </el-button>
            <el-button
              size="mini"
              type="text"
              title="删除"
              icon="el-icon-delete"
              @click="deleteHandle(true, scope.row.id, scope.row.maNumber)"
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
import addOrUpdate from "../components/Addkniftools";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";
import QRcode from "../../../superTools/qrcode/qrcode";

export default {
  name: "Kniftools",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 17,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      //分类名称
      firstDataId: "",
      //树形图数据
      treeData: [],
    };
  },
  components: {
    addOrUpdate,
    singleSelectionTree,
    QRcode,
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
      this.current = 1;
      this.search = "";
      this.getDataList();
    },

    //查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].maNumber);
      }
    },
    //生成二维码
    getQRcode(row) {
      // console.log(row);
      // 二维码图片下方显示
      var tagstr = "物料编码：" + row.materialNumber;
      // 扫描二维码显示内容
      var qcstr =
        "materialNumber:" + row.materialNumber + ",maNumber:" + row.maNumber;
      this.$nextTick(() => {
        this.$refs.qrcode.getQRcodes(row.materialNumber, tagstr, qcstr);
      });
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basKniftools"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          // console.log(data);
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
      if (id != undefined && id != null) {
        var userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        var userName = userInfo.user.userName;
        this.isxg(id, userName);
        // this.$nextTick(() => {
        //   this.$refs.addOrUpdate.init(id);
        // });
      } else {
        this.$nextTick(() => {
          this.$refs.addOrUpdate.init(id);
        });
      }
    },
    //修改校验(本人添加且未入库的刀工具才能修改)
    isxg(id, userName) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/basKniftools/xgjy"),
        method: "get",
        params: this.appHttp.adornParams({
          id: id,
          userName: userName,
        }),
      }).then(({ data }) => {
        console.log("xgjy11", data);
        if (data && data.code === 40000) {
          this.$nextTick(() => {
            this.$refs.addOrUpdate.init(id);
          });
          this.messageBox && this.messageBox.close();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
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
                        您确定要对工装名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的工序进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/basKniftools"),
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
