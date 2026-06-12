<template>

    <div class="demo-card-list" >
        <div class="demo-card-list__header">
            <div class="demo-card-list__header-title">
                卡片列表
            </div>
            <div class="demo-card-list__header-remarks">
                卡片列表,在用户无需以特定顺序浏览条目，将每个条目以富有吸引力的方式呈现。
            </div>
        </div>
        <div class="demo-card-list__main">
            <el-row :gutter="16" class="demo-card-list__main-list">
                <el-col :span="6">
                    <el-card shadow="never" body-style="height:200px" class="demo-card-list__main-add">
                        <i style="display: block" class="el-icon-plus"> 新增</i>
                    </el-card>
                </el-col>
                <el-col :span="6" v-for="item in tableData">
                    <el-card shadow="hover" body-style="padding:0" class="demo-card-list__main-item">
                        <div class="content">
                            <div class="left">
                                <img :src="item.img" alt="">
                            </div>
                            <div class="right">
                                <h3>{{item.cname}}</h3>
                                <p>{{item.remarks}}</p>
                            </div>
                        </div>
                        <el-row class="footer">
                            <el-col :span="6" class="footer-btn">
                                <el-tooltip class="item" effect="dark" content="编辑" placement="bottom">
                                <i class="el-icon-edit"></i>
                                </el-tooltip>
                            </el-col>
                            <el-col :span="6" class="footer-btn">
                                <el-tooltip class="item" effect="dark" content="收藏" placement="bottom">
                                <i class="el-icon-star-off"></i>
                                </el-tooltip>
                            </el-col>
                            <el-col :span="6" class="footer-btn">
                                <el-tooltip class="item" effect="dark" content="设置" placement="bottom">
                                <i class="el-icon-setting"></i>
                                </el-tooltip>
                            </el-col>
                            <el-col :span="6" class="footer-btn">
                                <el-tooltip class="item" effect="dark" content="删除" placement="bottom">
                                <i class="el-icon-delete"></i>
                                </el-tooltip>
                            </el-col>
                        </el-row>

                    </el-card>
                </el-col>

            </el-row>
            <div style="text-align: right">
                <el-pagination
                        background
                        layout="prev, pager, next"
                        :total="total">
                </el-pagination>
            </div>
        </div>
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
                total:0
            }
        },
        methods:{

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
        mounted() { console.log(this.documentClientWidth)
        },
        created() {
            this.getTableList()
        }
    }
</script>

<style lang="scss">
    @import "@/platform/assets/scss/mixi.scss";
    .demo-card-list{
        &__header{
            padding:24px;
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
            padding:0 16px 16px 16px;
            &-add{
                cursor: pointer;
                border: 1px dashed $light--border-color-1;
                .el-icon-plus{
                    font-size: 16px;
                    color: $light--color--text-5;
                }
                .el-card__body{
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
            }
            &-item{
                margin-bottom: 16px;
                .content{
                    height:152px;
                    padding: 16px;
                    .left{
                        float: left;
                        width: 80px;
                        >img{
                            width: 80px;
                            height: 80px;
                            background-color: $light--color--level-1-bg;
                        }
                    }
                    .right{
                        float: left;
                        padding-left: 16px;
                        width: calc(100% - 80px);
                        >h3{
                            margin-bottom: 8px;
                            color: $light--color--text-2;
                        }
                        >p{
                            display: -webkit-box;
                            height: 88px;
                            font-size: 14px;
                            -webkit-line-clamp: 4;
                            color: $light--color--text-4;
                            -webkit-box-orient: vertical;
                            overflow: hidden;
                        }
                    }
                }
                .footer{
                    border-top:1px solid $light--border-color-4;
                    height: 48px;
                    &-btn{
                        cursor: pointer;
                        height: 100%;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        font-size: 16px;
                        &:hover{
                            color: $light--color--primary;
                        }
                    }

                }
            }
        }
    }
</style>