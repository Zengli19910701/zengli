<template>

    <div class="demo-common-list" :style="{marginBottom:selection.length>0?'60px':'0'}">
        <div class="demo-common-list__header">
            <div class="demo-common-list__header-title">
                列表页
            </div>
            <div class="demo-common-list__header-remarks">
                列表页可以查看和处理大量的条目，常有导航至详情的作用。用户可在列表页对条目进行筛选、对比、新增、分析、下钻至条目完整详情页等操作。
                <br />
                当前页面提供每条条目的概览信息，点击列表可导航至条目详情。页面内常提供统计功能，供用户了解总体进展。可作为简易版的工作台使用。
            </div>
        </div>
        <div class="demo-common-list__main">
            <el-card shadow="hover" class="demo-common-list__count">
                <div class="demo-common-list__count-item">
                    <p>我的待办</p>
                    <h3>8个任务</h3>
                </div>
                <div class="demo-common-list__count-item">
                    <p>本周任务平均处理时间</p>
                    <h3>32分钟</h3>
                </div>
                <div class="demo-common-list__count-item">
                    <p>本周完成任务数</p>
                    <h3>24个任务</h3>
                </div>
            </el-card>
            <el-card shadow="hover" class="demo-common-list__list">
                <div class="demo-common-list__list-header" slot="header">
                    <h2 class="demo-common-list__list-title">列表标题</h2>
                    <div class="demo-common-list__list-screen">

                        <el-radio-group v-model="radio" size="small" style="margin-right: 16px">
                            <el-radio-button :label="0">在线</el-radio-button>
                            <el-radio-button :label="1">离开</el-radio-button>
                        </el-radio-group>

                        <el-input style="width: 30%; margin-right: 16px" placeholder="请输入搜索内容" v-model="input" size="small" class="input-with-select">
                            <el-button slot="append" icon="el-icon-search"></el-button>
                        </el-input>
                        <el-divider v-if="selection.length>0" direction="vertical"></el-divider>
                        <el-dropdown class="demo-common-list__list-screen-batch-operation" v-if="selection.length>0" size="small" split-button>
                            批量操作
                            <el-dropdown-menu slot="dropdown">
                                <el-dropdown-item>删除</el-dropdown-item>
                                <el-dropdown-item>审批</el-dropdown-item>
                            </el-dropdown-menu>
                        </el-dropdown>
                    </div>
                </div>
                <div class="demo-common-list__list-add-btn">
                    <i class="el-icon-plus"></i>
                    添加任务
                </div>
                <el-table :data="tableData"
                          size="small"
                          @select="selectHandler"
                          @select-all="selectHandler"
                          :header-row-style="{backgroundColor:'#000'}"
                          class="demo-common-list__list-tabel">
                    <el-table-column
                            type="selection"
                            width="56">
                    </el-table-column>
                    <el-table-column label="头像" width="120">
                        <template slot-scope="{row}">
                            <img style="width: 80px; height: 80px" :src="row.img" alt="">
                        </template>
                    </el-table-column>
                    <el-table-column label="姓名"
                                     min-width="160">
                        <template slot-scope="{row}">
                            <h4 class="demo-common-list__list-tabel__cname">{{row.cname}}</h4>
                            <p class="demo-common-list__list-tabel__name">{{row.name}}</p>
                        </template>
                    </el-table-column>
                    <el-table-column label="年龄"
                                     prop="age"
                                     min-width="80">
                    </el-table-column>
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
                                     min-width="160">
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
<!--        v-if="selection.length>0"-->
<!--        <transition enter-active-class="animated fadeInUp animate__faster"-->
<!--                    leave-active-class="animate__faster animated fadeOutDown">-->
<!--            <div class="demo-common-list__footer" v-if="selection.length>0">-->
<!--                <el-row style="height: 100%">-->
<!--&lt;!&ndash;                    type="flex"&ndash;&gt;-->
<!--&lt;!&ndash;                    justify="end"&ndash;&gt;-->
<!--&lt;!&ndash;                    align="middle"&ndash;&gt;-->
<!--                    <el-col :span="8" class="demo-common-list__footer-left">-->
<!--                        <span class="demo-common-list__footer-left-text">-->
<!--                            已选-->
<!--                            <span class="demo-common-list__footer-left-count">{{selection.length}}</span>-->
<!--                            项-->
<!--                        </span>-->
<!--                    </el-col>-->
<!--                    <el-col :span="16" class="demo-common-list__footer-right">-->
<!--                        批量操作：-->
<!--                        <el-button size="small">-->
<!--                            审批通过-->
<!--                        </el-button>-->
<!--                        <el-button size="small" type="danger">-->
<!--                            删除-->
<!--                        </el-button>-->
<!--                    </el-col>-->
<!--                </el-row>-->
<!--            </div>-->
<!--        </transition>-->


    </div>
</template>

<script>
    export default {
        data(){
            return {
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
    .demo-common-list{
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
        }
        &__count{
            padding: 16px;
            margin-bottom: 16px;
            &-item{
                float: left;
                width: 33.33%;
                border-right: 1px solid $light--border-color-1;
                text-align: center;
                >p{
                    color: $light--color--text-5;
                    margin-bottom: 8px;
                }
                >h3{
                    color: $light--color--text-3;
                }
            }
            &-item:last-child{
                border-right: unset;
            }
        }
        &__list{
            .el-card__header{
                background-color: unset;
                border: unset;
            }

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
                line-height: 56px;
                &-batch-operation{
                    margin-left: 16px;
                    .el-dropdown__icon{
                        margin: -1px 3px;
                    }
                }
            }
            &-add-btn{
                width: 100%;
                height: 32px;
                line-height: 30px;
                text-align: center;
                margin-bottom: 16px;
                cursor: pointer;
                color: $light--color--text-4;
                border: 1px $light--border-color-1 dashed;
            }
            &-add-btn:hover{
                color: $light--color--success;
                border: 1px $light--color--success dashed;
            }
            .el-card__body{
                padding: 16px;
            }
            .el-progress__text{
                font-size: 12px !important;
            }
            &-tabel{
                &__cname{
                    color:$light--color--text-3
                }
                &__name{
                    color:$light--color--text-5
                }
                &__text{
                    color:$light--color--text-4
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
                //justify-content:end;
                //justify-content: flex-end;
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