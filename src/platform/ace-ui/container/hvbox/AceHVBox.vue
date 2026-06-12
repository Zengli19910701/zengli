<template>
  <div :style="css" class="aaa">
    <slot></slot>
  </div>
</template>

<script>
import AceHVBoxItem from "@/platform/ace-ui/container/hvbox/AceHVBoxItem";
export default {
  name: "AceHVBox",
  data() {
    return {
      css: {
        // "background-color": "green"
      }
    };
  },
  props: {
    layout: {
      type: String,
      default: "HBox"
    }
  },
  watch: {
    layout(val, oldVal) {
      if(this.layout == "HBox"){
        this.css["flex-direction"] = "row";
      }else if(this.layout == "VBox"){
        this.css["flex-direction"] = "column";
      }else {
        console.error("layout必须为HBox或VBox");
      }
    }
  },
  created() {
    // this.layout = this.layout
    if(this.layout == "HBox"){
      this.css["flex-direction"] = "row";
    }else if(this.layout == "VBox"){
      this.css["flex-direction"] = "column";
    }else {
      console.error("layout必须为HBox或VBox");
    }
    // this.css["flex-direction"] = this.layout;
  },
  mounted() {
    // this.layout 
    console.log(this.$slots);
    this.$slots.default.forEach(arr => {
      let label = arr.tag.split("-");
      console.log(label.slice(-1));
      if (label.slice(-1) != "AceHVBoxItem") {
        console.error("<ace-hvbox>标签才可用");
        // alert("请输入正确的")
      } else {
        console.log("true");
        console.log(arr.componentOptions.propsData);
      }
    });
  },
  components: {
    AceHVBoxItem
  },
  methods: {

  },
  computed: {

  }
};
</script>

<style scoped>
.aaa {
   width: 100%;
   height: 100%;
  display: flex;
  /* flex-wrap: wrap; */
  overflow: hidden;
}

</style>
