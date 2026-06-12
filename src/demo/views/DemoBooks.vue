<template>
    <el-row style="padding: 15px" :gutter="10">
        <el-col :span="24">
            <el-card>
                <el-button type="success" size="medium" @click="addBook">添加</el-button>
            </el-card>
        </el-col>
        <el-col :span="24" style="padding-top:10px">
            <el-card>
                <el-table :data="listData">
                    <el-table-column label="书籍名称" prop="name"></el-table-column>
                    <el-table-column label="书籍价格" prop="price"></el-table-column>
                    <el-table-column>
                        <template slot-scope="{row}">
                            <el-button type="primary" size="mini" @click="updateBook(row)">修改</el-button>
                            <el-button type="danger" size="mini"  @click="deleteBook(row)">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-card>
        </el-col>
        <Add-Book-Pop @add-success="successHandler" @edit-success="successHandler" ref="addBook"></Add-Book-Pop>
    </el-row>

</template>

<script>
    export default {
        name: "DemoBooks",
        data(){
            return {
                listData:[],
                currentPage:1,
                size:10
            }
        },
        created(){
            this.getBooks()
        },
        components:{
            AddBookPop:()=>import('../components/AddBook')
        },
        methods:{
            // 新增&修改，成功事件回调函数函数
            successHandler(){
                this.getBooks()
            },
            //
            getBooks(){
                this.$http({
                    method:'get',
                    params:this.$http.adornParams({
                        current:this.currentPage,
                        size:this.size
                    }),
                    url:this.$http.adornUrl('/demo/books',false),
                }).then((result)=>{
                    console.log('书籍',result)
                    this.listData = result.data.page.records
                })
            },
            updateBook(rowData){
                this.$refs.addBook.editInit(rowData)
            },
            deleteBook(row){
                this.$confirm(`您确定要删除${row.name}?`,{
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(()=>{
                    this.$http({
                        url:this.$http.adornUrl('/demo/books',false),
                        method:'delete',
                        data:{
                            id:row.id
                        }
                    }).then((result)=>{
                        console.log(result)
                    }).catch()
                }).catch()
            },
            addBook(){
                this.$refs.addBook.addInit()
            }
        }
    }
</script>

<style scoped>

</style>
