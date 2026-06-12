<script>
import AceTabBar from "./AceTabBar";
import {
  addResizeListener,
  removeResizeListener
} from "../../utils/utils/resize-event";

function noop() {}
const firstUpperCase = str => {
  return str.toLowerCase().replace(/( |^)[a-z]/g, L => L.toUpperCase());
};

export default {
  name: "AceTabNav",

  components: {
    AceTabBar
  },

  inject: ["rootTabs"],

  props: {
    tabIndex:String,
    panes: Array,
    currentName: String,
    editable: Boolean,
    onTabClick: {
      type: Function,
      default: noop
    },
    onTabRemove: {
      type: Function,
      default: noop
    },
    type: String,
    stretch: Boolean
  },

  data() {
    return {
      scrollable: false,
      navOffset: 0,
      isFocus: false,
      focusable: true,
      itemStyle: {},
      isActive: ""
    };
  },

  computed: {
    navStyle() {
      const dir =
        ["top", "bottom"].indexOf(this.rootTabs.tabPosition) !== -1 ? "X" : "Y";
      return {
        transform: `translate${dir}(-${this.navOffset}px)`
      };
    },
    sizeName() {
      return ["top", "bottom"].indexOf(this.rootTabs.tabPosition) !== -1
        ? "width"
        : "height";
    }
  },

  methods: {
    scrollPrev() {
      const containerSize = this.$refs.navScroll[
        `offset${firstUpperCase(this.sizeName)}`
      ];
      const currentOffset = this.navOffset;

      if (!currentOffset) return;

      let newOffset =
        currentOffset > containerSize ? currentOffset - containerSize : 0;

      this.navOffset = newOffset;
    },
    scrollNext() {
      const navSize = this.$refs.nav[`offset${firstUpperCase(this.sizeName)}`];
      const containerSize = this.$refs.navScroll[
        `offset${firstUpperCase(this.sizeName)}`
      ];
      const currentOffset = this.navOffset;

      if (navSize - currentOffset <= containerSize) return;

      let newOffset =
        navSize - currentOffset > containerSize * 2
          ? currentOffset + containerSize
          : navSize - containerSize;

      this.navOffset = newOffset;
    },
    scrollToActiveTab() {
      if (!this.scrollable) return;
      const nav = this.$refs.nav;
      const activeTab = this.$el.querySelector(".is-active");
      if (!activeTab) return;
      const navScroll = this.$refs.navScroll;
      const isHorizontal =
        ["top", "bottom"].indexOf(this.rootTabs.tabPosition) !== -1;
      const activeTabBounding = activeTab.getBoundingClientRect();
      const navScrollBounding = navScroll.getBoundingClientRect();
      const maxOffset = isHorizontal
        ? nav.offsetWidth - navScrollBounding.width
        : nav.offsetHeight - navScrollBounding.height;
      const currentOffset = this.navOffset;
      let newOffset = currentOffset;

      if (isHorizontal) {
        if (activeTabBounding.left < navScrollBounding.left) {
          newOffset =
            currentOffset - (navScrollBounding.left - activeTabBounding.left);
        }
        if (activeTabBounding.right > navScrollBounding.right) {
          newOffset =
            currentOffset + activeTabBounding.right - navScrollBounding.right;
        }
      } else {
        if (activeTabBounding.top < navScrollBounding.top) {
          newOffset =
            currentOffset - (navScrollBounding.top - activeTabBounding.top);
        }
        if (activeTabBounding.bottom > navScrollBounding.bottom) {
          newOffset =
            currentOffset +
            (activeTabBounding.bottom - navScrollBounding.bottom);
        }
      }
      newOffset = Math.max(newOffset, 0);
      this.navOffset = Math.min(newOffset, maxOffset);
    },
    update() {
      if (!this.$refs.nav) return;
      const sizeName = this.sizeName;
      const navSize = this.$refs.nav[`offset${firstUpperCase(sizeName)}`];
      const containerSize = this.$refs.navScroll[
        `offset${firstUpperCase(sizeName)}`
      ];
      const currentOffset = this.navOffset;

      if (containerSize < navSize) {
        const currentOffset = this.navOffset;
        this.scrollable = this.scrollable || {};
        this.scrollable.prev = currentOffset;
        this.scrollable.next = currentOffset + containerSize < navSize;
        if (navSize - currentOffset < containerSize) {
          this.navOffset = navSize - containerSize;
        }
      } else {
        this.scrollable = false;
        if (currentOffset > 0) {
          this.navOffset = 0;
        }
      }
    },
    changeTab(e) {
             console.log("事件",e)
      const keyCode = e.keyCode;
      let nextIndex;
      let currentIndex, tabList;
      if ([37, 38, 39, 40].indexOf(keyCode) !== -1) {
        // 左右上下键更换tabrender
        tabList = e.currentTarget.querySelectorAll("[role=tab]");
        currentIndex = Array.prototype.indexOf.call(tabList, e.target);
      } else {
        return;
      }
      if (keyCode === 37 || keyCode === 38) {
        // left
        if (currentIndex === 0) {
          // first
          nextIndex = tabList.length - 1;
        } else {
          nextIndex = currentIndex - 1;
        }
      } else {
        // right
        if (currentIndex < tabList.length - 1) {
          // not last
          nextIndex = currentIndex + 1;
        } else {
          nextIndex = 0;
        }
      }
      console.log(tabList[nextIndex], "--nextIndex!!!!!!");
      tabList[nextIndex].focus(); // 改变焦点元素
      tabList[nextIndex].click(); // 选中下一个tab
 
      this.setFocus(tabList[nextIndex]);
    },
    setFocus(el) {
      if (this.focusable) {
        this.isFocus = true;
        this.isActive = true;
        // el.style.color="black";
        el.style.color = this.rootTabs.itemActiveColor
         console.log("焦点1",el)
      }
    },
    removeFocus(el) {
      this.isFocus = false;
      this.isActive = false;
      if (el) {
        el.style.color = this.rootTabs.itemColor
      }
    },
    visibilityChangeHandler() {
      const visibility = document.visibilityState;
      if (visibility === "hidden") {
        this.focusable = false;
      } else if (visibility === "visible") {
        setTimeout(() => {
          this.focusable = true;
        }, 50);
      }
    },
    windowBlurHandler() {
      this.focusable = false;
    },
    windowFocusHandler() {
      setTimeout(() => {
        this.focusable = true;
      }, 50);
    }
  },

  updated() {
    this.update();
  },

  render(h) {
    const {
      type,
      panes,
      editable,
      stretch,
      onTabClick,
      onTabRemove,
      navStyle,
      scrollable,
      scrollNext,
      scrollPrev,
      changeTab,
      setFocus,
      removeFocus
    } = this;
    const scrollBtn = scrollable
      ? [
          <span
            class={["el-tabs__nav-prev", scrollable.prev ? "" : "is-disabled"]}
            on-click={scrollPrev}
          >
            <i class="el-icon-arrow-left"></i>
          </span>,
          <span
            class={["el-tabs__nav-next", scrollable.next ? "" : "is-disabled"]}
            on-click={scrollNext}
          >
            <i class="el-icon-arrow-right"></i>
          </span>
        ]
      : null;

    const tabs = this._l(panes, (pane, index) => {
      let tabName = pane.name || pane.index || index;
      const closable = pane.isClosable || editable;

      pane.index = `${index}`;

      const btnClose = closable ? (
        <span
          class="el-icon-close"
          on-click={ev => {
            onTabRemove(pane, ev);
          }}
        ></span>
      ) : null;

      const tabLabelContent = pane.$slots.label || pane.label;
      const tabindex = pane.active ? 0 : -1;
      console.log(pane.active, "当前面板是否激活");
      return (
        <div
          class={{
            "el-tabs__item": true,
            [`is-${this.rootTabs.tabPosition}`]: true,
            "is-active": pane.active,
            "is-disabled": pane.disabled,
            "is-closable": closable,
            "is-focus": this.isFocus
          }}
          id={`tab-${tabName}`}
          key={`tab-${tabName}`}
          aria-controls={`pane-${tabName}`}
          role="tab"
          aria-selected={pane.active}
          ref="tabs"
          tabindex={tabindex}
          refInFor
          on-focus={ev => {
            console.log(ev.target);
            console.log("focus");
            setFocus(ev.target);
          }}
          on-blur={ev => {
            console.log(ev.target);
            //this.itemStyle.color = this.rootTabs.itemColor;
            console.log("removeFocus");
            removeFocus(ev.target);
          }}
          on-click={ev => {
            //this.itemStyle.oclor = this.rootTabs.itemActiveColor;
            //this.itemStyle.color = "#000";
            console.log(ev.target);
            console.log("click");
            removeFocus();
            onTabClick(pane, tabName, ev);
          }}
          on-keydown={ev => {
            if (closable && (ev.keyCode === 46 || ev.keyCode === 8)) {
              onTabRemove(pane, ev);
            }
          }}
          style={this.itemStyle} 
        >
          {tabLabelContent}
          {btnClose}
        </div>
      );
    });
    return (
      <div
        class={[
          "el-tabs__nav-wrap",
          scrollable ? "is-scrollable" : "",
          `is-${this.rootTabs.tabPosition}`
        ]}
      >
        {scrollBtn}
        <div class={["el-tabs__nav-scroll"]} ref="navScroll">
          <div
            class={[
              "el-tabs__nav",
              `is-${this.rootTabs.tabPosition}`,
              stretch &&
              ["top", "bottom"].indexOf(this.rootTabs.tabPosition) !== -1
                ? "is-stretch"
                : ""
            ]}
            ref="nav"
            style={navStyle}
            role="tablist"
            on-keydown={changeTab}
          >
            {!type ? <ace-tab-bar tabs={panes}></ace-tab-bar> : null}
            {tabs}
          </div>
        </div>
      </div>
    );
  },

  mounted() {
      console.log(this.$refs.tabs[0].elm.tabIndex)
    addResizeListener(this.$el, this.update);
    document.addEventListener("visibilitychange", this.visibilityChangeHandler);
    window.addEventListener("blur", this.windowBlurHandler);
    window.addEventListener("focus", this.windowFocusHandler);
    setTimeout(() => {
      this.scrollToActiveTab();
    }, 0);
  },

  beforeDestroy() {
    if (this.$el && this.update) removeResizeListener(this.$el, this.update);
    document.removeEventListener(
      "visibilitychange",
      this.visibilityChangeHandler
    );
    window.removeEventListener("blur", this.windowBlurHandler);
    window.removeEventListener("focus", this.windowFocusHandler);
  },

  created() {
    this.itemStyle.fontSize = this.rootTabs.itemFontSize;
    if(this.rootTabs.itemPadding == undefined){
        this.itemStyle.paddingTop = this.rootTabs.itemPaddingTop;
        this.itemStyle.paddingBottom = this.rootTabs.itemPaddingBottom;
        this.itemStyle.paddingLeft = this.rootTabs.itemPaddingLeft;
        this.itemStyle.paddingRight = this.rootTabs.itemPaddingRight;
    }else {
        this.itemStyle.padding = this.rootTabs.itemPadding
    }
    this.itemStyle.color = this.rootTabs.itemColor;
    this.itemStyle.height = this.rootTabs.itemHeight;
    this.itemStyle.lineHeight = this.rootTabs.itemLineHeight;
    // this.itemStyle.color = this.isActive ? this.rootTabs.itemActiveColor : this.rootTabs.itemColor
  },
  watch: {
    "rootTabs.itemFontSize"(val) {
      this.itemStyle.fontSize = this.rootTabs.itemFontSize;
    },
    "rootTabs.itemPadding"(val) {
        if(this.rootTabs.itemPadding == undefined){
            this.itemStyle.paddingTop = this.rootTabs.itemPaddingTop;
            this.itemStyle.paddingBottom = this.rootTabs.itemPaddingBottom;
            this.itemStyle.paddingLeft = this.rootTabs.itemPaddingLeft;
            this.itemStyle.paddingRight = this.rootTabs.itemPaddingRight;
        }else {
            this.itemStyle.padding = this.rootTabs.itemPadding
        }
    },
    "rootTabs.itemColor": {
      handler(val) {
        this.itemStyle.color = this.isActive ? this.rootTabs.itemColor : val;
      },
      immediate: true
    },
    "rootTabs.itemActiveColor": {
      handler(val) {
        this.itemStyle.color = this.isActive
          ? val
          : this.rootTabs.itemActiveColor;
      },
      immediate: true
    },
    "rootTabs.itemHeight"(val) {
        this.itemStyle.height = this.rootTabs.itemHeight;
    },
    "rootTabs.itemLineHeight"(val) {
        this.itemStyle.lineHeight = this.rootTabs.itemLineHeight;
    },
  }
};
</script>
