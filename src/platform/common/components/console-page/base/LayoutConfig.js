export default {
    id:"",
    //标识栅格中的元素是否可拖拽
    isDraggable:false,

    //标识栅格中的元素是否可调整大小
    isResizable:false,

    //定义栅格系统的列数，其值需为自然数。
    colNum: 12,

    // 每行的高度，单位像素。 default: 150
    rowHeight:30,

    //定义栅格中的元素边距。值必须是包含两个 Number的数组，数组中第一个元素表示水平边距，第二个表示垂直边距，单位为像素。
    margin:[12,12],

    //标识栅格中的元素是否可镜像反转。
    isMirrore:false,

    //标识容器是否自动调整大小。
    autoSize:true,

    //标识是否使用CSS属性 transition-property: transform;。
    useCssTransforms:true,

    //标识布局是否为响应式。
    responsive:false,

    //为响应式布局设置断点。
    //breakpoints:{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 },

    //设置每个断点对应的列数。
    //cols:{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 },

    //标识是否使用动态鼠标指针样式。当拖动出现卡顿时，将此值设为 false也许可以缓解布局问题。
    //useStyleCursor:true,

    //标识布局是否垂直压缩。
    //verticalCompact:true,

    //子元素合集
    children:[]
};
