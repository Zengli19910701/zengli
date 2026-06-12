<template>
    <vxe-toolbar>
        <template v-slot:buttons>
            <vxe-button @click="printEvent3">打印二维码</vxe-button>
        </template>
    </vxe-toolbar>

</template>

<script>

    import QRCode from 'qrcode'

    export default {
        name: "qrcodePrint",
        data() {
            return {
                value: "1242312412421341234213580",
                codeList: [
                    {name: '某年xx1', price: 340, code: 1201545742000},
                    {name: 'vue 开发指南', price: 99, code: 1271545042006},
                    {name: 'vxe-table 从入门到放弃', price: 288, code: 1001545847781},
                    {name: 'vue 进阶用法', price: 188, code: 1201511842009},
                    {name: '某某xx2', price: 860, code: 1201543242003},
                    {name: 'js 从入门到精通', price: 99, code: 1201775849605},
                    {name: 'vxe-table pro 从入门到放弃', price: 888, code: 1201775112606},
                    {name: 'js 进阶宝典', price: 166, code: 1201775849608}
                ]
            };
        },
        methods: {
              async printEvent3() {
                  // 打印样式
                  const printStyle = `
              .title,
              .qrcode {
                text-align: center;
              }
              `
                  // 打印模板
                  const printTmpls = []
                  for (let i = 0; i < this.codeList.length; i++) {
                      // 生成二维码
                      await QRCode.toDataURL(this.codeList.code).then(url => {
                          // 打印模板
                          const tmpl = `
                        <p class="title">在你头上暴扣</p>
                        <div class="qrcode">
                          <img src="${url}">
                          <div style="margin-top: -20px;">二维码扫描</div>
                        </div>
                        `
                          printTmpls.push(tmpl)
                      })
                  }


                  this.$XPrint({
                      sheetName: '打印二维码模板',
                      style: printStyle,
                      content: printTmpls.join('')
                  })
              }
        }
    }
</script>

<style scoped>

</style>