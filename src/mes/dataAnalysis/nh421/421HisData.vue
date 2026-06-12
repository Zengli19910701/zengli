<template>
    <article>
        <!-- 弹窗，新增/修改-->
        <single-page footer>
            <div slot="header">
                <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
                    <template v-slot:buttons>
                         <div class="block" >
                                      <el-date-picker
          v-model="value2"
          type="daterange"
          align="right"
          unlink-panels
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          :style="{ width: '400px' }"
          :picker-options="pickerOptions">
        </el-date-picker>
        <el-button type="primary" icon="el-icon-search" style="margin-left: 40px" @click="search()">搜索</el-button>
        <el-button type="primary" icon="el-icon-refresh" style="margin-left: 20px" @click="refresh()">重置</el-button>
      </div>
                    </template>
                </vxe-toolbar>
            </div>

            <vxe-table slot="body" align="center" size="small" show-overflow export-config highlight-current-row
                highlight-current-column resizable row-key  :loading="dataListLoading"
                 :data="dataList" show-footer>
                <vxe-table-column field="id" v-if="false">
                </vxe-table-column>                
                <vxe-table-column field="ts" align="center" title="时间" :show-overflow-tooltip="true" :formatter="formatDate" fixed="left" width="160px">                    
                </vxe-table-column>
    
                <vxe-table-column field="leveldatacot1p" align="center" title="COT1P液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot1p" align="center" title="COT1P温度" width="110px"></vxe-table-column>  
                <vxe-table-column field="pressureddatacot1p" align="center" title="COT1P压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldatacot1s" align="center" title="COT1S液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot1s" align="center" title="COT1S温度" width="110px"></vxe-table-column>  
                <vxe-table-column field="pressureddatacot1s" align="center" title="COT1S压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldatacot2p" align="center" title="COT2P液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot2p" align="center" title="COT2P温度" width="110px"></vxe-table-column>  
                <vxe-table-column field="pressureddatacot2p" align="center" title="COT2P压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldatacot2s" align="center" title="COT2S液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot2s" align="center" title="COT2S温度" width="110px"></vxe-table-column>  
                <vxe-table-column field="pressureddatacot2s" align="center" title="COT2S压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldatacot3p" align="center" title="COT3P液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot3p" align="center" title="COT3P温度" width="110px"></vxe-table-column>  
                <vxe-table-column field="pressureddatacot3p" align="center" title="COT3P压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldatacot3s" align="center" title="COT3S液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot3s" align="center" title="COT3S温度" width="110px"></vxe-table-column>  
                <vxe-table-column field="pressureddatacot3s" align="center" title="COT3S压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldatacot4p" align="center" title="COT4P液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot4p" align="center" title="COT4P温度" width="110px"></vxe-table-column>  
                <vxe-table-column field="pressureddatacot4p" align="center" title="COT4P压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldatacot4s" align="center" title="COT4S液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot4s" align="center" title="COT4S温度" width="110px"></vxe-table-column> 
                <vxe-table-column field="pressureddatacot4s" align="center" title="COT4S压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldatacot5p" align="center" title="COT5P液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot5p" align="center" title="COT5P温度" width="110px"></vxe-table-column>  
                <vxe-table-column field="pressureddatacot5p" align="center" title="COT5P压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldatacot5s" align="center" title="COT5S液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdatacot5s" align="center" title="COT5S温度" width="110px"></vxe-table-column>  
                <vxe-table-column field="pressureddatacot5s" align="center" title="COT5S压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldataslopp" align="center" title="SLOPP液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdataslopp" align="center" title="SLOPP温度" width="110px"></vxe-table-column> 
                <vxe-table-column field="pressureddatasotp" align="center" title="SLOPP压力" width="90px"></vxe-table-column>

                <vxe-table-column field="leveldataslops" align="center" title="SLOPS液位" width="90px"></vxe-table-column>
                <vxe-table-column field="tempdataslops" align="center" title="SLOPS温度" width="110px"></vxe-table-column> 
                <vxe-table-column field="pressureddatasots" align="center" title="SLOPS压力" width="90px"></vxe-table-column>

                <vxe-table-column field="gaoweip1" align="center" title="COT1P高位" width="90px">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.gaoweip1 == 1" type="danger" effect="dark">报警</el-tag>
                        <el-tag v-if="scope.row.gaoweip1 == 0" type="primary" effect="dark">正常</el-tag>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="gaoweis1" align="center" title="COT1S高位" width="90px">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.gaoweis1 == 1" type="danger" effect="dark">报警</el-tag>
                        <el-tag v-if="scope.row.gaoweis1 == 0" type="primary" effect="dark">正常</el-tag>
                    </template>
                </vxe-table-column>  
                <vxe-table-column field="gaoweip2" align="center" title="COT2P高位" width="90px">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.gaoweip2 == 1" type="danger" effect="dark">报警</el-tag>
                        <el-tag v-if="scope.row.gaoweip2 == 0" type="primary" effect="dark">正常</el-tag>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="gaoweis2" align="center" title="COT2S高位" width="90px">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.gaoweis2 == 1" type="danger" effect="dark">报警</el-tag>
                        <el-tag v-if="scope.row.gaoweis2 == 0" type="primary" effect="dark">正常</el-tag>
                    </template>
                </vxe-table-column>

                <vxe-table-column field="gaoweip3" align="center" title="COT3P高位" width="90px">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.gaoweip3 == 1" type="danger" effect="dark">报警</el-tag>
                        <el-tag v-if="scope.row.gaoweip3 == 0" type="primary" effect="dark">正常</el-tag>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="gaoweis3" align="center" title="COT3S高位" width="90px">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.gaoweis3 == 1" type="danger" effect="dark">报警</el-tag>
                        <el-tag v-if="scope.row.gaoweis3 == 0" type="primary" effect="dark">正常</el-tag>
                    </template>
                </vxe-table-column>  
                <vxe-table-column field="gaoweip4" align="center" title="COT4P高位" width="90px">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.gaoweip4 == 1" type="danger" effect="dark">报警</el-tag>
                        <el-tag v-if="scope.row.gaoweip4 == 0" type="primary" effect="dark">正常</el-tag>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="gaoweis4" align="center" title="COT4S高位" width="90px">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.gaoweis4 == 1" type="danger" effect="dark">报警</el-tag>
                        <el-tag v-if="scope.row.gaoweis4 == 0" type="primary" effect="dark">正常</el-tag>
                    </template>
                </vxe-table-column>

                <vxe-table-column field="gaoweip5" align="center" title="COT5P高位" width="90px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaoweip5 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaoweip5 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>
                    <vxe-table-column field="gaoweis5" align="center" title="COT5S高位" width="90px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaoweis5 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaoweis5 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>  
                    <vxe-table-column field="gaoweisotp" align="center" title="SLOPP高位" width="90px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaoweisotp == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaoweisotp == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>
                    <vxe-table-column field="gaoweisots" align="center" title="SLOPS高位" width="90px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaoweisots == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaoweisots == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>

                    <vxe-table-column field="gaogaoweip1" align="center" title="COT1P高高位" width="110px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaogaoweip1 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaogaoweip1 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>
                    <vxe-table-column field="gaogaoweis1" align="center" title="COT1S高高位" width="110px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaogaoweis1 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaogaoweis1 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>  
                    <vxe-table-column field="gaogaoweip2" align="center" title="COT2P高高位" width="110px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaogaoweip2 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaogaoweip2 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>
                    <vxe-table-column field="gaogaoweis2" align="center" title="COT2S高高位" width="110px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaogaoweis2 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaogaoweis2 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>

                    <vxe-table-column field="gaogaoweip3" align="center" title="COT3P高高位" width="110px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaogaoweip3 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaogaoweip3 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>
                    <vxe-table-column field="gaogaoweis3" align="center" title="COT3S高高位" width="110px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaogaoweis3 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaogaoweis3 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>  
                    <vxe-table-column field="gaogaoweip4" align="center" title="COT4P高高位" width="110px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaogaoweip4 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaogaoweip4 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>
                    <vxe-table-column field="gaogaoweis4" align="center" title="COT4S高高位" width="110px">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.gaogaoweis4 == 1" type="danger" effect="dark">报警</el-tag>
                            <el-tag v-if="scope.row.gaogaoweis4 == 0" type="primary" effect="dark">正常</el-tag>
                        </template>
                    </vxe-table-column>

                    <vxe-table-column field="gaogaoweip5" align="center" title="COT5P高高位" width="110px">
                            <template slot-scope="scope">
                                <el-tag v-if="scope.row.gaogaoweip5 == 1" type="danger" effect="dark">报警</el-tag>
                                <el-tag v-if="scope.row.gaogaoweip5 == 0" type="primary" effect="dark">正常</el-tag>
                            </template>
                        </vxe-table-column>
                        <vxe-table-column field="gaogaoweis5" align="center" title="COT5S高高位" width="110px">
                            <template slot-scope="scope">
                                <el-tag v-if="scope.row.gaogaoweis5 == 1" type="danger" effect="dark">报警</el-tag>
                                <el-tag v-if="scope.row.gaogaoweis5 == 0" type="primary" effect="dark">正常</el-tag>
                            </template>
                        </vxe-table-column>  
                        <vxe-table-column field="gaogaoweisotp" align="center" title="SLOPP高高位" width="110px">
                            <template slot-scope="scope">
                                <el-tag v-if="scope.row.gaogaoweisotp == 1" type="danger" effect="dark">报警</el-tag>
                                <el-tag v-if="scope.row.gaogaoweisotp == 0" type="primary" effect="dark">正常</el-tag>
                            </template>
                        </vxe-table-column>
                        <vxe-table-column field="gaogaoweisots" align="center" title="SLOPS高高位" width="110px">
                            <template slot-scope="scope">
                                <el-tag v-if="scope.row.gaogaoweisots == 1" type="danger" effect="dark">报警</el-tag>
                                <el-tag v-if="scope.row.gaogaoweisots == 0" type="primary" effect="dark">正常</el-tag>
                            </template>
                        </vxe-table-column>
                     
            </vxe-table>
            <vxe-pager slot="footer" perfect size="small" :current-page="current" :page-size="size" :total="total"
                :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total',]"
                @page-change="currentChangeHandle"></vxe-pager>
        </single-page>
    </article>
</template>

<script>

export default {
    name: 'basSection',
    data() {
        return {
            dataList: [],
            dataListLoading: false,
            current: 1,
            size: 18,
            total: 0,
            //message实例容器  用于关闭上一个message
            messageBox: null,
            //日期选择器
            pickerOptions: {
                shortcuts: [{
                    text: '最近一周',
                    onClick(picker) {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                        picker.$emit('pick', [start, end]);
                    }
                }, {
                    text: '最近一个月',
                    onClick(picker) {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
                        picker.$emit('pick', [start, end]);
                    }
                }, {
                    text: '最近三个月',
                    onClick(picker) {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
                        picker.$emit('pick', [start, end]);
                    }
                }]
            },
            value2: ''
        }
    },
    components: {
    },
    created() {
        this.getDataList();
    },
    methods: {
        // 每页数
        sizeChangeHandle(val) {
            this.size = val
            this.current = 1
            this.getDataList()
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

        //重置 刷新
        refresh() {
            this.value2='';
            this.getDataList()
        },

        //请求后台数据
        getDataList() {
            this.dataList = [];
            this.dataListLoading = true;
            //console.log("this.value2:"+ this.value2[0]+"-"+ this.value2[1]);
            var startTime=this.value2 && this.value2[0] ? new Date(this.value2[0]).getTime() : "";
            var endTime = this.value2 && this.value2[1] ? new Date(this.value2[1]).getTime() : "";
            this.appHttp({
                url: this.appHttp.adornAppUrl('/NH421'),
                method: 'get',
                params: this.appHttp.adornParams({
                    'current': this.current,
                    'size': this.size,
                    'stime': startTime,
                    'etime': endTime,
                })
            }).then(({ data }) => {
                 console.log("data:" + JSON.stringify(data));
                if (data && data.code === 40000) {
                    console.log("data:" + JSON.stringify(data));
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

        //点击 搜索
        search()
        {
            this.getDataList();
        },
         //时间戳格式化
        formatDate({cellValue}) {
            if(cellValue !=null && cellValue !="")
            {
                var date = new Date(parseInt(cellValue));
                let Y = date.getFullYear() + '-';
                let M = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) + '-' : date.getMonth() + 1 + '-';
                let D = date.getDate() < 10 ? '0' + date.getDate() + ' ' : date.getDate() + ' ';
                let h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
                let m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
                let s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
                return Y + M + D + h + m + s;
            }
            else
                 return cellValue;
            
        },
    }
}
</script>