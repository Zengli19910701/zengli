<template>
  <el-dialog
      :title="'检验记录项设置'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <div style="height: 300px">
      <vxe-button @click="insertEvent(-1)" size="mini" plain>新增记录项</vxe-button>
      <vxe-button @click="$refs.xTable.removeCheckboxRow()" size="mini">删除选中</vxe-button>
      <vxe-button @click="getDataList()" size="mini">刷新</vxe-button>
      <vxe-button @click="saveEvent()" size="mini">保存</vxe-button>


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
            :edit-rules="validRules"
            :edit-config="{trigger: 'click', mode: 'cell', showStatus: true, icon: 'fa fa-pencil'}"
        >
          <vxe-table-column type="checkbox" width="60"></vxe-table-column>
          <!--                    <vxe-table-column type="seq" width="60"></vxe-table-column>-->
          <vxe-table-column type="seq" width="60"></vxe-table-column>
          <vxe-table-column field="description" title="记录项描述" :edit-render="{name: 'input'}"
                            align="left"></vxe-table-column>
          <vxe-table-column field="category" title="记录项类别" :edit-render="{name: '$select', options: typeList}"
                            class="vxe-select--panel"></vxe-table-column>
          <vxe-table-column field="unit" title="单位" :edit-render="{name: 'input'}"
                            align="left"></vxe-table-column>
          <vxe-table-column field="sequence" title="排序号" width="80"
                            :edit-render="{name: '$input', props: {type: 'number'}}"
                            align="center"></vxe-table-column>

        </vxe-table>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
            <el-button type="primary" @click="saveEvent(1)">保存并关闭</el-button>
            <el-button @click="closeHandle">取消</el-button>
      </span>
  </el-dialog>
</template>
​
<script>
import {getUUID} from "@/platform/utils";

export default {
  data() {
    return {
      dataList: [],
      typeList: [
        // {label: '', value: ''},
        {label: '勾选', value: '1'},
        {label: '填空', value: '0'}
      ],

      validRules: {
        description: [
          {required: true, message: '记录项描述必须填写'},
        ],
        category: [
          {required: true, message: '类别必须填写'},
        ],
        sequence: [
          {required: true, message: '排序号必须填写'},
        ],
      },

      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',

      },
      standId: '',
    }
  },
  methods: {
    init(id) {
      this.visible = true
      this.standId = id
      this.getDataList()
    },

    getDataList() {
      this.dataList = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/standardItem'),
        method: 'get',
        params: this.appHttp.adornParams({
          'standId': this.standId
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.dataList = data.page
        } else {
          this.dataList = []
        }
      })
    },

    async insertEvent(row) {
      let id = getUUID()

      let record = {
        id: id,
        standId: this.standId
      }
      let {row: newRow} = await this.$refs.xTable.insertAt(record, row)
      await this.$refs.xTable.setActiveCell(newRow, 'description')
    },

    async saveEvent(arg) {
      const {insertRecords, removeRecords, updateRecords} = this.$refs.xTable.getRecordset()
      const errMap = await this.$refs.xTable.validate().catch(errMap => errMap)
      if (errMap) {
        // this.$message.warning('校验不通过,请完善输入框内容！')
      } else {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/standardItem/addOrUpdateStandardItem'),
          method: 'post',
          data: this.appHttp.adornData({
            'standardId': this.standId,
            'insertRecords': insertRecords,
            'updateRecords': updateRecords,
            'removeRecords': removeRecords
          })
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.$message.success(data.msg);
            if (arg) {
              this.visible = false;
            } else {
              this.getDataList();
            }
          } else {
            this.getDataList();
            this.$message.error(data.msg);
          }
        });
        // this.$message.success('校验通过！')
      }
    },

    closeHandle() {
      this.visible = false;
    },

  }
}
</script>
<style>

/*//选择框*/
.vxe-select--panel {
  z-index: 9997 !important
}
</style>