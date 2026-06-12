<template>
  <div class="el-tabs__active-bar" :class="`is-${ rootTabs.tabPosition }`" :style="barStyle"></div>
</template>
<script>
import { arrayFind } from "../../utils/utils/util";
export default {
  name: "AceTabBar",
  data: {
    backgroundColor: ""
  },
  props: {
    tabs: Array
    // itemColor:String
  },

  inject: ["rootTabs"],

  computed: {
    barStyle: {
      get() {
        let style = {};
        let offset = 0;
        let tabSize = 0;
        const sizeName =
          ["top", "bottom"].indexOf(this.rootTabs.tabPosition) !== -1
            ? "width"
            : "height";
        const sizeDir = sizeName === "width" ? "x" : "y";
        const firstUpperCase = str => {
          return str.toLowerCase().replace(/( |^)[a-z]/g, L => L.toUpperCase());
        };
        this.tabs.every((tab, index) => {
          let $el = arrayFind(
            this.$parent.$refs.tabs || [],
            t => t.id.replace("tab-", "") === tab.paneName
          );
          if (!$el) {
            return false;
          }

          if (!tab.active) {
            offset += $el[`client${firstUpperCase(sizeName)}`];
            return true;
          } else {
            tabSize = $el[`client${firstUpperCase(sizeName)}`];
            const tabStyles = window.getComputedStyle($el);
            if (sizeName === "width" && this.tabs.length > 1) {
              tabSize -=
                parseFloat(tabStyles.paddingLeft) +
                parseFloat(tabStyles.paddingRight);
            }
            if (sizeName === "width") {
              offset += parseFloat(tabStyles.paddingLeft);
            }
            return false;
          }
        });

        const transform = `translate${firstUpperCase(sizeDir)}(${offset}px)`;
        style[sizeName] = tabSize + "px";
        style.transform = transform;
        style.msTransform = transform;
        style.webkitTransform = transform;
        style.backgroundColor = this.rootTabs.barBackgroundColor;
        style.backgroundImage = this.rootTabs.barBackgroundImage;
        return style;
      }
    }
  },
  created() {
    this.backgroundColor = this.rootTabs.barBackgroundColor;
    this.backgroundImage = this.rootTabs.barBackgroundImage;
  },
  watch: {
    "rootTabs.barBackgroundColor": {
      handler(val) {
        this.backgroundColor=val
      }
    },
    "rootTabs.barBackgroundImage": {
      handler(val) {
        this.backgroundImage=val
      }
    },
  }
};
</script>
