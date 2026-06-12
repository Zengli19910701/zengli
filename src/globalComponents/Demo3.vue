<template>
    <div style="padding: 20px;">
        <el-row :gutter="20">
            <el-col :span="24">
                <el-card>
                    <h1>DEMO3</h1>
                    <el-col :span="24" style="margin-top: 15px">
                        <el-button @click="jumpHandler">返回</el-button>
                    </el-col>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 10px">
                <el-card>
                    <h1>数据缓存</h1>
                    <p style="margin-top: 10px">已从平台请求到并缓存在sessionStorage的数据</p>
                    <p style="margin-top: 10px">userInfo:角色信息、用户信息</p>
                    <p style="margin-top: 10px">menuList:左侧菜单数据</p>
                    <p style="margin-top: 10px">permissions:权限数据</p>
                </el-card>
            </el-col>
            <el-col :span="24" style="margin-top: 10px">
                <el-card>
                    <h1>http get请求</h1>
                    <el-input v-model="code" type="textarea" rows="10">

                    </el-input>

                    <p style="color: #4a8aff">
                        这是一个左侧菜单数据的get请求,打开浏览器控制台便可看到请求数据。
                    </p>
                    <h3 style="margin-top: 10px">上方请求，渲染结果</h3>
                    <el-table :data="listData" :tree-props="{children: 'children'}" row-key="id">
                        <el-table-column prop="name" label="名称"></el-table-column>
                        <el-table-column prop="id" label="ID"></el-table-column>
                    </el-table>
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
                listData:[],
                code:'//请求方法\n' +
                    'getMenuDate(){\n' +
                    '   this.$http({\n' +
                    '       url: this.$http.adornUrl(\'/sysMenus/tree/\' + Vue.cookie.get(\'appName\')),//,\n' +
                    '       method: \'get\',\n' +
                    '       params: this.$http.adornParams({})\n' +
                    '   }).then(({data}) => {\n' +
                    '       if (data && data.code === 40000) {\n' +
                    '           console.log(\'菜单数据http请求成功，代码4000：\',data);\n' +
                    '       } else {\n' +
                    '           console.warn(\'菜单数据http请求成功，但是返回错误代码：\',data.code);\n' +
                    '       }\n' +
                    '   }).catch((error) => {\n' +
                    '       console.log(\'菜单数据http请求失败：\',error);\n' +
                    '   })\n' +
                    '}'
            }
        },
        inject:["processShell"],
        computed:{
            listLength(){
                return this.list.length+1
            }
        },
        created(){
            this.getMenuDate()
            console.log(this.processShell.currentFormId)
        },
        methods:{
            jumpHandler(){
                this.$router.push('Demo')
            },
            getMenuDate(){
                this.$http({
                    url: this.$http.adornUrl('/sysMenus/action/tree/' + this.platformConfig.appName||this.$cookie.get('appName')),//,
                    method: 'get',
                    //这里是 get 请求传参, url.com?id=1251
                    params: this.$http.adornParams({
                        id:'xxxx'
                    }),
                    //如果是post请求，传参方式
                    data:{}
                }).then(({data}) => {
                    //成功回调
                    if (data && data.code === 40000) {
                        console.log('http请求成功，代码4000：',data);
                        this.listData = data.list;
                    } else {
                        console.warn('http请求成功，但是返回错误代码：',data.code);
                    }
                }).catch((error) => {
                    //失败回调
                    console.log('http请求失败：',error);
                })
            }
        }
    }
</script>

<style scoped>

</style>
