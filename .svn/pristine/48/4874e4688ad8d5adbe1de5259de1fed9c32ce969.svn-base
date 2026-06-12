<template>
  <article style="margin-top: 52px">
    <select-material ref="SelectMaterial" @refreshDataList="getMaterialList"></select-material>
    <material-bind-update ref="MaterialBindUpdate" @refreshDataList="getMaterialList"></material-bind-update>
    <!--    <div style="width: 100%;height: 1px;background-color: #DDDDDD">-->
    <!--    </div>-->
    <el-row>
      <el-col :span="24">
        <el-col :span="14">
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
              :data="dataList"
          >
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

        <el-col :span="10">
          <!--          <el-row :gutter="24">-->
          <!--            <el-col :span="24" style="padding: 10px">-->
          <!--              <el-col :span="5">-->
          <!--                <el-button @click="getMaterialList" size="small" icon="el-icon-refresh"-->
          <!--                           style="width: 100%">刷新-->
          <!--                </el-button>-->
          <!--              </el-col>-->
          <!--              <el-col :span="9">-->
          <!--                <el-button type="primary" @click="selectStandardHandler" size="small" plain-->
          <!--                           :disabled="!tecRouteId"-->
          <!--                           icon="el-icon-plus" style="width: 100%">选择绑定材料-->
          <!--                </el-button>-->
          <!--              </el-col>-->
          <!--              <el-col :span="10">-->
          <!--                <el-button-->
          <!--                    :disabled="dataListSelectionsId.length <= 0"-->
          <!--                    type="danger"-->
          <!--                    @click="deleteHandle(false,'','')"-->
          <!--                    size="small"-->
          <!--                    plain-->
          <!--                    icon="el-icon-delete" style="width: 100%">删除所选绑定材料-->
          <!--                </el-button>-->
          <!--              </el-col>-->
          <!--            </el-col>-->
          <!--          </el-row>-->

          <div v-if="!hideFlag">
            <el-row :gutter="5">
              <el-col :span="24" style="padding: 10px">
                <el-col :span="6">
                  <el-button @click="getMaterialList" size="small" icon="el-icon-refresh"
                             style="width: 100%">刷新
                  </el-button>
                </el-col>
                <el-col :span="6">
                  <el-button type="primary" @click="selectMaterialHandle" size="small" plain
                             :disabled="!tecRouteId"
                             icon="el-icon-plus" style="width: 100%">选择物料
                  </el-button>
                </el-col>
                <el-col :span="6">
                  <el-button type="success" @click="materialUpdateHandle" size="small" plain
                             :disabled="!tecMaterialBindId"
                             icon="el-icon-plus" style="width: 100%">数量修改
                  </el-button>
                </el-col>
                <el-col :span="6">
                  <el-button type="danger" @click="materialBindCancel" size="small" plain
                             :disabled="!tecMaterialBindId"
                             icon="el-icon-delete" style="width: 100%">取消绑定
                  </el-button>
                </el-col>
              </el-col>
            </el-row>
          </div>

          <vxe-table
              style="padding: 10px"
              align="center"
              :max-height="maxHeight"
              size="small"
              show-overflow
              highlight-current-row
              highlight-current-column
              resizable
              row-key
              auto-resize
              @current-change="handleCurrentChange1"
              @checkbox-change="selectionChangeHandle"
              @checkbox-all="selectionChangeHandle"
              :data="materialList"
          >
            <vxe-table-column field="id" v-if="false"></vxe-table-column>
            <vxe-table-column type="seq" width="60"></vxe-table-column>
            <vxe-table-column field="inventoryNo" title="物料编码"></vxe-table-column>
            <vxe-table-column field="inventoryName" title="物料名称"></vxe-table-column>
            <vxe-table-column field="num" title="数量"></vxe-table-column>
            <vxe-table-column field="mainUnit" title="单位"></vxe-table-column>
            <vxe-table-column
                field="isSelfMade"
                align="center"
                title="属性">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.isSelfMade === -1" effect="dark">外包</el-tag>
                <el-tag v-else-if="scope.row.isSelfMade === 0" type="info" effect="dark">材料</el-tag>
                <el-tag v-else-if="scope.row.isSelfMade === 1" type="danger" effect="dark">自制</el-tag>
              </template>
            </vxe-table-column>
            <!--            <vxe-table-column title="操作" v-if="!hideFlag">-->
            <!--              <template slot-scope="scope">-->
            <!--                <el-button-->
            <!--                    type="text"-->
            <!--                    size="mini"-->
            <!--                    @click="materialBindCancel(scope.row.tecMaterialBindId)"-->
            <!--                    title="取消绑定">取消绑定-->
            <!--                </el-button>-->
            <!--              </template>-->
            <!--            </vxe-table-column>-->
          </vxe-table>
        </el-col>
      </el-col>
    </el-row>
  </article>
</template>

<script>
import SelectMaterial from './SelectMaterial';
import MaterialBindUpdate from "./MaterialBindUpdate";

export default {
  name: "MaterialBinding",
  data() {
    return {
      materialInfo: [],
      hideFlag: false,
      maxHeight: document.documentElement.clientHeight - 230,
      isInserting: true,
      isSubmitDisable: false,
      materialNodeId: '',
      tecMaterialBindId: '',
      tecRouteId: '',
      nowProcess: '',
      versionId: '',
      dataList: [],
      materialList: [],
      dataListLoading: false,
      dataListSelectionsId: [],
      dataListSelectionsName: [],
      //当前页面索引
      current: 1,
      //当前页显示多少条
      size: 100,
      //总页数
      total: 0,
    }
  },
  created() {
  },
  components: {
    SelectMaterial,
    MaterialBindUpdate
  },
  methods: {

    init(versionId, hideFlag) {
      this.versionId = versionId;
      this.hideFlag = hideFlag
      if (!hideFlag) {
        this.maxHeight = document.documentElement.clientHeight - 280
      }
      this.getDataList();
      this.getMaterialList()
      this.dataClear();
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

    getMaterialList() {
      this.materialList = []
      this.appHttp({
        url: this.appHttp.adornAppUrl('/technology/getMaterialListByRouteId'),
        method: 'get',
        params: this.appHttp.adornParams({
          'tecRouteId': this.tecRouteId
        })
      }).then((response) => {
        this.materialList = response.data.list
        this.tecMaterialBindId = ''
        this.dataListLoading = false
      }).catch(() => {
        this.materialList = []
        this.dataListLoading = false
      })
    },

    selectMaterialHandle() {
      this.$refs.SelectMaterial.init(this.versionId, this.tecRouteId);
    },

    // 工艺路线表（工序）点击事件
    handleCurrentChange(val) {
      this.tecRouteId = val.row.id
      this.getMaterialList();
    },

    // 材料表点击事件
    handleCurrentChange1(val) {
      this.materialInfo = val.row;
      this.tecMaterialBindId = val.row.id;
    },

    dataClear() {
      this.tecMaterialBindId = '';
    },

    materialUpdateHandle() {
      this.$refs.MaterialBindUpdate.init(this.materialInfo, this.tecRouteId, this.versionId);
    },

    /**
     * 取消绑定
     * @param id
     */
    materialBindCancel() {
      let ids = [this.tecMaterialBindId]
      this.appHttp({
        url: this.appHttp.adornAppUrl('/technology/materialBindCancel'),
        method: 'delete',
        data: this.appHttp.adornParams(ids)
      }).then(result => {
        let data = result.data
        if (data && data.code === 40000) {
          this.messageBox = this.$message.success(data.msg)
          this.getMaterialList()
          this.dataClear();
        } else {
          this.messageBox = this.$message.error(data.msg)
        }
      })
    },
  }
}
</script>

<style>

</style>
