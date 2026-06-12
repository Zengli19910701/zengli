<template>
    <article>
     <!-- 弹窗，新增/修改-->
      <ctwojdInfo ref="ctwojdInfo" @refreshDataList="getDataList"></ctwojdInfo>
        <!-- <el-button
        title="新增"  
        type="primary"
        style="margin-left: 2px"
        @click="addOrUpdateHandle()"
        >新增</el-button> -->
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
                    width="120"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="bynr"
                    align="center"
                    width="140"
                    title="保养内容">
            </vxe-table-column>
            <vxe-table-column
                    field="byrq"
                    align="center"
                    title="保养日期">
            </vxe-table-column>
            <vxe-table-column
                    field="sybmjcr"
                    align="center"
                    title="使用部门检查人">
            </vxe-table-column>
            <vxe-table-column
                    field="ghcjcr"
                    align="center"
                    title="规划资产部检查人">
            </vxe-table-column>
            <vxe-table-column
                    field="pzbjcr"
                    align="center"
                    title="品质部检查人">
            </vxe-table-column>
            <vxe-table-column
                    field="bz"
                    align="center"
                    title="备注"
                    :show-overflow-tooltip="true">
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
                  title="编辑"
                  @click="addOrUpdateHandle(scope.row.id)">编辑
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
import ctwojdInfo from '../components/CtwojdInfo'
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
            ctwojdInfo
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
                    this.$refs.ctwojdInfo.init(id)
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
                    url: this.appHttp.adornAppUrl('/ctwojdhead/queryCtwojdHead'),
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