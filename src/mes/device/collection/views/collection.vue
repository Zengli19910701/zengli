<template>
    <article>
        <el-button @click="getDataList">刷新</el-button>
        <el-table
                :data="dataList"
                border
                size="middle"
                :show-header="false"
                style="width: 100%;position: absolute;bottom: 0">
            <el-table-column align="center">

                <el-table-column
                        prop="1">
                </el-table-column>
                <el-table-column
                        prop="2">
                </el-table-column>
                <el-table-column
                        prop="3">
                </el-table-column>
                <el-table-column
                        prop="4">
                </el-table-column>
                <el-table-column
                        prop="5">
                </el-table-column>
                <el-table-column
                        prop="6">
                </el-table-column>
                <el-table-column
                        prop="7">
                </el-table-column>
                <el-table-column
                        prop="8">
                </el-table-column>
            </el-table-column>
        </el-table>
    </article>

</template>

<script>
    export default {
        name: "collection",
        data() {
            return {
                dataList: [{
                    1: '压力_粗滤器1前：',
                    2: '',
                    3: '压力_粗滤器2前：',
                    4: '',
                    5: '压力_供应泵1前：',
                    6: '',
                    7: '压力_供应泵1前：',
                    8: '',
                }, {
                    1: '压力_供应泵后：',
                    2: '',
                    3: '压力_供应泵1前：',
                    4: '',
                    5: '压力_供应泵2前：',
                    6: '',
                    7: '压力_增压泵后',
                    8: '',
                }, {
                    1: '压力_混油桶：',
                    2: '',
                    3: '压力_燃料出口：',
                    4: '',
                    5: '压力_自清滤器前：',
                    6: '',
                    7: '压力_自清滤器后：',
                    8: '',
                }, {
                    1: '温度_混油桶：',
                    2: '',
                    3: '温度_混油桶前：',
                    4: '',
                    5: '温度_加热器1前：',
                    6: '',
                    7: '温度_加热器2前',
                    8: '',
                }, {
                    1: '温度_加热器后：',
                    2: '',
                    3: '温度_冷却器前：',
                    4: '',
                    5: '温度_冷却器后：',
                    6: '',
                    7: '温度_出口处：',
                    8: '',
                },
                ]

            }
        },
        created() {
            this.getDataList();
        },
        components: {},
        methods: {
            getDataList() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/dataCollection/plcTest'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                    })
                }).then(({data}) => {
                    this.dataList[0]["2"] = data.list[0] + " " + "Mpa";
                    this.dataList[0]["4"] = data.list[1] + " " + "Mpa";
                    this.dataList[0]["6"] = data.list[2] + " " + "Mpa";
                    this.dataList[0]["8"] = data.list[3] + " " + "Mpa";

                    this.dataList[1]["2"] = data.list[4] + " " + "Mpa";
                    this.dataList[1]["4"] = data.list[5] + " " + "Mpa"
                    this.dataList[1]["6"] = data.list[6] + " " + "Mpa";
                    this.dataList[1]["8"] = data.list[7] + " " + "Mpa";

                    this.dataList[2]["2"] = data.list[8] + " " + "Mpa";
                    this.dataList[2]["4"] = data.list[9] + " " + "Mpa";
                    this.dataList[2]["6"] = data.list[11] + " " + "Mpa";
                    this.dataList[2]["8"] = data.list[12] + " " + "Mpa";

                    this.dataList[3]["2"] = data.list[15] + " " + "℃";
                    this.dataList[3]["4"] = data.list[16] + " " + "℃";
                    this.dataList[3]["6"] = data.list[17] + " " + "℃";
                    this.dataList[3]["8"] = data.list[19] + " " + "℃";

                    this.dataList[4]["2"] = data.list[19] + " " + "℃";
                    this.dataList[4]["4"] = data.list[20] + " " + "℃";
                    this.dataList[4]["6"] = data.list[21] + " " + "℃";
                    this.dataList[4]["8"] = data.list[22] + " " + "℃";


                })
            },
        }
    }
</script>

<style scoped>

</style>