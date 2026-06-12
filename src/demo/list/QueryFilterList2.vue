<template>
    <div class="demo-doublecol-list">
        <div class="demo-doublecol-list__header">
            <div class="demo-doublecol-list__header-title">
                查询过滤列表页（双栏）
            </div>
            <div class="demo-doublecol-list__header-remarks">
                将数据过滤模块放置在侧栏，当过滤条件过多，横向空间充裕时使用。
            </div>
        </div>
        <div class="demo-doublecol-list__main">
            <el-card shadow="never" body-style="padding:0 0 16px 16px">
                <el-row :gutter="32">
                    <el-col :span="4" class="demo-doublecol-list__main-left">
                        <el-form size="small">
                            <el-form-item label="姓名">
                                <el-input></el-input>
                            </el-form-item>
                            <el-form-item label="年龄">
                                <el-input ></el-input>
                            </el-form-item>
                            <el-form-item label="性别">
                                <el-select style="width:100%">
                                    <el-option :value="0" label="男"></el-option>
                                    <el-option :value="1" label="女"></el-option>
                                </el-select>
                            </el-form-item>
                            <el-form-item label="状态">
                                <el-select style="width:100%">
                                    <el-option :value="0" label="在线"></el-option>
                                    <el-option :value="1" label="离开"></el-option>
                                </el-select>
                            </el-form-item>
                            <el-form-item label="创建时间">
                                <el-date-picker
                                        style="width: 100%"
                                        type="date"
                                        placeholder="选择日期">
                                </el-date-picker>
                            </el-form-item>
                            <el-form-item label="星级">
                                    <el-rate show-text></el-rate>
                            </el-form-item>
                            <el-form-item label=" ">
                                <el-button size="small">重置</el-button>
                                <el-button style="margin-left: 16px" size="small" type="primary">查询</el-button>
                            </el-form-item>

                        </el-form>
                    </el-col>
                    <el-col :span="20">
                        <div class="demo-doublecol-list__main-table" >
                            <div class="demo-doublecol-list__main-table-header">
                                <h2 class="demo-doublecol-list__main-table-title">列表标题</h2>
                                <div class="demo-doublecol-list__main-table-screen">
                                    <el-button icon="el-icon-plus" size="small" type="primary">新建</el-button>
                                    <el-dropdown class="batch-operation" v-if="selection.length>0" size="small" split-button>
                                        批量操作
                                        <el-dropdown-menu slot="dropdown">
                                            <el-dropdown-item>删除</el-dropdown-item>
                                            <el-dropdown-item>审批</el-dropdown-item>
                                        </el-dropdown-menu>
                                    </el-dropdown>
                                    <el-divider direction="vertical"></el-divider>
                                    <div class="operation-btn-group">
                                        <el-tooltip class="item" effect="dark" content="全屏" placement="top">
                                            <i class="operation-btn aceicon aceicon-expend"></i>
                                        </el-tooltip>
                                        <el-tooltip class="item" effect="dark" content="刷新" placement="top">
                                            <i class="operation-btn aceicon aceicon-reload"></i>
                                        </el-tooltip>
                                        <el-tooltip class="item" effect="dark" content="设置" placement="top">
                                            <i class="operation-btn aceicon aceicon-setting"></i>
                                        </el-tooltip>
                                        <el-dropdown trigger="click">
                                            <el-tooltip class="item" effect="dark" content="密度" placement="top">
                                                <i class="operation-btn aceicon aceicon-colum-height"></i>
                                            </el-tooltip>
                                            <el-dropdown-menu slot="dropdown">
                                                <el-dropdown-item>默认</el-dropdown-item>
                                                <el-dropdown-item>中等</el-dropdown-item>
                                                <el-dropdown-item>紧凑</el-dropdown-item>
                                            </el-dropdown-menu>
                                        </el-dropdown>
                                    </div>
                                </div>
                            </div>
                            <el-table :data="tableData"
                                      @select="selectHandler"
                                      @select-all="selectHandler"
                                      size="small"
                                      :header-cell-style="{backgroundColor:isLight?'#fafafa':'rgba(0,0,0,0.1)'}"
                                      class="demo-doublecol-list__list-tabel">
                                <el-table-column
                                        type="selection"
                                        width="56">
                                </el-table-column>
                                <!--                    <el-table-column label="头像" width="120">-->
                                <!--                        <template slot-scope="{row}">-->
                                <!--                            <img style="width: 80px; height: 80px" :src="row.img" alt="">-->
                                <!--                        </template>-->
                                <!--                    </el-table-column>-->
                                <el-table-column label="姓名"
                                                 prop="cname"
                                                 min-width="160">
                                </el-table-column>
                                <!--                    <el-table-column label="年龄"-->
                                <!--                                     prop="age"-->
                                <!--                                     min-width="80">-->
                                <!--                    </el-table-column>-->
                                <el-table-column label="性别"
                                                 min-width="80">
                                    <template slot-scope="{row}">
                                        {{row.gender?"男":"女"}}
                                    </template>
                                </el-table-column>
                                <el-table-column label="状态" min-width="80">
                                    <template slot-scope="{row}">
                                        <div>
                                            <el-tag type="success" size="small" v-if="row.state===0">在线</el-tag>
                                            <el-tag type="info" size="small" v-if="row.state===1">离开</el-tag>

                                        </div>
                                    </template>
                                </el-table-column>
                                <el-table-column label="信息完整度" min-width="240">
                                    <template slot-scope="{row}">
                                        <div style="width: 200px">
                                            <el-progress :percentage="row.progress"
                                                         :color="customColors">
                                            </el-progress>
                                        </div>
                                    </template>
                                </el-table-column>
                                <el-table-column label="邮箱"
                                                 prop="email"
                                                 v-if="documentClientWidth<1720"
                                                 min-width="200">
                                    <template slot-scope="{row}">
                                        <p class="demo-common-list__list-tabel__text">
                                            {{row.email}}
                                        </p>
                                    </template>
                                </el-table-column>
                                <el-table-column label="创建时间" min-width="176">
                                    <template slot-scope="{row}">
                                        <p class="demo-common-list__list-tabel__text">
                                            {{row.createDate}}
                                        </p>
                                    </template>
                                </el-table-column>
                                <el-table-column label="操作"
                                                 fixed="right"
                                                 min-width="130">
                                    <template slot-scope="{row}">
                                        <el-link type="primary" icon="el-icon-edit" style="margin-right: 16px">编辑</el-link>

                                        <el-dropdown>
                                            <el-link type="primary" >更多<i class="el-icon-arrow-down el-icon--right"></i></el-link>
                                            <el-dropdown-menu slot="dropdown">
                                                <el-dropdown-item>查看</el-dropdown-item>
                                                <el-dropdown-item>删除</el-dropdown-item>
                                            </el-dropdown-menu>
                                        </el-dropdown>

                                    </template>
                                </el-table-column>
                            </el-table>
                            <div style="margin-top: 16px;text-align: right">
                                <el-pagination
                                        background
                                        layout="prev, pager, next"
                                        :total="total">
                                </el-pagination>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </el-card>
        </div>
    </div>
</template>

<script>
    export default {
        data(){
            return {
                //是否展开
                isOpen:false,
                radio:0,
                input:"",
                select:0,
                tableData:[],
                customColors: [
                    {color: '#f56c6c', percentage: 20},
                    {color: '#e6a23c', percentage: 40},
                    {color: '#5cb87a', percentage: 60},
                    {color: '#1989fa', percentage: 80},
                    {color: '#6f7ad3', percentage: 100}
                ],
                total:0,
                selection:[],
            }
        },
        methods:{
            selectHandler(selection){
                this.selection = [];
                selection.forEach((item)=>{
                    this.selection.push(item.id)
                })
            },
            getTableList(){
                this.httpa({
                    url:"/demo/list",
                    method:"get"
                }).then(({data})=>{
                    console.log(data)
                    this.tableData = data.data.list;
                    this.total = data.data.total;
                    this.$nextTick(()=>{
                        console.log(this.$refs.myTable)
                    })
                })
            }
        },
        computed:{
            isLight(){
                return this.$store.state.platform.themeOption.theme!=="custom-dark"
            },
            documentClientHeight: {
                get () {
                    return this.$store.state.common.documentClientHeight
                }
            },
            documentClientWidth: {
                get () {
                    return this.$store.state.common.documentClientWidth
                }
            },
        },
        mounted() {
            console.log(this.documentClientWidth)
        },
        created() {
            this.getTableList()
        }
    }
</script>

<style lang="scss">
    @import "@/platform/assets/scss/mixi.scss";
    .demo-doublecol-list{
        &__header{
            padding:24px;
            background-color: #FFF;
            &-title{
                font-size: 18px;
                line-height: 24px;
                font-weight: bold;
                color: $light--color--text-1;
            }
            &-remarks{
                margin-top: 8px;
                font-size: 14px;
                line-height: 21px;
                color: $light--color--text-4;
            }
        }
        &__main{
            padding: 16px;

            &-left{
                padding: 16px;
            }
            .el-card__header{

            }
            &-table{
                &-header{
                    height: 56px;
                    padding: 0 15px;
                    width: 100%;
                    line-height: 56px;
                    display: flex;
                    -webkit-box-align: center;
                    -ms-flex-align: center;
                    align-items: center;
                    background-color: unset;
                    border-bottom: 1px solid $light--border-color-3;
                    justify-content: center;
                    .operation-btn-group{
                        height: 24px;
                        line-height: 24px;
                        display: inline-block;
                        .operation-btn{
                            display: inline-block;
                            width: 24px;
                            height: 24px;
                            line-height: 24px;
                            text-align: center;
                            cursor: pointer;
                            margin-right: 8px;
                            font-size: 18px;
                        }
                        .operation-btn:last-child{
                            margin-right: 0;
                        }
                    }
                }
                &-title{
                    display: flex;
                    width: 30%;
                    font-size: 16px;
                    color: $light--color--text-3;
                    line-height: 56px;
                }
                &-screen{
                    display: flex;
                    justify-content: flex-end;
                    align-items: center;
                    text-align: right;
                    width: 70%;
                    line-height: 56px;
                    .batch-operation{
                        margin-left: 16px;
                        .el-dropdown__icon{
                            margin: -1px 3px;
                        }
                    }
                }
            }
        }
        &__footer{
            padding: 0 16px;
            position: fixed;
            height:56px;
            bottom: 0;
            width: 100%;
            background-color: #FFF;
            z-index: 98;
            box-shadow: $light--card--shadow__level-1;
            &-left,&-right{
                height: 100%;
                display: flex;
                align-items: center;
                color: $light--color--text-5;
            }
            &-right{
                text-align: right;
                justify-content: flex-end;
            }
            &-left{

                &-text{
                    color: $light--color--text-4;
                }
                &-count{
                    color: $light--color--primary;
                    font-weight: bold;
                }
            }
        }
    }
</style>