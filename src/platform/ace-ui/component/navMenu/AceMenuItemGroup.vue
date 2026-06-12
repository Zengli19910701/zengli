<template>
  <li class="el-menu-item-group">
    <div class="el-menu-item-group__title" :style="[groupStyle,{paddingLeft: levelPadding + 'px'}]">
      <template v-if="!$slots.title">{{title}}</template>
      <slot v-else name="title"></slot>
    </div>
    <ul>
      <slot></slot>
    </ul>
  </li>
</template>
<script>
  export default {
    name: 'ElMenuItemGroup',

    componentName: 'ElMenuItemGroup',

    inject: ['rootMenu'],
    props: {
      title: {
        type: String
      },
      groupTextColor:String,
      groupFontSize:String,
    },
    data() {
      return {
        paddingLeft: 20,
        groupStyle: {},
      };
    },
    computed: {
      levelPadding() {
        let padding = 20;
        let parent = this.$parent;
        if (this.rootMenu.collapse) return 20;
        while (parent && parent.$options.componentName !== 'ElMenu') {
          if (parent.$options.componentName === 'ElSubmenu') {
            padding += 20;
          }
          parent = parent.$parent;
        }
        return padding;
      }
    },
    watch:{
      groupTextColor:{
        handler(val){
          // this.groupStyle.color = val
          this.$set(this.groupStyle,"color",val)
          console.log(this.groupStyle.color,"222222")
        },
        immediate:true
      },
      groupFontSize:{
        handler(val){
          // this.groupStyle.color = val
          this.$set(this.groupStyle,"fontSize",val)
          console.log(this.groupStyle.color,"222222")
        },
        immediate:true
      }
    }
  };
</script>

