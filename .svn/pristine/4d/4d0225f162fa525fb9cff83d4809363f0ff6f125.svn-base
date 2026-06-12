<template>
    <div class="el-card" :class="shadow ? 'is-' + shadow + '-shadow' : 'is-always-shadow'" :style="cardStyle">
        <div class="el-card__header" v-if="$slots.header || header" :style="headerStyle">
            <slot name="header">{{ header }}</slot>
        </div>
        <!-- <div :class="{'el-card__body':layout!='hvbox',ace_body:layout=='hvbox'}" :style="bodyStyle"> -->
        <div :class="layout ? 'ace_body' : 'el-card__body'" :style="bodyStyle">
            <slot></slot>
        </div>
    </div>
</template>

<script>
    import AceContainer from "../../component/wrapper/AceContainer";

    export default {
        name: 'AceCard',
        mixins: [AceContainer],
        data() {
            return {
                cardStyle: {},
                bodyStyle: {},
                headerStyle: {},
                styleName: 'cardStyle',
                colorWatch: true,
                marginWatch: true,
                paddingWatch: true,
                bgColorWatch: true,
                fontSizeWatch: true,
                layoutWatch: true,
                borderWatch: true,
                widthWatch: true,
                heightWatch: true
            }
        },
        props: {
            header: {},
            shadow: {
                type: String
            },
            headerHeight: "",
            headerPadding: "",
            headerPaddingTop: "",
            headerPaddingBottom: "",
            headerPaddingLeft: "",
            headerPaddingRight: "",
            headerBackgroundColor: {
                type: String,
                default: "#eff3f9"
            },
            headerFontSize: "",
            headerFontColor: "",
            headerFontWeight: "",
            headerTextAlign: "",
            headerLineHeight: "",
            bodyHeight: "",
            bodyPadding: "",
            bodyPaddingTop: "",
            bodyPaddingBottom: "",
            bodyPaddingLeft: "",
            bodyPaddingRight: "",
            bodyFontSize: "",
            bodyLineHeight:"",
            bodyFontColor: "",
            bodyTextAlign: "",
        },
        created() {
            this.headerStyle["height"] = this.headerHeight;
            // if (this.headerPadding == undefined) {
            //     this.headerStyle["paddingTop"] = this.headerPaddingTop;
            //     this.headerStyle["paddingBottom"] = this.headerPaddingBottom;
            //     this.headerStyle["paddingLeft"] = this.headerPaddingLeft;
            //     this.headerStyle["paddingRight"] = this.headerPaddingRight;
            // } else {
            //     this.headerStyle["padding"] = this.headerPadding;
            // };
            this.headerStyle["backgroundColor"] = this.headerBackgroundColor;
            this.headerStyle["fontSize"] = this.headerFontSize;
            this.headerStyle["color"] = this.headerFontColor;
            this.headerStyle["fontWeight"] = this.headerFontWeight;
            this.headerStyle["textAlign"] = this.headerTextAlign;
            this.headerStyle["lineHeight"] = this.headerLineHeight;
            this.bodyStyle["height"] = this.bodyHeight;
            this.bodyStyle["overflow"] = "auto";
            this.bodyStyle["fontSize"] = this.bodyFontSize;
            this.bodyStyle["lineHeight"] = this.bodyLineHeight;
            this.bodyStyle["color"] = this.bodyFontColor;
            this.bodyStyle["textAlign"] = this.bodyTextAlign;
        },
        watch: {
            headerHeight() {
                this.headerStyle["height"] = this.headerHeight;
            },
            headerPadding:{
                handler(val){
                    if(this.headerPadding == undefined){
                        this.$delete(this.headerStyle, "padding")
                        this.$set(this.headerStyle, "paddingTop", this.headerPaddingTop)
                        this.$set(this.headerStyle, "paddingBottom", this.headerPaddingBottom)
                        this.$set(this.headerStyle, "paddingLeft", this.headerPaddingLeft)
                        this.$set(this.headerStyle, "paddingRight", this.headerPaddingRight)
                    }else{
                        this.$set(this.headerStyle, "padding", val)
                        this.$delete(this.headerStyle, "paddingTop")
                        this.$delete(this.headerStyle, "paddingBottom")
                        this.$delete(this.headerStyle, "paddingLeft")
                        this.$delete(this.headerStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            headerPaddingTop:{
                handler(val){
                    if(this.headerPadding == undefined){
                        this.$delete(this.headerStyle, "padding")
                        this.$set(this.headerStyle, "paddingTop", val)
                        this.$set(this.headerStyle, "paddingBottom", this.headerPaddingBottom)
                        this.$set(this.headerStyle, "paddingLeft", this.headerPaddingLeft)
                        this.$set(this.headerStyle, "paddingRight", this.headerPaddingRight)
                    }else{
                        this.$set(this.headerStyle, "padding", this.headerPadding)
                        this.$delete(this.headerStyle, "paddingTop")
                        this.$delete(this.headerStyle, "paddingBottom")
                        this.$delete(this.headerStyle, "paddingLeft")
                        this.$delete(this.headerStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            headerPaddingBottom:{
                handler(val){
                    if(this.headerPadding == undefined){
                        this.$delete(this.headerStyle, "padding")
                        this.$set(this.headerStyle, "paddingTop", this.headerPaddingTop)
                        this.$set(this.headerStyle, "paddingBottom", val)
                        this.$set(this.headerStyle, "paddingLeft", this.headerPaddingLeft)
                        this.$set(this.headerStyle, "paddingRight", this.headerPaddingRight)
                    }else{
                        this.$set(this.headerStyle, "padding", this.headerPadding)
                        this.$delete(this.headerStyle, "paddingTop")
                        this.$delete(this.headerStyle, "paddingBottom")
                        this.$delete(this.headerStyle, "paddingLeft")
                        this.$delete(this.headerStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            headerPaddingLeft:{
                handler(val){
                    if(this.headerPadding == undefined){
                        this.$delete(this.headerStyle, "padding")
                        this.$set(this.headerStyle, "paddingTop", this.headerPaddingTop)
                        this.$set(this.headerStyle, "paddingBottom", this.headerPaddingBottom)
                        this.$set(this.headerStyle, "paddingLeft", val)
                        this.$set(this.headerStyle, "paddingRight", this.headerPaddingRight)
                    }else{
                        this.$set(this.headerStyle, "padding", this.headerPadding)
                        this.$delete(this.headerStyle, "paddingTop")
                        this.$delete(this.headerStyle, "paddingBottom")
                        this.$delete(this.headerStyle, "paddingLeft")
                        this.$delete(this.headerStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            headerPaddingRight:{
                handler(val){
                    if(this.headerPadding == undefined){
                        this.$delete(this.headerStyle, "padding")
                        this.$set(this.headerStyle, "paddingTop", this.headerPaddingTop)
                        this.$set(this.headerStyle, "paddingBottom", this.headerPaddingBottom)
                        this.$set(this.headerStyle, "paddingLeft", this.headerPaddingLeft)
                        this.$set(this.headerStyle, "paddingRight", val)
                    }else{
                        this.$set(this.headerStyle, "padding", this.headerPadding)
                        this.$delete(this.headerStyle, "paddingTop")
                        this.$delete(this.headerStyle, "paddingBottom")
                        this.$delete(this.headerStyle, "paddingLeft")
                        this.$delete(this.headerStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            headerBackgroundColor() {
                this.headerStyle["backgroundColor"] = this.headerBackgroundColor;
            },
            headerFontSize() {
                this.headerStyle["fontSize"] = this.headerFontSize;
            },
            headerFontColor() {
                this.headerStyle["color"] = this.headerFontColor;
            },
            headerFontWeight() {
                this.headerStyle["fontWeight"] = this.headerFontWeight;
            },
            headerTextAlign() {
                this.headerStyle["textAlign"] = this.headerTextAlign;
            },
            headerLineHeight() {
                this.headerStyle["lineHeight"] = this.headerLineHeight;
            },
            bodyHeight() {
                this.bodyStyle["height"] = this.bodyHeight;
                this.bodyStyle["overFlow"] = "auto"
            },
            bodyPaddingPadding:{
                handler(val){
                    if (this.layout == "fit") {
                        this.$set(this.bodyStyle, "padding", "0px");
                    } else if(this.bodyPadding == undefined){
                        this.$delete(this.bodyStyle, "padding")
                        this.$set(this.bodyStyle, "paddingTop", this.bodyPaddingTop)
                        this.$set(this.bodyStyle, "paddingBottom", this.bodyPaddingBottom)
                        this.$set(this.bodyStyle, "paddingLeft", this.bodyPaddingLeft)
                        this.$set(this.bodyStyle, "paddingRight", this.bodyPaddingRight)
                    }else{
                        this.$set(this.bodyStyle, "padding", val)
                        this.$delete(this.bodyStyle, "paddingTop")
                        this.$delete(this.bodyStyle, "paddingBottom")
                        this.$delete(this.bodyStyle, "paddingLeft")
                        this.$delete(this.bodyStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            bodyPaddingTop:{
                handler(val){
                    if (this.layout == "fit") {
                        this.$set(this.bodyStyle, "padding", "0px");
                    } else if(this.bodyPadding == undefined){
                        this.$delete(this.bodyStyle, "padding")
                        this.$set(this.bodyStyle, "paddingTop", val)
                        this.$set(this.bodyStyle, "paddingBottom", this.bodyPaddingBottom)
                        this.$set(this.bodyStyle, "paddingLeft", this.bodyPaddingLeft)
                        this.$set(this.bodyStyle, "paddingRight", this.bodyPaddingRight)
                    }else{
                        this.$set(this.bodyStyle, "padding", this.bodyPadding)
                        this.$delete(this.bodyStyle, "paddingTop")
                        this.$delete(this.bodyStyle, "paddingBottom")
                        this.$delete(this.bodyStyle, "paddingLeft")
                        this.$delete(this.bodyStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            bodyPaddingBottom:{
                handler(val){
                    if (this.layout == "fit") {
                        this.$set(this.bodyStyle, "padding", "0px");
                    } else if(this.bodyPadding == undefined){
                        this.$delete(this.bodyStyle, "padding")
                        this.$set(this.bodyStyle, "paddingTop", this.bodyPaddingTop)
                        this.$set(this.bodyStyle, "paddingBottom", val)
                        this.$set(this.bodyStyle, "paddingLeft", this.bodyPaddingLeft)
                        this.$set(this.bodyStyle, "paddingRight", this.bodyPaddingRight)
                    }else{
                        this.$set(this.bodyStyle, "padding", this.bodyPadding)
                        this.$delete(this.bodyStyle, "paddingTop")
                        this.$delete(this.bodyStyle, "paddingBottom")
                        this.$delete(this.bodyStyle, "paddingLeft")
                        this.$delete(this.bodyStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            bodyPaddingLeft:{
                handler(val){
                    if (this.layout == "fit") {
                        this.$set(this.bodyStyle, "padding", "0px");
                    } else if(this.bodyPadding == undefined){
                        this.$delete(this.bodyStyle, "padding")
                        this.$set(this.bodyStyle, "paddingTop", this.bodyPaddingTop)
                        this.$set(this.bodyStyle, "paddingBottom", this.bodyPaddingBottom)
                        this.$set(this.bodyStyle, "paddingLeft", val)
                        this.$set(this.bodyStyle, "paddingRight", this.bodyPaddingRight)
                    }else{
                        this.$set(this.bodyStyle, "padding", this.bodyPadding)
                        this.$delete(this.bodyStyle, "paddingTop")
                        this.$delete(this.bodyStyle, "paddingBottom")
                        this.$delete(this.bodyStyle, "paddingLeft")
                        this.$delete(this.bodyStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            bodyPaddingRight:{
                handler(val){
                    if (this.layout == "fit") {
                        this.$set(this.bodyStyle, "padding", "0px");
                    } else if(this.bodyPadding == undefined){
                        this.$delete(this.bodyStyle, "padding")
                        this.$set(this.bodyStyle, "paddingTop", this.bodyPaddingTop)
                        this.$set(this.bodyStyle, "paddingBottom", this.bodyPaddingBottom)
                        this.$set(this.bodyStyle, "paddingLeft", this.bodyPaddingLeft)
                        this.$set(this.bodyStyle, "paddingRight", val)
                    }else{
                        this.$set(this.bodyStyle, "padding", this.bodyPadding)
                        this.$delete(this.bodyStyle, "paddingTop")
                        this.$delete(this.bodyStyle, "paddingBottom")
                        this.$delete(this.bodyStyle, "paddingLeft")
                        this.$delete(this.bodyStyle, "paddingRight")
                    }
                },
                immediate: true
            },
            bodyFontSize() {
                this.bodyStyle["fontSize"] = this.bodyFontSize;
            },
            bodyLineHeight() {
                this.bodyStyle["lineHeight"] = this.bodyLineHeight;
            },
            bodyTextAlign() {
                this.bodyStyle["textAlign"] = this.bodyTextAlign;
            },
            bodyFontColor() {
                this.bodyStyle["color"] = this.bodyFontColor;
            }
        }
    };
</script>

<style scoped>
    /*.el-card {*/
    /*    !*background-color: chartreuse;*!*/
    /*    !* padding: 0px; *!*/
    /*}*/

    /*.el-card__header {*/
    /*    !* padding: 0; *!*/
    /*    background-color: darkorchid;*/
    /*}*/

    /* .el_card__body{
      padding:20px
    } */
    .ace_body {
        padding: 0;
        height: 100%;
    }
</style>