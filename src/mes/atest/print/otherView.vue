<template>
    <article>
        <svg id="barcode"></svg>
        <svg id="barcode1" style="text-align: center"></svg>

    </article>
</template>

<script>
    import JsBarcode from 'jsbarcode'



    export default {
        name: "xiazai",
        data() {
            return {
                recipe:'i fu le U'
            };
        },
        mounted(){
            this.barcode();
            this.barcode1();
        },

        methods: {

            barcode() {
                JsBarcode("#barcode", this.recipe, {

                    format: "CODE128",//选择要使用的条形码类型

                    text: this.recipe,

                    displayValue: true,//是否在条形码下方显示文字

                    textPosition: "top"//设置文本的垂直位置
                })
            },
            barcode1() {
                JsBarcode("#barcode1", '123456789', {

                    format: "CODE128",//选择要使用的条形码类型

                    text: '123456789',

                    displayValue: true,//是否在条形码下方显示文字

                    textPosition: "top"//设置文本的垂直位置
                })
            },
        }
    }
</script>

<style scoped>

</style>