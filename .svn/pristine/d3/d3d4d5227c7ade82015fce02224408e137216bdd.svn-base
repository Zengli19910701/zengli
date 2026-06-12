<template>
  <article style="margin-top: 52px">
    <!--    <div style="width: 100%;height: 1px;background-color: #DDDDDD"></div>-->
    <el-row>
      <el-col :span="24">
        <el-col :span="18">
          <vxe-table
              style="padding: 10px"
              align="center"
              size="small"
              show-overflow
              export-config
              :max-height="maxHeight"
              highlight-current-row
              highlight-hover-column
              resizable
              auto-resize
              row-key
              :loading="dataListLoading"
              @current-change="handleCurrentChange"
              @checkbox-change="selectionChangeHandle"
              @checkbox-all="selectionChangeHandle"
              :data="dataList">
            <vxe-table-column
                field="id"
                v-if="false">
            </vxe-table-column>
<!--            <vxe-table-column-->
<!--                field="workshopCombine"-->
<!--                align="center"-->
<!--                title="车间"-->
<!--                :show-overflow-tooltip="true">-->
<!--            </vxe-table-column>-->
<!--            <vxe-table-column-->
<!--                field="sectionCombine"-->
<!--                align="center"-->
<!--                title="工段"-->
<!--                :show-overflow-tooltip="true">-->
<!--            </vxe-table-column>-->
            <vxe-table-column
                field="sequence"
                align="center"
                title="序号">
            </vxe-table-column>
            <vxe-table-column
                field="processNo"
                align="center"
                title="工序编号"
                :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                field="processName"
                align="center"
                title="工序名称"
                :show-overflow-tooltip="true">
            </vxe-table-column>
            <!--                                    <vxe-table-column-->
            <!--                                            field="processCategory"-->
            <!--                                            align="center"-->
            <!--                                            title="工序类别"-->
            <!--                                            :show-overflow-tooltip="true">-->
            <!--                                    </vxe-table-column>-->
            <vxe-table-column
                field="processContent"
                align="center"
                title="工序内容"
                :show-overflow-tooltip="true">
            </vxe-table-column>
<!--            <vxe-table-column-->
<!--                field="ratedHour"-->
<!--                align="center"-->
<!--                title="定额工时"-->
<!--                :show-overflow-tooltip="true">-->
<!--            </vxe-table-column>-->
            <vxe-table-column
                field="productionMode"
                align="center"
                title="生产方式">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.productionMode === 1" type="danger" effect="dark">自制</el-tag>
                <el-tag v-if="scope.row.productionMode === 0" type="primary" effect="dark">外协
                </el-tag>
              </template>
            </vxe-table-column>
            <vxe-table-column
                field="inspectionFlag"
                align="center"
                title="检验类别"
                min-width="110">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.inspectionFlag.indexOf('1') !== -1" type="info" effect="dark"
                        style="margin-left: 2px">自检
                </el-tag>
                <el-tag v-if="scope.row.inspectionFlag.indexOf('0') !== -1" type="primary" effect="dark"
                        style="margin-left: 2px">专检
                </el-tag>
                <el-tag v-if="scope.row.inspectionFlag.indexOf('2') !== -1" type="warning" effect="dark"
                        style="margin-left: 2px">互检
                </el-tag>
                <el-tag v-if="scope.row.inspectionFlag.indexOf('3') !== -1" type="danger" effect="dark"
                        style="margin-left: 2px">军检
                </el-tag>
              </template>
            </vxe-table-column>
            <vxe-table-column
                field="remarks"
                align="center"
                title="备注"
                :show-overflow-tooltip="true">
            </vxe-table-column>
          </vxe-table>
        </el-col>

        <el-col :span="6">
          <file-uploader style="padding: 10px"
                         v-if="formId"
                         :configuration-key="configurationKey"
                         :form-id="formId"
                         operationName="add"
                         :allow-upload="allowUpload"
                         :allow-delete="allowDelete"
                         :allow-download="allowDownload"
                         @uploadComplete="uploadComplete"
                         @uploadSuccess="uploadSuccess"
                         @uploadError="uploadError"
                         @uploadFinished="uploadFinished"
                         @error="error"/>
        </el-col>
      </el-col>
    </el-row>
  </article>
</template>

<script>
import FileUploader from '@/platform/common/components/ace-ui/WorkflowUpload.js'

export default {
  name: "TechnologyDrawing",
  data() {
    return {
      configurationKey: 'technologyDrawing',
      formId: '',
      versionId: '',
      dataList: [],
      fileData: [],
      dataListLoading: false,
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      //当前页面索引
      current: 1,
      //当前页显示多少条
      size: 100,
      //总页数
      total: 0,
      //表格高度控制
      maxHeight: '',

      allowUpload: '',
      allowDelete: '',
      allowDownload: ''
    }
  },
  created() {
  },
  components: {
    FileUploader
  },
  methods: {

    init(id) {
      this.versionId = id;
      this.formId = ''
      this.getDataList()
    },
    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList(1)
    },
    // 分页空间 当前页改变 触发事件方法
    currentChangeHandle(val) {
      this.current = val
      this.getDataList(1)
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.length; i++) {
        this.dataListSelectionsId.push(val[i].id)
        this.dataListSelectionsName.push(val[i].processName)
      }
    },

    getDataList() {
      this.dataList = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/technology/queryTecRouteList'),
        method: 'get',
        params: this.appHttp.adornParams({
          // current: '1',
          // size: '10',
          'versionId': this.versionId
        })
      }).then((response) => {
        this.dataList = response.data.list
        // this.total = response.data.list.total
        this.dataListLoading = false
      }).catch(() => {
        this.dataList = []
        // this.total = 0
        this.dataListLoading = false
      })
    },


    // 表点击事件
    handleCurrentChange(val) {
      // this.allowUpload = true;
      this.formId = val.row.id

      // this.xxx=val.xxx
      // this.getFileList();

    },

    /**
     * 获取文件列表
     **/
    // getFileList() {
    //     this.appHttp({
    //         url: this.appHttp.adornAppUrl('/technology/getFileListByFromId'),
    //         method: 'get',
    //         params: this.appHttp.adornParams({
    //             formId: this.formId,
    //             configurationKey: 'technologyDrawing'
    //         })
    //     }).then(({data}) => {
    //         this.fileData = data.list
    //         console.log(data)
    //     })
    // },


    /**
     * 以下皆为附件相关配置
     */

    download(id) {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/model7/download'),
        method: 'get',
        params: this.appHttp.adornParams({
          fileToken: 'd408cd64-b92b-492b-aab8-4429eea78f2b',
          configurationKey: this.configurationKey,
          //     appName:'znzz-tot'
        })
      }).then(({data}) => {
        // this.tableData = data.list
      })
    },

    deleteFileByFileId(id, name) {
      this.$confirm('p', '提示', {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对名称为&nbsp ${name}&nbsp 的文件进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl('/model7/deleteFileByFileId'),
          method: 'delete',
          data: this.appHttp.adornParams({fileId: id, configurationKey: this.configurationKey})
        }).then(result => {
          let data = result.data
          if (data && data.code === 40000) {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message({
              message: '操作成功',
              type: 'success',
              //duration: 1500,
              onClose: () => {
              }
            })
            // this.getFileList()
          } else {
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error(data.msg)
          }
        })
      }).catch(() => {
      })
    },

    uploadComplete() {

    },
    uploadSuccess() {

    },
    uploadError() {

    },
    uploadFinished() {
      // this.getFileList()
    },

    error() {

    },
  }
}
</script>

<style scoped>

</style>