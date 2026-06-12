<template>
    <div style="padding: 16px;text-align: center">
        <template>
            <el-card>
            <el-transfer
                    v-model="value"
                    :props="{
                      key: 'value',
                      label: 'desc'
                    }"
                    :data="data">
            </el-transfer>
            </el-card>
        </template>
    </div>
</template>

<script>
    export default {
        name: "model8",
        data() {
            const generateData = _ => {
                const data = [];
                for (let i = 1; i <= 15; i++) {
                    data.push({
                        value: i,
                        desc: `备选项 ${i}`,
                        disabled: i % 4 === 0
                    });
                }
                return data;
            };
            return {
                data: generateData(),
                value: []
            }
        },
        created() {

        },
        methods: {
            // getDataList() {
            //     this.appHttp({
            //         url: this.appHttp.adornAppUrl('/testModel'),
            //         method: 'get',
            //         params: this.appHttp.adornParams({
            //         })
            //     }).then(({data}) => {
            //             console.log(data)
            //     })
            // },
        }
    }
</script>

<style scoped>

</style>