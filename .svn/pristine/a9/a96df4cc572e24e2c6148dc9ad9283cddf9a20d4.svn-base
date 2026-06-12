<template>
    <article>
     <!-- 弹窗，新增/修改-->
      <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
        <el-button
        title="新增"  
        type="primary"
        style="margin-left: 2px;height:28px;text-align:center"
        @click="addOrUpdateHandle()"
        >新增</el-button>
        <vxe-table
                align="center"
                size="small"
                show-overflow
                export-config
                highlight-hover-row
                highlight-hover-column
                resizable
                row-key
                auto-resize
                :height="tableHeight"
                :loading="dataListLoading"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
                :data="dataList"
        >
            <vxe-table-column
                    field="id"
                    v-if="false">
            </vxe-table-column>
            // <vxe-table-column
            //         type="checkbox"
            //         header-align="center"
            //         align="center"
            //         width="50">
            // </vxe-table-column>
            <vxe-table-column
                    type="seq"
                    align="center"
                    width="50"
                    title="序号">
            </vxe-table-column>
            <vxe-table-column
                    field="gdzcbh"
                    align="center"
                    title="设备编码"
                    width="100"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="gzsj"
                    align="center"
                    width="100"
                    title="故障时间">
            </vxe-table-column>
            <vxe-table-column
                    field="gzlx"
                    align="center"
                    title="故障类型">
            </vxe-table-column>
            <vxe-table-column
                    field="gzxx"
                    align="center"
                    title="故障现象">
            </vxe-table-column>
            <vxe-table-column
                    field="cljg"
                    align="center"
                    title="解决方案及处理结果"
                    width="160"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="ghmx"
                    align="center"
                    title="元件更换明细">
            </vxe-table-column>
            <vxe-table-column
                    field="xfsj"
                    align="center"
                    title="修复时间">
            </vxe-table-column>
            <vxe-table-column
                    field="fwgcs"
                    align="center"
                    title="服务工程师">
            </vxe-table-column>
            <vxe-table-column
                    field="wxcj"
                    align="center"
                    title="维修厂家">
            </vxe-table-column>
            <vxe-table-column
                    field="wxje"
                    align="center"
                    title="维修金额">
            </vxe-table-column>
            <vxe-table-column
                    field="bz"
                    align="center"
                    title="备注">
            </vxe-table-column>
            <vxe-table-column
              fixed="right"
              header-align="center"
              align="center"
              width="100"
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
                  @click="deleteHandle(true,scope.row.id)">删除
              </el-button>
            </template>
          </vxe-table-column>
        </vxe-table>
        <vxe-pager
                perfect
                size="small"
                :current-page="current"
                :page-size="size"
                :total="total"
                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                @page-change="currentChangeHandle"
        ></vxe-pager>
    </article>
</template>
​
<script>
import addOrUpdate from '../components/AddWxjlList' 
    export default {
        data() {
            return {
                dataList: [],
                dataListLoading: false,
                current: 1,
                size: 10,
                total: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                search: '',
                gdzcbh: '',
                dataListSelectionsId: '',
                dataListSelectionsName: '',
                tableHeight:(document.documentElement.clientHeight)/2-235,
            }
        },
        components: {
            addOrUpdate
        },
        created() {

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
                this.gdzcbh = ''
                this.getDataList()
            },
            init(id) {
                this.gdzcbh = id
                this.getDataList()
            },
            // 新增 / 修改
            addOrUpdateHandle(id) {
                this.$nextTick(() => {
                    this.$refs.addOrUpdate.init(id,this.gdzcbh)
                })
            },
            /**
             * 删除方法
             * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
             * @param {String} id isAloneDelete为true的情况下使用
             * @param {Boolean} userName isAloneDelete为true的情况下使用
             * */
            deleteHandle(isAloneDelete, id) {
                let ids = isAloneDelete ? [id] : this.dataListSelectionsId
                this.$confirm('p', '提示', {
                    message: `
                        <p style="word-wrap:break-word">
                        您确定要删除该条维修记录信息?
                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/wxjllist'),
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
                    url: this.appHttp.adornAppUrl('/wxjllist/queryWxjlList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search,
                        'gdzcbh': this.gdzcbh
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
        }
    }
</script>