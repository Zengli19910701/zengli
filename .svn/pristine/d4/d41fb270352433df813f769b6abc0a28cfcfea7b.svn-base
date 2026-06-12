<template>
    <div class="demo-filter-list">
        <div class="demo-filter-list__header">
            <div class="demo-filter-list__header-title">
                查询过滤列表页（单列）
            </div>
            <div class="demo-filter-list__header-remarks">
                当前页面是单列布局，比较常见的布局方式，从上往下堆叠，数据过滤模块在最上方，过滤数据后，用户再由总体到具体的的浏览逻辑理解和分析。
            </div>
        </div>
        <div class="demo-filter-list__main">
            <el-card shadow="never"
                     class="demo-filter-list__main-filter"
                     body-style="padding:16px 16px 0px 16px">
                <el-form size="small"
                         label-width="80px">
                    <el-row :gutter="16">
                        <el-col :xl="5" :lg="7">
                            <el-form-item label="姓名">
                                <el-input></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :xl="6" :lg="10">
                            <el-form-item label="年龄">
                                <el-input-number :min="1"
                                                 :max="140"></el-input-number>
                                 至
                                <el-input-number :min="1"
                                                 :max="140"></el-input-number>
                            </el-form-item>
                        </el-col>
                        <el-col :xl="5" :lg="7">
                            <el-form-item label="性别">
                                <el-select style="width:100%">
                                    <el-option :value="0" label="男"></el-option>
                                    <el-option :value="1" label="女"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col v-if="isOpen"  :xl="5" :lg="5">
                            <el-form-item label="状态">
                                <el-select style="width:100%">
                                    <el-option :value="0" label="在线"></el-option>
                                    <el-option :value="1" label="离开"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col v-if="isOpen" :xl="12" :lg="8">
                            <el-form-item label="创建时间">
                                <el-date-picker
                                        type="datetimerange"
                                        range-separator="至"
                                        start-placeholder="开始日期"
                                        end-placeholder="结束日期">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>
                        <el-col :xl="isOpen?12:8" :lg="isOpen?11:24" style="text-align: right;margin-bottom: 16px">
                            <el-button style="margin-left: 16px" size="small">重置</el-button>
                            <el-button style="margin-left: 16px" size="small" type="primary">查询</el-button>
                            <el-link type="primary"
                                     size="small"
                                     @click="isOpen = !isOpen"
                                     style="margin-left: 16px">
                                {{isOpen?"收起":"展开"}}
                                <i v-if="!isOpen" class="el-icon-arrow-down el-icon--right"></i>
                                <i v-if="isOpen"  class="el-icon-arrow-up el-icon--right"></i>
                            </el-link>
                        </el-col>
                    </el-row>
                </el-form>

            </el-card>
            <el-card shadow="never"
                     class="demo-filter-list__main-table"
                     body-style="padding:0 0 16px 0">
                <div class="demo-filter-list__main-table-header" slot="header">
                    <h2 class="demo-filter-list__main-table-title">列表标题</h2>
                    <div class="demo-filter-list__main-table-screen">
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
                          class="demo-filter-list__list-tabel">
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
    .demo-filter-list{
        .el-button--small.el-dropdown__caret-button{
            .el-dropdown__icon{
                margin: -1px 3px;
            }
        }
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
            .operation-btn-group{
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
            .batch-operation{
                margin-left: 16px;

            }
            .el-card__header{
                background-color: unset;
                border-bottom: 1px solod $light--border-color-3;
            }
            &-table{
                margin-top: 16px;
                &-title{
                    float: left;
                    width: 30%;
                    font-size: 16px;
                    color: $light--color--text-3;
                }
                &-screen{
                    float: right;
                    text-align: right;
                    width: 70%;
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