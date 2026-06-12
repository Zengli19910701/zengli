<template>
  <el-dialog
    :title="'设备信息'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="900px"
    append-to-body
  >
    <select-device
      ref="SelectDevice"
      @refreshDataList="getDataList"
      @setDeviceResult="setDeviceResult(arguments)"
    ></select-device>
    <div>
      <vxe-button @click="addSelectDevice" size="mini" plain>新增</vxe-button>
      <vxe-button
        @click="deleteHandle"
        :disabled="!dataListSelectionsId.length > 0"
        size="mini"
        >删除</vxe-button
      >
      <div>
        <vxe-table
          style="margin-top: 10px"
          border
          resizable
          keep-source
          ref="xTable"
          align="left"
          size="mini"
          :data="dataList"
          @checkbox-change="selectionChangeHandle"
          @checkbox-all="selectionChangeHandle"
        >
          <vxe-table-column type="checkbox" width="60"></vxe-table-column>
          <vxe-table-column type="seq" width="60"></vxe-table-column>
          <vxe-table-column
            field="devnum"
            title="设备编号"
            class="vxe-select--panel"
          ></vxe-table-column>
          <vxe-table-column
            field="devname"
            title="设备名称"
            class="vxe-select--panel"
          ></vxe-table-column>
          <vxe-table-column
            field="devbm"
            title="设备别名"
            class="vxe-select--panel"
          ></vxe-table-column>
        </vxe-table>
        <vxe-pager
          style="padding: 20px"
          perfect
          size="mini"
          :loading="dataListLoading"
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
    </div>
    <span slot="footer" class="dialog-footer"> </span>
  </el-dialog>
</template>
​
<script>
import SelectDevice from "../components/SelectDevice";

export default {
  name: "Workcenter",
  data() {
    return {
      dataList: [],
      typeList: [
        { label: "勾选", value: "1" },
        { label: "填空", value: "0" },
      ],

      search: "",
      current: 1,
      size: 10,
      total: 0,
      wcno: "",
      dataListLoading: false,

      dataListSelectionsId: "",
      dataListSelectionsName: "",
      dataForm: {
        devnum: "",
        devname: "",
        fname: "",
        deviceid: "",
      },

      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
    };
  },

  components: {
    SelectDevice,
  },

  methods: {
    init(wcno, id) {
      this.visible = true;
      this.basdevnum = id;
      this.current = 1;
      this.size = 10;
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      this.dataForm.devnum = id;
      this.wcno = wcno;
      this.getDataList();
    },

    addSelectDevice() {
      this.$nextTick(() => {
        this.$refs.SelectDevice.open(this.wcno);
      });
    },

    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
    },

    // 显示
    setDeviceResult() {
      // this.selectionOrder = arg[0];
      this.dataForm.devnum = this.selectionOrder[0].devnum;
      this.dataForm.devname = this.selectionOrder[0].devname;
      this.dataForm.fname = this.selectionOrder[0].fname;
      this.dataForm.deviceid = this.selectionOrder[0].deviceid;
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
        this.dataListSelectionsName.push(val.records[i].devname);
      }
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("basWorkcenter/getDEV"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          wcno: this.wcno,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data));
          if (data.page !== undefined) {
            this.dataList = data.page;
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

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle() {
      let ids = this.dataListSelectionsId;
      let names = this.dataListSelectionsName;
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对设备名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的设备进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/basWorkcenter/deleteDev"),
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
              this.dataListSelectionsId = [];
              this.dataListSelectionsName = [];
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
    },

    closeHandle() {
      this.visible = false;
    },
  },
};
</script>
<style scoped>
/*//选择框*/
.vxe-select--panel {
  z-index: 9997 !important;
}
</style>