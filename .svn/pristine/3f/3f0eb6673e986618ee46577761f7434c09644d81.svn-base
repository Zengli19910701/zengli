<template>
    <article>
        <vxe-toolbar print>
            <template v-slot:buttons>
                <vxe-button @click="printEvent1">打印出货单据</vxe-button>
            </template>
        </vxe-toolbar>

        <vxe-table
                border
                size="mini"
                style="height: 100%"
                ref="xTable"
                :print-config="printConfig"
                :data="tableData">
            <vxe-table-column type="checkbox" width="60"></vxe-table-column>
            <vxe-table-column type="seq" width="60"></vxe-table-column>
            <vxe-table-column field="name" title="姓名"></vxe-table-column>
            <vxe-table-column field="role" title="角色"></vxe-table-column>
            <vxe-table-column field="age" title="年级"></vxe-table-column>
            <vxe-table-column field="address" title="地址"></vxe-table-column>
        </vxe-table>

    </article>
</template>
<script>
    // 打印样式
    const printStyle = `
        .title {
          text-align: center;
        }
        .my-list-row {
          display: inline-block;
          width: 100%;
        }
        .my-list-col {
          float: left;
          width: 33.33%;
          height: 28px;
          line-height: 28px;
        }
        .my-top,
        .my-bottom {
          font-size: 12px;
        }
        .my-top {
          margin-bottom: 5px;
        }
        .my-bottom {
          margin-top: 30px;
          text-align: right;
        }
        `
    export default {
        data() {
            return {
                value: '吕睿',
                // printConfig: {
                //     sheetName: '打印出货单据',
                //     style: printStyle,
                //     beforePrintMethod: ({content}) => {
                //         return topHtml + content + bottomHtml
                //     }
                // },
                tableData: [
                    {
                        id: 10001,
                        name: 'Test1',
                        nickname: 'T1',
                        role: 'Develop',
                        sex: 'Man',
                        age: 28,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10002,
                        name: 'Test2',
                        nickname: 'T2',
                        role: 'Test',
                        sex: 'Women',
                        age: 22,
                        address: 'Shanghai'
                    },
                    {id: 10003, name: 'Test3', nickname: 'T3', role: 'PM', sex: 'Man', age: 32, address: 'Beijing'},
                    {
                        id: 10004,
                        name: 'Test4',
                        nickname: 'T4',
                        role: 'Designer',
                        sex: 'Women ',
                        age: 23,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10005,
                        name: 'Test5',
                        nickname: 'T5',
                        role: 'Develop',
                        sex: 'Women ',
                        age: 30,
                        address: 'Shenzhen'
                    },
                    {
                        id: 10006,
                        name: 'Test6',
                        nickname: 'T6',
                        role: 'Designer',
                        sex: 'Women ',
                        age: 21,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10007,
                        name: 'Test7',
                        nickname: 'T7',
                        role: 'Test',
                        sex: 'Man ',
                        age: 29,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10008,
                        name: 'Test8',
                        nickname: 'T8',
                        role: 'Develop',
                        sex: 'Man ',
                        age: 35,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10001,
                        name: 'Test1',
                        nickname: 'T1',
                        role: 'Develop',
                        sex: 'Man',
                        age: 28,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10002,
                        name: 'Test2',
                        nickname: 'T2',
                        role: 'Test',
                        sex: 'Women',
                        age: 22,
                        address: 'Shanghai'
                    },
                    {id: 10003, name: 'Test3', nickname: 'T3', role: 'PM', sex: 'Man', age: 32, address: 'Beijing'},
                    {
                        id: 10004,
                        name: 'Test4',
                        nickname: 'T4',
                        role: 'Designer',
                        sex: 'Women ',
                        age: 23,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10005,
                        name: 'Test5',
                        nickname: 'T5',
                        role: 'Develop',
                        sex: 'Women ',
                        age: 30,
                        address: 'Shenzhen'
                    },
                    {
                        id: 10006,
                        name: 'Test6',
                        nickname: 'T6',
                        role: 'Designer',
                        sex: 'Women ',
                        age: 21,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10007,
                        name: 'Test7',
                        nickname: 'T7',
                        role: 'Test',
                        sex: 'Man ',
                        age: 29,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10008,
                        name: 'Test8',
                        nickname: 'T8',
                        role: 'Develop',
                        sex: 'Man ',
                        age: 35,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10001,
                        name: 'Test1',
                        nickname: 'T1',
                        role: 'Develop',
                        sex: 'Man',
                        age: 28,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10002,
                        name: 'Test2',
                        nickname: 'T2',
                        role: 'Test',
                        sex: 'Women',
                        age: 22,
                        address: 'Shanghai'
                    },
                    {id: 10003, name: 'Test3', nickname: 'T3', role: 'PM', sex: 'Man', age: 32, address: 'Beijing'},
                    {
                        id: 10004,
                        name: 'Test4',
                        nickname: 'T4',
                        role: 'Designer',
                        sex: 'Women ',
                        age: 23,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10005,
                        name: 'Test5',
                        nickname: 'T5',
                        role: 'Develop',
                        sex: 'Women ',
                        age: 30,
                        address: 'Shenzhen'
                    },
                    {
                        id: 10006,
                        name: 'Test6',
                        nickname: 'T6',
                        role: 'Designer',
                        sex: 'Women ',
                        age: 21,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10007,
                        name: 'Test7',
                        nickname: 'T7',
                        role: 'Test',
                        sex: 'Man ',
                        age: 29,
                        address: 'vxe-table 从入门到放弃'
                    },
                    {
                        id: 10008,
                        name: 'Test8',
                        nickname: 'T8',
                        role: 'Develop',
                        sex: 'Man ',
                        age: 35,
                        address: 'vxe-table 从入门到放弃'
                    }
                ]
            }
        },
        methods: {
            printEvent1() {
                // 打印顶部内容模板
                const topHtml = `
                    <h1 class="title">出货单据</h1>
                    <div class="my-top">
                      <div class="my-list-row">
                        <div class="my-list-col">出货人：${this.value}</div>
                        <div class="my-list-col">发货单号：X2665847132654</div>
                        <div class="my-list-col">发货日期：2020-09-20</div>
                      </div>
                      <div class="my-list-row">
                        <div class="my-list-col"><p>收货人：大麻花</p></div>
                        <div class="my-list-col">收货地址：火星第七区18号001</div>
                        <div class="my-list-col">联系电话：10086</div>
                      </div>
                    </div>
                    `
                // 打印底部内容模板
                const bottomHtml = `
                    <div class="my-bottom">
                      <div class="my-list-row">
                        <div class="my-list-col"></div>
                        <div class="my-list-col">创建人：小徐</div>
                        <div class="my-list-col">创建日期：${new Date().getDay()}</div>
                      </div>
                    </div>
                    `
                this.$refs.xTable.print({
                    sheetName: '打印出货单据',
                    style: printStyle,
                    columns: [
                        {type: 'seq'},
                        {field: 'name'},
                        {field: 'role'},
                        {field: 'address'}
                    ],
                    beforePrintMethod: ({content}) => {
                        // 拦截打印之前，返回自定义的 html 内容
                        return topHtml + content + bottomHtml
                    }
                })
            }
        }
    }
</script>
