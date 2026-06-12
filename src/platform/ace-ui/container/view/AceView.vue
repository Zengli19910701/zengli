<template>
    <div class="view-container" v-show="visible" @mousedown="listenContainerMouse($event)">
        <div class="title">
            <h2>视窗</h2>
            <div>
                <a class="restore fa fa-window-restore" href="javascript:;" v-show="restoreShow"
                   title="重置" @click.stop="restoreWindow"></a>
                <a class="max fa fa-window-maximize" href="javascript:;" v-show="maxShow" title="最大化"
                   @click.stop="maximizeWindow"></a>
                <a class="close fa fa-window-close-o" href="javascript:;" title="关闭"
                   @click.stop="closeWindow"></a>
            </div>
        </div>
        <div ref="resizeL" class="resizeL"
             @mousedown.stop="resize($event,$el, $refs.resizeL, true, false, false, false)"></div>
        <div ref="resizeT" class="resizeT"
             @mousedown.stop="resize($event,$el, $refs.resizeT, false, true, false, false)"></div>
        <div ref="resizeR" class="resizeR"
             @mousedown.stop="resize($event,$el, $refs.resizeR, false, false, true, false)"></div>
        <div ref="resizeB" class="resizeB"
             @mousedown.stop="resize($event,$el, $refs.resizeB, false, false, false, true)"></div>
        <div ref="resizeLT" class="resizeLT"
             @mousedown.stop="resize($event,$el, $refs.resizeLT, true, true, false, false)"></div>
        <div ref="resizeTR" class="resizeTR"
             @mousedown.stop="resize($event,$el, $refs.resizeTR, false, true, true, false)"></div>
        <div ref="resizeBR" class="resizeBR"
             @mousedown.stop="resize($event,$el, $refs.resizeBR, false, false, true, true)"></div>
        <div ref="resizeLB" class="resizeLB"
             @mousedown.stop="resize($event,$el, $refs.resizeLB, true, false, false, true)"></div>
        <div class="content main-view" :style="viewStyle">
            <slot></slot>
        </div>
    </div>
</template>

<script>
    import AceContainer from "../../component/wrapper/AceContainer";

    export default {
        name: "AceView",
        mixins: [AceContainer],
        props: {
            lineHeight: {
                type: String | Number,
                default: 1.5
            },
            // 最小宽度
            minWidth: {
                type: Number,
                default: 650
            },
            // 最小高度
            minHeight: {
                type: Number,
                default: 300
            },
            // 是否插入到父元素上
            appendToBody: {
                type: Boolean,
                default: false
            },
            // 是否可见
            visible: {
                type: Boolean,
                default: false
            },
            // 是否需要遮罩层
            modal: {
                type: Boolean,
                default: true
            }
        },
        data() {
            return {
                viewStyle: {},
                styleName: 'viewStyle',
                colorWatch: true,
                marginWatch: true,
                paddingWatch: true,
                bgColorWatch: true,
                fontSizeWatch: true,
                layoutWatch: true,
                borderWatch: true,
                widthWatch: true,
                heightWatch: true,
                restoreShow: false,
                maxShow: true,
                topDis: '',
                leftDis: ''
            }
        },
        watch: {
            lineHeight: {
                handler(val) {
                    val && this.$set(this.viewStyle, 'lineHeight', val)
                },
                immediate: true
            },
            visible: {
                handler(val) {
                    if (val) {
                        // // 窗体打开时的回调
                        this.$emit('open')
                        if (!document.querySelector('.ace-global-mask')) {
                            if (this.modal) {
                                let mask = document.createElement('div')
                                mask.className = 'ace-global-mask'
                                document.body.appendChild(mask)
                            }
                            this.init()
                            console.log($(this.$el.parentNode).offset().left + this.$el.parentNode.clientLeft + ((this.$el.parentNode.clientWidth - this.$el.offsetWidth) / 2))
                        }
                    }
                }
            }
        },
        methods: {
            restoreWindow() {
                let viewContainer = this.$el
                if (this.appendToBody) {
                    viewContainer.style.width = this.minWidth + "px";
                    viewContainer.style.height = this.minHeight + "px";
                    viewContainer.style.left = (document.documentElement.clientWidth - viewContainer.offsetWidth) / 2 + "px";
                    viewContainer.style.top = (document.documentElement.clientHeight - viewContainer.offsetHeight) / 2 + "px";
                    this.restoreShow = false;
                    this.maxShow = true;
                } else {
                    viewContainer.style.width = this.minWidth + "px";
                    viewContainer.style.height = this.minHeight + "px";
                    viewContainer.style.left = $(this.$el.parentNode).offset().left + this.$el.parentNode.clientLeft + ((this.$el.parentNode.clientWidth - viewContainer.offsetWidth) / 2) + "px";
                    viewContainer.style.top = $(this.$el.parentNode).offset().top + this.$el.parentNode.clientTop + ((this.$el.parentNode.clientHeight - viewContainer.offsetHeight) / 2) + "px";
                    this.restoreShow = false;
                    this.maxShow = true;
                }
            },
            maximizeWindow() {
                let viewContainer = this.$el
                if (this.appendToBody) {
                    viewContainer.style.top = viewContainer.style.left = 0;
                    viewContainer.style.width = document.documentElement.clientWidth - 2 + "px";
                    viewContainer.style.height = document.documentElement.clientHeight - 2 + "px";
                    this.restoreShow = true;
                    this.maxShow = false;
                } else {
                    viewContainer.style.top = $(this.$el.parentNode).offset().top + this.$el.parentNode.clientTop + 'px';
                    viewContainer.style.left = $(this.$el.parentNode).offset().left + this.$el.parentNode.clientLeft + 'px';
                    viewContainer.style.width = this.$el.parentNode.clientWidth + "px";
                    viewContainer.style.height = this.$el.parentNode.clientHeight + "px";
                    this.restoreShow = true;
                    this.maxShow = false;
                }
            },
            closeWindow() {
                this.$emit('update:visible', false)
                this.$emit('close')
                let mask = document.querySelector('.ace-global-mask')
                if (mask) {
                    document.body.removeChild(mask)
                }
            },
            listenContainerMouse(event) {
                let viewContainer = this.$el;
                // 鼠标点击处与窗体左边框的距离
                let initSpaceX = event.clientX - $(viewContainer).offset().left;
                // 鼠标点击处与窗体上边框的距离
                let initSpaceY = event.clientY - $(viewContainer).offset().top;
                if (this.appendToBody) {
                    // 窗体左侧最大空间
                    let maxLeft = document.documentElement.clientWidth - viewContainer.offsetWidth;
                    // 窗体上方最大空间
                    let maxTop = document.documentElement.clientHeight - viewContainer.offsetHeight;
                    document.onmousemove = function (event) {
                        let left = event.clientX - initSpaceX;
                        let top = event.clientY - initSpaceY;
                        left < 0 && (left = 0);
                        top < 0 && (top = 0);
                        left >= maxLeft && (left = maxLeft);
                        top >= maxTop && (top = maxTop);
                        viewContainer.style.left = left + 'px';
                        viewContainer.style.top = top + 'px';
                    }
                    document.onmouseup = function () {
                        document.onmousemove = null;
                        document.onmouseup = null;
                    }
                } else {
                    let minLeft = $(this.$el.parentNode).offset().left + this.$el.parentNode.clientLeft;
                    let minTop = $(this.$el.parentNode).offset().top + this.$el.parentNode.clientTop;
                    let maxLeft = $(this.$el.parentNode).offset().left + this.$el.parentNode.clientWidth + this.$el.parentNode.clientLeft - viewContainer.offsetWidth;
                    var maxTop = $(this.$el.parentNode).offset().top + this.$el.parentNode.clientHeight + this.$el.parentNode.clientTop - viewContainer.offsetHeight;
                    document.onmousemove = function (event) {
                        let left = event.clientX - initSpaceX;
                        let top = event.clientY - initSpaceY;
                        left < minLeft && (left = minLeft);
                        top < minTop && (top = minTop);
                        left >= maxLeft && (left = maxLeft);
                        top >= maxTop && (top = maxTop);
                        viewContainer.style.left = left + 'px';
                        viewContainer.style.top = top + 'px';
                    }
                    document.onmouseup = function () {
                        document.onmousemove = null;
                        document.onmouseup = null;
                    }
                }
            },
            resize(event, parent, handle, isLeft, isTop, isRight, isBottom) {
                if (this.appendToBody) {
                    event = event || window.event;
                    let disLeftX = $(handle).offset().left  // 左侧标志位左边距到视窗左边界距离
                    let disRightX = $(handle).offset().left + handle.offsetWidth    // 右侧标志位右边距到视窗左边界距离
                    let disTopY = $(handle).offset().top  // 上方标志位上边距到视窗上边界距离
                    let disBottomY = $(handle).offset().top + handle.offsetHeight // 下方标志位距视窗上边界距离
                    let parentLeft = $(parent).offset().left;
                    let parentRight = $(parent).offset().left + parent.offsetWidth;
                    let parentTop = $(parent).offset().top;
                    let parentBottom = $(parent).offset().top + parent.offsetHeight;
                    let parentWidth = parent.offsetWidth;
                    let parentHeight = parent.offsetHeight;
                    document.onmousemove = (event) => {
                        event = event || window.event;
                        // 水平方向移动距离
                        let hMoveDis;
                        // 垂直方向移动距离
                        let vMoveDis;
                        if (isLeft) {
                            hMoveDis = event.clientX - disLeftX
                        } else if (isRight) {
                            hMoveDis = disRightX - event.clientX
                        }
                        if (isTop) {
                            vMoveDis = event.clientY - disTopY
                        } else if (isBottom) {
                            vMoveDis = disBottomY - event.clientY
                        }
                        // 计算移动后窗体的宽度
                        let calcWidth = parentWidth - hMoveDis;
                        // 计算移动后窗体的高度
                        let calcHeight = parentHeight - vMoveDis;
                        if (isLeft) {
                            if (parentLeft + hMoveDis < 0 || calcWidth < this.minWidth) {
                                return
                            } else {
                                parent.style.left = parentLeft + hMoveDis + 'px'
                                parent.style.width = calcWidth + "px"
                            }
                        } else if (isRight) {
                            if (parentRight - hMoveDis > document.documentElement.clientWidth || calcWidth < this.minWidth) {
                                return;
                            } else {
                                parent.style.width = calcWidth + "px"
                            }
                        }
                        if (isTop) {
                            if (parentTop + vMoveDis < 0 || calcHeight < this.minHeight) {
                                return
                            } else {
                                parent.style.top = parentTop + vMoveDis + 'px'
                                parent.style.height = calcHeight + "px"
                            }
                        } else if (isBottom) {
                            if (parentBottom - vMoveDis > document.documentElement.clientHeight || calcHeight < this.minHeight) {
                                return;
                            } else {
                                parent.style.height = calcHeight + "px"
                            }
                        }
                    };
                    document.onmouseup = function () {
                        document.onmousemove = null;
                        document.onmouseup = null;
                    };
                } else {
                    event = event || window.event;
                    let disLeftX = $(handle).offset().left  // 左侧标志位左边距到视窗左边界距离
                    let disRightX = $(handle).offset().left + handle.offsetWidth    // 右侧标志位右边距到视窗左边界距离
                    let disTopY = $(handle).offset().top  // 上方标志位上边距到视窗上边界距离
                    let disBottomY = $(handle).offset().top + handle.offsetHeight // 下方标志位距视窗上边界距离
                    let parentLeft = $(parent).offset().left;
                    let parentRight = $(parent).offset().left + parent.offsetWidth;
                    let parentTop = $(parent).offset().top;
                    let parentBottom = $(parent).offset().top + parent.offsetHeight;
                    let parentWidth = parent.offsetWidth;
                    let parentHeight = parent.offsetHeight;
                    document.onmousemove = (event) => {
                        event = event || window.event;
                        // 水平方向移动距离
                        let hMoveDis;
                        // 垂直方向移动距离
                        let vMoveDis;
                        if (isLeft) {
                            hMoveDis = event.clientX - disLeftX
                        } else if (isRight) {
                            hMoveDis = disRightX - event.clientX
                        }
                        if (isTop) {
                            vMoveDis = event.clientY - disTopY
                        } else if (isBottom) {
                            vMoveDis = disBottomY - event.clientY
                        }
                        // 计算移动后窗体的宽度
                        let calcWidth = parentWidth - hMoveDis;
                        // 计算移动后窗体的高度
                        let calcHeight = parentHeight - vMoveDis;
                        if (isLeft) {
                            if (parentLeft + hMoveDis < $(parent.parentNode).offset().left || calcWidth < this.minWidth) {
                                return
                            } else {
                                parent.style.left = parentLeft + hMoveDis + 'px'
                                parent.style.width = calcWidth + "px"
                            }
                        } else if (isRight) {
                            if (parentRight - hMoveDis > ($(parent.parentNode).offset().left + parent.parentNode.offsetWidth) || calcWidth < this.minWidth) {
                                return;
                            } else {
                                parent.style.width = calcWidth + "px"
                            }
                        }
                        if (isTop) {
                            if (parentTop + vMoveDis < $(parent.parentNode).offset().top || calcHeight < this.minHeight) {
                                return
                            } else {
                                parent.style.top = parentTop + vMoveDis + 'px'
                                parent.style.height = calcHeight + "px"
                            }
                        } else if (isBottom) {
                            if (parentBottom - vMoveDis > ($(parent.parentNode).offset().top + parent.parentNode.offsetHeight) || calcHeight < this.minHeight) {
                                return;
                            } else {
                                parent.style.height = calcHeight + "px"
                            }
                        }
                    };
                    document.onmouseup = function () {
                        document.onmousemove = null;
                        document.onmouseup = null;
                    };
                    return false;
                }
            },
            init() {
                let viewContainer = this.$el;
                if (this.appendToBody) {
                    this.$nextTick(() => {
                        console.log(document.documentElement.clientWidth, viewContainer.offsetWidth, document.documentElement.clientHeight, viewContainer.offsetHeight)
                        viewContainer.style.left = (document.documentElement.clientWidth - viewContainer.offsetWidth) / 2 + "px";
                        viewContainer.style.top = (document.documentElement.clientHeight - viewContainer.offsetHeight) / 2 + "px";
                    })
                } else {
                    viewContainer.style.left = $(this.$el.parentNode).offset().left + this.$el.parentNode.clientLeft + ((this.$el.parentNode.clientWidth - viewContainer.offsetWidth) / 2) + "px";
                    viewContainer.style.top = $(this.$el.parentNode).offset().top + this.$el.parentNode.clientTop + ((this.$el.parentNode.clientHeight - viewContainer.offsetHeight) / 2) + "px";
                }
            }
        }
    }
</script>

<style scoped>
    .main-view {
        overflow: hidden;
        line-height: 1;
        padding: 0;
        margin: 0;
        box-sizing: border-box;
    }

    .view-container {
        position: fixed;
        width: 650px;
        height: 300px;
        border: 1px solid #999;
        left: 100px;
        top: 100px;
        border-radius: 5px;
        overflow: hidden;
        /*box-shadow: 0 1px 3px 2px #999;*/
        -o-user-select: none;
        -moz-user-select: none;
        /*火狐 firefox*/
        -webkit-user-select: none;
        /*webkit浏览器*/
        -ms-user-select: none;
        /*IE10+*/
        -khtml-user-select: none;
        /*早期的浏览器*/
        user-select: none;
        z-index: 9998;
    }

    .view-container .title {
        position: absolute;
        top: 0;
        width: 100%;
        background-color: dodgerblue;
        height: 35px;
        box-sizing: border-box;
        z-index: 99;
    }

    .view-container .title h2 {
        height: 34px;
        line-height: 34px;
        padding-left: 15px;
        font-size: 20px;
        border-bottom: 1px solid #aaa;
    }

    .view-container .title div {
        position: absolute;
        height: 21px;
        top: 7px;
        right: 8px;
    }

    .view-container .title a {
        float: left;
        display: block;
        margin-left: 5px;
        width: 21px;
        line-height: 21px;
        height: 21px;
        color: #333;
        text-decoration: none;
    }

    .view-container .title a:hover {
        color: #eee;
    }

    .view-container .content {
        background-color: #686de0;
        height: 100%;
        padding-top: 35px;
        overflow: auto;
        box-sizing: border-box;
    }

    .view-container .resizeL,
    .view-container .resizeT,
    .view-container .resizeR,
    .view-container .resizeB,
    .view-container .resizeLT,
    .view-container .resizeTR,
    .view-container .resizeLB,
    .view-container .resizeBR {
        position: absolute;
        background: #000;
        overflow: hidden;
        opacity: 0;
        filter: alpha(opacity=0);
        z-index: 9999;
    }

    .view-container .resizeL,
    .view-container .resizeR {
        top: 0;
        width: 5px;
        height: 100%;
        cursor: w-resize;
    }

    .view-container .resizeR {
        right: 0;
    }

    .view-container .resizeT,
    .view-container .resizeB {
        width: 100%;
        height: 5px;
        cursor: n-resize;
    }

    .view-container .resizeT {
        top: 0;
    }

    .view-container .resizeB {
        bottom: 0;
    }

    .view-container .resizeLT,
    .view-container .resizeTR,
    .view-container .resizeLB,
    .view-container .resizeBR {
        width: 8px;
        height: 8px;
        background: #FF0;
    }

    .view-container .resizeLT {
        top: 0;
        left: 0;
        cursor: nw-resize;
    }

    .view-container .resizeTR {
        top: 0;
        right: 0;
        cursor: ne-resize;
    }

    .view-container .resizeLB {
        left: 0;
        bottom: 0;
        cursor: ne-resize;
    }

    .view-container .resizeBR {
        right: 0;
        bottom: 0;
        cursor: nw-resize;
    }
</style>
<style>
    .ace-global-mask {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, .6);
        z-index: 2000;
    }

    .ace-view-wrapper {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 1000;
        background-color: orangered;
    }
</style>