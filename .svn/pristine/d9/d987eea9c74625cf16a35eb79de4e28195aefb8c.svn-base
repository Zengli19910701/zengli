<template>
  <!-- <div>Ace-Fit-Item-def插槽,比例：3</div>
    <div
      v-for="(item,index) in list"
      :key="index"
      :style="{'width':item}"
  >比例：{{item}}</div>-->
  <div :style="css">
    <slot></slot>
  </div>
  <!-- <div v-for="(item,index) in list" :key="item.id"
            :style="{'flex-grow':item}">
            <h1>index</h1>
  </div>-->
  <!-- </div> -->
</template>

<script>
export default {
  name: "AceHVBoxItem",
  data() {
    return {
      css: {
        flexShrink: 0,
        flexGrow: 0,
        backgroundColor: "",
        fontSize: "",
        textAlign: ""
      }
    };
  },
  created() {
    if (this.axialLength == "" && this.boxFlex == "") {
      this.css["flexGrow"] = "1";
      this.css["flexBasis"] = "auto"
      this.css["flexShrink"] = "1";
    } else if(this.boxFlex == ""){
      this.css["flexShrink"] = "0";
      this.css["flexGrow"] = "0";
      this.css["flexBasis"] = this.axialLength
    } else {
      this.css["flex"] = this.boxFlex
    }
    console.log("flexGrow:" + this.css.flexGrow);
    this.css.backgroundColor = this.backgroundColor;
    this.css.fontSize = this.fontSize;
    this.css.textAlign = this.textAlign;
  },
  mounted() {
  },
  props: {
    axialLength: {
      type: String,
      default: ""
    },
    backgroundColor: {
      type: String,
      default: "white"
    },
    fontSize: {
      type: String,
      default: "14px"
    },
    textAlign: {
      type: String,
      default: "center"
    },
    boxFlex:{
      type:String,
      default:""
    }
  },
  components: {},
  methods: {},
  computed: {},
  watch: {
    backgroundColor(val, oldVal) {
      this.css["backgroundColor"] = val;
    },
    fontSize(val, oldVal) {
      this.css["fontSize"] = val;
    },
    textAlign(val, oldVal) {
      this.css["textAlign"] = val;
    },
    axialLength(val, oldVal) {
      if (this.axialLength == "" && this.boxFlex == "") {
        this.css["flexGrow"] = "1";
        this.css["flexBasis"] = "auto"
        this.css["flexShrink"] = "1";
      } else if(this.boxFlex == ""){
        this.css["flexShrink"] = "0";
        this.css["flexGrow"] = "0";
        this.css["flexBasis"] = this.axialLength
      } else {
        this.css["flex"] = this.boxFlex
      }
    },
    boxFlex(val, oldVal) {
      if (this.axialLength == "" && this.boxFlex == "") {
        this.css["flexGrow"] = "1";
        this.css["flexBasis"] = "auto"
        this.css["flexShrink"] = "1";
      } else if(this.boxFlex == ""){
        this.css["flexShrink"] = "0";
        this.css["flexGrow"] = "0";
        this.css["flexBasis"] = this.axialLength
      } else {
        this.css["flex"] = this.boxFlex
      }
    },
  }
};
</script>

<style scoped>
/* div {
  height: 100%;
} */
</style>
