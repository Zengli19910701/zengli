export default {
    //标识栅格元素位于第几列，需为自然数。
    x: 0,

    //标识栅格元素位于第几行，需为自然数。
    y: 0,

    //标识栅格元素的初始宽度，值为colWidth的倍数。
    w: 4,

    //标识栅格元素的初始高度，值为rowHeight的倍数。
    h: 4,

    //栅格元素的最小宽度，值为colWidth的倍数。
    minW:0,

    //栅格元素的最小高度，值为rowHeight的倍数。
    minH:0,

    // 栅格元素的最大宽度，值为colWidth的倍数。如果w大于maxW，则maxW的值会被w覆盖。
    //maxW:20,

    // 栅格元素的最大高度，值为rowHeight的倍数。如果h大于maxH，则maxH的值会被h覆盖。
    //maxH:20,

    //标识栅格元素是否可拖拽。如果值为null则取决于父容器。
    isDraggable:null,

    //标识栅格元素是否可调整大小。如果值为null则取决于父容器。
    isResizable:null,

    //栅格中元素的ID。
    i: "0",
    //标识栅格元素是否为静态的（无法拖拽、调整大小或被其他元素移动）。
    static: false,

    //标识栅格元素中哪些子元素无法触发拖拽事件，值为css-like选择器。  default: 'a, button'
    //dragIgnoreFrom: 'a, button',

    //标识栅格元素中哪些子元素可以触发拖拽事件，值为css-like选择器。如果值为null则表示所有子元素（dragIgnoreFrom的除外）。
    //dragAllowFrom: null,

    //组件配置
    componentOption:{
        //组件名称
        name:"xxx",
        // 0:iframe  1:已注册组件  2:动态代码
        type:0,
        //刷新类型 0:首次加载  1：时间推送  2：定时请求
        refreshType:0,
        //如果type 为 2:  则需要填写code
        code: "",
        authName:"",
    },
}
