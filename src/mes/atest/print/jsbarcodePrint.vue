<template>
    <vxe-toolbar>
        <template v-slot:buttons>
            <vxe-button @click="printEvent2">打印条形码</vxe-button>
        </template>
    </vxe-toolbar>
</template>

<script>
    import jsbarcode from 'jsbarcode'

    export default {
        name: "jsbarcodePrint",
        data () {
            return {
                codeList: [
                    { name: '某年xx1', price: 340, code: 1201545742000 },
                    { name: 'vue 开发指南', price: 99, code: 1271545042006 },
                    { name: 'vxe-table 从入门到放弃', price: 288, code: 1001545847781 },
                    { name: 'vue 进阶用法', price: 188, code: 1201511842009 },
                    { name: '某某xx2', price: 860, code: 1201543242003 },
                    { name: 'js 从入门到精通', price: 99, code: 1201775849605 },
                    { name: 'vxe-table pro 从入门到放弃', price: 888, code: 1201775112606 },
                    { name: 'js 进阶宝典', price: 166, code: 1201775849608 }
                ]
            }
        },


        components: {
        jsbarcode
        },

        methods: {
            printEvent2 () {
                // 打印样式
                const printStyle = `
              .bar-code {
                display: inline-block;
                width: 100%;
                height: 240px;
                float: center;
                text-align: center;
              }
              `
                // 打印模板
                const printTmpls = []
                this.codeList.forEach(item => {
                    const img = document.createElement('img')
                    // 生成条形码
                    jsbarcode(img, item.code, {
                        lineColor: '#000',
                        width: 2,
                        height: 80,
                        displayValue: true
                    })
                    const tmpl = `
                <div class="bar-code">
                  <p>${item.name}</p>
                  ${img.outerHTML}
                  <p>统一售价：￥${item.price}</p>
                </div>
                `
                    printTmpls.push(tmpl)
                })

                this.$XPrint({
                    sheetName: '打印条形码模板',
                    style: printStyle,
                    content: printTmpls.join('')
                })
            }
        }
    }
</script>

<style scoped>

</style>