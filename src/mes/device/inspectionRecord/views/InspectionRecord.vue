<template>
    <article>
      <!-- 弹窗，新增/修改-->
      <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>

      <single-page>
        <div slot="header" style="padding-top: 16px">
          <vxe-toolbar custom print export :refresh="{query:this.getDataList}">            <template v-slot:tools>
              <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                          icon="vxe-icon--plus"></vxe-button>
              <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle"
                          :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
            </template>
          </vxe-toolbar>
            <el-form :inline="true"  style="margin-top:-53px;">
                <el-form-item>
                <el-input
                    placeholder="请输入车间/设备编码进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="width: 380px;"
                    @keyup.enter.native="getDataList"
                    >
                    </el-input>
                </el-form-item>

                <vxe-button
                        icon="el-icon-search"
                        @click="getDataList"
                        class="searchicon"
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
            export-config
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
              field="id"
              v-if="false">
          </vxe-table-column>
          <vxe-table-column
              type="checkbox"
              header-align="center"
              align="center"
              width="50">
          </vxe-table-column>
          <vxe-table-column
              field="deviceNo"
              align="center"
              title="设备编码"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              field="deviceName"
              align="center"
              title="设备名称">
          </vxe-table-column>
          <vxe-table-column
              field="workshopCombin"
              align="center"
              title="车间编码-名称"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              field="inspectionUserName"
              align="center"
              title="巡检人">
          </vxe-table-column>
          <vxe-table-column
              field="inspectionTime"
              align="center"
              title="保养时间">
          </vxe-table-column>
          <vxe-table-column
              field="nextInspectionTime"
              align="center"
              title="下次保养时间">
          </vxe-table-column>
          <vxe-table-column
              field="inspectionDepName"
              align="center"
              title="巡检部门"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              field="result"
              align="center"
              title="巡检结果"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              field="problemDescription"
              align="center"
              title="问题描述"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              field="remarks"
              align="center"
              title="备注"
              :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              width="150"
              title="操作">
            <template slot-scope="scope">
              <el-button
                  size="mini"
                  type="text"
                  title="修改"
                  @click="addOrUpdateHandle(scope.row.id)">修改
              </el-button>
              <el-button
                  size="mini"
                  type="text"
                  title="删除"
                  @click="deleteHandle(true,scope.row.id, scope.row.processName)">删除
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
            :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
            @page-change="currentChangeHandle"
        ></vxe-pager>
      </single-page>
    </article>
</template>
​
<script>
    import addOrUpdate from '../components/AddInspectionRecord'
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

    export default {
        name: 'Menu',
        data() {
            return {
                dataList: [],
                dataListLoading: false,
                currentOrgGroupId: '',
                current: 1,
                size: 10,
                total: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                search: '',
                dataListSelectionsId: '',
                dataListSelectionsName: '',
                isAloneDelete: ''
            }
        },
        components: {
            addOrUpdate,
            singleSelectionTree
        },
        created() {
            this.getDataList()
        },
        methods: {
            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList()
            },
            //分页改变
            currentChangeHandle({type, currentPage, pageSize}) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getDataList();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
            },
            refresh() {
                this.search = ''
                this.getDataList()
            },

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id)
                    this.dataListSelectionsName.push(val.records[i].processName)
                }
            },
            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/inspection'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search,
                        'deviceId': ''
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.dataList = data.page.records
                            this.total = data.page.total
                        } else {
                            this.dataList = []
                            this.total = 0
                        }
                    } else {
                        this.dataList = []
                    }
                    this.dataListLoading = false
                })
            },
            // 新增 / 修改
            addOrUpdateHandle(id) {
                this.$nextTick(() => {
                    this.$refs.addOrUpdate.init(id)
                })
            },


            /**
             * 删除方法
             * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
             * @param {String} id isAloneDelete为true的情况下使用
             * @param {Boolean} userName isAloneDelete为true的情况下使用
             * */
            deleteHandle(isAloneDelete, id, name) {
                let ids = isAloneDelete ? [id] : this.dataListSelectionsId
                let names = isAloneDelete ? [name] : this.dataListSelectionsName
                this.$confirm('p', '提示', {
                    message: `
                        <p style="word-wrap:break-word">
                        您确定要对工序名称为&nbsp ${names.join(', ')} &nbsp的工序进行删除操作?
                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/inspection'),
                        method: 'delete',
                        data: this.appHttp.adornParams(ids, false)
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
                            this.getDataList()
                        } else {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                }).catch(() => {
                })
            }
        }
    }
</script>