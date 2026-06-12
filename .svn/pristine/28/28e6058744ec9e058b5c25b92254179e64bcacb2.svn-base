
function broadcast(componentName, eventName, params) {
  // 遍历子节点
  this.$children.forEach(child => {
    // 获取componentName
    var name = child.$options.componentName;
    // componentName与传入数据相同时
    if (name === componentName) {
      // 触发子组件指定的事件
      child.$emit.apply(child, [eventName].concat(params));
    } else {
      // 递归调用
      broadcast.apply(child, [componentName, eventName].concat([params]));
    }
  });
}
export default {
  methods: {
    // 向上触发
    dispatch(componentName, eventName, params) {
      // 获取父组件
      var parent = this.$parent || this.$root;
      // 获取componentName
      var name = parent.$options.componentName;

      while (parent && (!name || name !== componentName)) {
        parent = parent.$parent;

        if (parent) {
          name = parent.$options.componentName;
        }
      }
      if (parent) {
        // 找到适合的父组件并触发对应方法
        parent.$emit.apply(parent, [eventName].concat(params));
      }
    },
    // 向下触发
    broadcast(componentName, eventName, params) {
      broadcast.call(this, componentName, eventName, params);
    }
  }
};
