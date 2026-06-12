<template>
    <div style="padding: 20px;">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>DEMO</h1>
                    <p>DEMO 路由配置在router/staticRouter.js，此文件一般是用在开发环境下配置左侧菜单路由。</p>

                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 10px">
                <el-card>
                    <el-button size="medium" type="success" @click="addHandler">添加</el-button>
                    <el-button @click="processShellTestClick">工作流测试按钮</el-button>
                    <el-button @click="removeTabHandle">关闭选项卡</el-button>

                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 10px">
                <el-card>
                    <el-table :data="list">
                        <el-table-column label="demoId" prop="id">
                        </el-table-column>
                        <el-table-column label="名称" prop="name">
                        </el-table-column>
                        <el-table-column label="操作">
                            <template slot-scope="{row}">
                                <el-button size="mini" plain type="danger" @click="deleteHandler(row)">删除</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 10px">
                <el-card>
                    <h1>欢迎使用！</h1>
                    <el-col :span="8" style="padding: 20px 0">
                        <router-link to="Demo2" style="color: #0fc590">跳转到 Demo2</router-link>
                    </el-col>
                    <el-col :span="8" style="padding: 20px 0">
                        <router-link to="Demo3" style="color: #0fc590">跳转到 Demo3</router-link>
                    </el-col>
                    <el-col :span="8" style="padding: 20px 0">
                        <router-link to="Demo4" style="color: #0fc590">跳转到 Demo4</router-link>
                    </el-col>
                </el-card>
            </el-col>
        </el-row>
    </div>

</template>

<script>

    export default {
        name: "Demo",
        data(){
            return {
                list:[
                    {name:'name1', id:'id1'},
                    {name:'name2', id:'id2'},
                    {name:'name3', id:'id3'},
                    {name:'name4', id:'id4'},
                    {name:'name5', id:'id5'},
                    {name:'name6', id:'id6'},
                    {name:'name7', id:'id7'},
                ],
            }
        },
        inject:['closeCurrentTab'],
        components:{
        },
        computed:{
            listLength(){
                return this.list.length+1
            }
        },
        methods:{
            processShellTestClick(){
                this.$router.createDynamicRoute({
                    //路由名称
                    name: '采购流程-2019-10-21-1-2-3-4',
                    //路由地址
                    path: '采购流程-2019-10-21-1-2-3-4',
                    //引用组件地址
                    url: 'platform/common/components/ProcessShell',
                    //标签页 title
                    title: '采购流程-2019-10-21-1-2-3-4',
                }, {taskId: "dsdsdsdsd"})
            },
            deleteHandler(row){
                this.list = this.list.filter(item=>item!==row);
            },
            removeTabHandle(){
                this.closeCurrentTab()
            },
            addHandler(){
                this.list.push({
                    name:'name-'+this.getUid(),
                    id:'id-'+this.getUid()
                })
            }
        }
    }
</script>
