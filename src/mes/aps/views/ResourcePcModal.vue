
<template>
    <el-dialog title="请选择算法" :visible.sync="dialogFormVisible">
        <el-form>
            <el-form-item label="算法规则" >
                <el-select v-model="select2"  placeholder="请选择活动区域">
                    <el-option label="最少等待时间" value="1"></el-option>
                    <el-option label="最少超期" value="2"></el-option>
                    <el-option label="优先级优先" value="3"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="handleOk">确 定</el-button>
        </div>
    </el-dialog>

</template>

<script>


    export default {

        name: "ResourcePcModal",

        data () {
            return {
                dialogFormVisible:false,
                insertFlag:false,
                table:[],
                testlabel:"43333333333",
                DateData:'',
                dataObj:{},
                viewFlag:true,
                multipleSelection:{},
                DataName:[],
                orderidList:[],
                select:'',
                sfdata:'',
                flagList:[],
                select1:'',
                select2:'',
                BomIdList:[],
                select5:'',
                selectionRows1:[],
                selectedRowKeys1:[],
                orderId:'',
                type:'radio',
                columnWidth:'1.5%',

                treeData:[],
                reslist:[],
                Data1:[],
//
                Data2:[],
                Data3:[],
                Data4:[],
                Data5:[],
                Data7:[],
                employeeIds:[],
                workIds:[],
                title:"算法操作",
                width:800,
                visible: false,
                model: {},


                tableScroll:{
                    x :200
                },

                labelCol: {
                    xs: { span: 24 },
                    sm: { span: 5 },
                },
                wrapperCol: {
                    xs: { span: 24 },
                    sm: { span: 16 },
                },
                confirmLoading: false,

            }

        },
        mounted() {

        },
        computed:{

        },
        created () {
        },
        methods: {
            open() {
                this. dialogFormVisible= true
                //this.loadRuler()
            },

            close () {
                // this.$emit('close');
                this.dialogFormVisible = false;
            },

            onSelectChange(selectedRowKeys, selectionRows)
            {
                this.selectedRowKeys = selectedRowKeys
                this.selectionRows = selectionRows
                //alert(this.selectedRowKeys[0])
                this.select5 = selectedRowKeys[0]
                this.select = selectionRows[0].combin
                alert( this.select5)
            },



            psJson(){




            },

            async handleOk() {
                var that=this;
               await this.appHttp({
                    url: this.appHttp.adornAppUrl('apsResource/PJsfData'),
                    method: 'post',
                    data: this.appHttp.adornParams({
                        multipleSelection:this.multipleSelection
                    })
                }).then(({data}) => {
                    console.log("2231321")
                    that.sfdata=data;
                })
                console.log("33333333333333")
                console.log( that.sfdata)
                let map = new Map()
                map.set("SFFLAG", this.select2)
                map.set("DATA", this.sfdata)

                this.dataObj = Object.create(null);
                for (let [k, v] of map) {
                    this.dataObj[k] = v;
                }
                for(let i=0;i< this.multipleSelection.length;i++)
                {

                    this.flagList .push(this.multipleSelection[i].paicStatus)

                    this.orderidList .push(this.multipleSelection[i].orderid)

                    this.BomIdList .push(this.multipleSelection[i].steps)

                }
                await this.$router.push({
                    name: 'dhtGant',
                    params: {
                        obj: this.dataObj ,
                        flag:  this.flagList,
                        orderid: this.orderidList,
                        BomId: this.BomIdList,
                        select: this.select2
                    }
                })
                //
                // let that = this
                // let map = new Map()
                // map.set("SFFLAG", this.select2)
                // map.set("DATA", this.sfdata)
                //
                // this.dataObj = Object.create(null);
                // for (let [k, v] of map) {
                //     this.dataObj[k] = v;
                // }
                // for(let i=0;i< this.multipleSelection.length;i++)
                // {
                //
                //     this.flagList .push(this.multipleSelection[i].paicStatus)
                //
                //     this.orderidList .push(this.multipleSelection[i].orderid)
                //
                //     this.BomIdList .push(this.multipleSelection[i].steps)
                //
                // }
                //
                // if (this.viewFlag == true) {
                //     await this.$router.push({
                //         name: 'dhtGant',
                //         params: {
                //             obj: this.dataObj ,
                //             flag:  this.flagList,
                //             orderid: this.orderidList,
                //             BomId: this.BomIdList,
                //             select: this.select2
                //         }
                //     })
                //
                //
                // } else {
                //
                //     // await postAction('aps/apsResource/JQyuce', this.dataObj ).then((res) => {
                //     //     this.DateData = res
                //     //
                //     // })
                //     //
                //     //
                //     // that.$emit("customEvent",this.DateData)
                //
                //
                //
                // }


                this.close()
            },
            handleCancel () {
                this.close()
            },
            //
            // handleChange(){
            //
            //     postAction("aps/apsResource/PJsfData", this.multipleSelection).then((res) => {
            //         if (res) {
            //
            //             this.sfdata=res;
            //         }
            //     })
            //
            //
            //
            //
            // }
        }
    }


</script>
