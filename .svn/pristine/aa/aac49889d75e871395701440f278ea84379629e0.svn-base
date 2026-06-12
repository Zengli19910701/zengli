<template>
    <transition
            name="dialog-fade"
            @after-enter="afterEnter"
            @after-leave="afterLeave">
        <div
                v-show="visible"
                class="el-dialog__wrapper"
                @click.self="handleWrapperClick">
            <div
                    role="dialog"
                    :key="key"
                    aria-modal="true"
                    :aria-label="title || 'dialog'"
                    :class="['el-dialog', { 'is-fullscreen': fullscreen, 'el-dialog--center': center }, customClass]"
                    @mousedown="listenContainerMouse($event)"
                    class="ace-dialog-container"
                    style="margin: 0 !important;"
                    ref="dialog"
                    :style="style">
                <div ref="resizeL" class="resizeL"
                     @mousedown.stop="resize($event,$refs.dialog, $refs.resizeL, true, false, false, false)"></div>
                <div ref="resizeT" class="resizeT"
                     @mousedown.stop="resize($event,$refs.dialog, $refs.resizeT, false, true, false, false)"></div>
                <div ref="resizeR" class="resizeR"
                     @mousedown.stop="resize($event,$refs.dialog, $refs.resizeR, false, false, true, false)"></div>
                <div ref="resizeB" class="resizeB"
                     @mousedown.stop="resize($event,$refs.dialog, $refs.resizeB, false, false, false, true)"></div>
                <div ref="resizeLT" class="resizeLT"
                     @mousedown.stop="resize($event,$refs.dialog, $refs.resizeLT, true, true, false, false)"></div>
                <div ref="resizeTR" class="resizeTR"
                     @mousedown.stop="resize($event,$refs.dialog, $refs.resizeTR, false, true, true, false)"></div>
                <div ref="resizeBR" class="resizeBR"
                     @mousedown.stop="resize($event,$refs.dialog, $refs.resizeBR, false, false, true, true)"></div>
                <div ref="resizeLB" class="resizeLB"
                     @mousedown.stop="resize($event,$refs.dialog, $refs.resizeLB, true, false, false, true)"></div>
                <div class="el-dialog__header">
                    <slot name="title">
                        <span class="el-dialog__title">{{ title }}</span>
                    </slot>
                    <button type="button" class="el-icon el-icon-crop el-dialog__headerbtn"
                            v-if="restoreShow" style="right: 45px;color: #909399;font-size: 14px;top: 22px"
                            title="最小化" @click.stop="restoreWindow"></button>
                    <button type="button" class="el-icon el-icon-full-screen el-dialog__headerbtn" v-if="maxShow"
                            title="最大化" style="right: 45px;color: #909399;font-size: 14px;top: 22px"
                            @click.stop="maximizeWindow"></button>
                    <button
                            type="button"
                            class="el-dialog__headerbtn"
                            aria-label="Close"
                            v-if="showClose"
                            title="关闭"
                            @click="handleClose">
                        <i class="el-dialog__close el-icon el-icon-close"></i>
                    </button>
                </div>
                <div class="el-dialog__body" v-if="rendered">
                    <slot></slot>
                </div>
                <div class="el-dialog__footer" v-if="$slots.footer">
                    <slot name="footer"></slot>
                </div>
            </div>
        </div>
    </transition>
</template>

<script>
    import Popup from 'element-ui/src/utils/popup';
    import Migrating from 'element-ui/src/mixins/migrating';
    import emitter from '../utils/mixins/emitter';

    export default {
        name: 'AceDialog',

        mixins: [Popup, emitter, Migrating],

        props: {
            // Dialog 的标题，也可通过具名 slot 传入
            title: {
                type: String,
                default: ''
            },
            // 是否需要遮罩层
            modal: {
                type: Boolean,
                default: true
            },
            // 	遮罩层是否插入至 body 元素上，若为 false，则遮罩层会插入至 Dialog 的父元素上
            modalAppendToBody: {
                type: Boolean,
                default: true
            },
            //  Dialog 自身是否插入至 body 元素上。嵌套的 Dialog 必须指定该属性并赋值为 true
            appendToBody: {
                type: Boolean,
                default: false
            },
            //  是否在 Dialog 出现时将 body 滚动锁定
            lockScroll: {
                type: Boolean,
                default: true
            },
            //  是否可以通过点击 modal 关闭 Dialog
            closeOnClickModal: {
                type: Boolean,
                default: true
            },
            //  是否可以通过按下 ESC 关闭 Dialog
            closeOnPressEscape: {
                type: Boolean,
                default: true
            },
            //  是否显示关闭按钮
            showClose: {
                type: Boolean,
                default: true
            },
            //  Dialog 的宽度
            width: String,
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
            //  是否为全屏 Dialog
            fullscreen: Boolean,
            //  Dialog 的自定义类名
            customClass: {
                type: String,
                default: ''
            },
            //  Dialog CSS 中的 margin-top 值
            top: {
                type: String,
                default: '0'
            },
            //  关闭前的回调，会暂停 Dialog 的关闭
            beforeClose: Function,
            //  是否对头部和底部采用居中布局
            center: {
                type: Boolean,
                default: false
            },
            //  关闭时销毁 Dialog 中的元素
            destroyOnClose: Boolean,
        },
        data() {
            return {
                closed: false,
                key: 0,
                restoreShow: false,
                maxShow: true,
                topDis: '',
                leftDis: '',
                actualWidth: this.width
            };
        },
        watch: {
            visible(val) {
                if (val) {
                    this.closed = false;
                    this.$emit('open');
                    this.$el.addEventListener('scroll', this.updatePopper);
                    this.$nextTick(() => {
                        this.$refs.dialog.scrollTop = 0;
                    });
                    this.init()
                    if (this.appendToBody) {
                        document.body.appendChild(this.$el);
                    }
                } else {
                    this.$el.removeEventListener('scroll', this.updatePopper);
                    if (!this.closed) this.$emit('close');
                    if (this.destroyOnClose) {
                        this.$nextTick(() => {
                            this.key++;
                        });
                    }
                }
            },
            width: {
                handler(val) {
                    if (val) {
                        this.actualWidth = val || this.minWidth + 'px'
                    }
                },
                immediate: true
            }
        },
        computed: {
            style() {
                let style = {display: 'inline-block'};
                if (!this.fullscreen) {
                    // style.marginTop = this.top;
                    if (this.actualWidth) {
                        style.width = this.actualWidth;
                    }
                }
                return style;
            }
        },
        methods: {
            getMigratingConfig() {
                return {
                    props: {
                        'size': 'size is removed.'
                    }
                };
            },
            // 点击遮罩层本身时触发
            handleWrapperClick() {
                if (!this.closeOnClickModal) return;
                this.handleClose();
            },
            // 点击关闭按钮时触发
            handleClose() {
                if (typeof this.beforeClose === 'function') {
                    this.beforeClose(this.hide);
                } else {
                    this.hide();
                }
            },
            hide(cancel) {
                if (cancel !== false) {
                    // 隐藏dialog
                    this.$emit('update:visible', false);
                    // 调用close方法
                    this.$emit('close');
                    this.closed = true;
                }
            },
            updatePopper() {
                this.broadcast('ElSelectDropdown', 'updatePopper');
                this.broadcast('ElDropdownMenu', 'updatePopper');
            },
            afterEnter() {
                this.$emit('opened');
            },
            afterLeave() {
                this.$emit('closed');
            },
            restoreWindow() {
                if (this.appendToBody) {
                    this.actualWidth = this.minWidth + "px";
                    this.$nextTick(() => {
                        let dialog = this.$refs.dialog
                        dialog.style.height = this.minHeight + "px";
                        dialog.style.left = (document.documentElement.clientWidth - dialog.offsetWidth) / 2 + "px";
                        dialog.style.top = (document.documentElement.clientHeight - dialog.offsetHeight) / 2 + "px";
                        this.restoreShow = false;
                        this.maxShow = true;
                    });
                } else {
                    dialog.style.width = this.minWidth + "px";
                    dialog.style.height = this.minHeight + "px";
                    dialog.style.left = $(this.$el.parentNode).offset().left + this.$el.parentNode.clientLeft + ((this.$el.parentNode.clientWidth - dialog.offsetWidth) / 2) + "px";
                    dialog.style.top = $(this.$el.parentNode).offset().top + this.$el.parentNode.clientTop + ((this.$el.parentNode.clientHeight - dialog.offsetHeight) / 2) + "px";
                    this.restoreShow = false;
                    this.maxShow = true;
                }
            },
            maximizeWindow() {
                let dialog = this.$refs.dialog
                if (this.appendToBody) {
                    dialog.style.top = dialog.style.left = 0;
                    this.actualWidth = document.documentElement.clientWidth - 2 + "px";
                    dialog.style.height = document.documentElement.clientHeight - 2 + "px";
                    this.restoreShow = true;
                    this.maxShow = false;
                } else {
                    dialog.style.top = $(this.$el.parentNode).offset().top + this.$el.parentNode.clientTop + 'px';
                    dialog.style.left = $(this.$el.parentNode).offset().left + this.$el.parentNode.clientLeft + 'px';
                    dialog.style.width = this.$el.parentNode.clientWidth + "px";
                    dialog.style.height = this.$el.parentNode.clientHeight + "px";
                    this.restoreShow = true;
                    this.maxShow = false;
                }
            },
            listenContainerMouse(event) {
                let dialog = this.$refs.dialog;
                // 鼠标点击处与窗体左边框的距离
                let initSpaceX = event.clientX - $(dialog).offset().left;
                // 鼠标点击处与窗体上边框的距离
                let initSpaceY = event.clientY - $(dialog).offset().top;
                if (this.appendToBody) {
                    // 窗体左侧最大空间
                    let maxLeft = document.documentElement.clientWidth - dialog.offsetWidth;
                    // 窗体上方最大空间
                    let maxTop = document.documentElement.clientHeight - dialog.offsetHeight;
                    document.onmousemove = function (event) {
                        let left = event.clientX - initSpaceX;
                        let top = event.clientY - initSpaceY;
                        left < 0 && (left = 0);
                        top < 0 && (top = 0);
                        left >= maxLeft && (left = maxLeft);
                        top >= maxTop && (top = maxTop);
                        dialog.style.left = left + 'px';
                        dialog.style.top = top + 'px';
                    }
                    document.onmouseup = function () {
                        document.onmousemove = null;
                        document.onmouseup = null;
                    }
                } else {
                    let minLeft = $(this.$el.parentNode).offset().left + this.$el.parentNode.clientLeft;
                    let minTop = $(this.$el.parentNode).offset().top + this.$el.parentNode.clientTop;
                    let maxLeft = $(this.$el.parentNode).offset().left + this.$el.parentNode.clientWidth + this.$el.parentNode.clientLeft - dialog.offsetWidth;
                    var maxTop = $(this.$el.parentNode).offset().top + this.$el.parentNode.clientHeight + this.$el.parentNode.clientTop - dialog.offsetHeight;
                    document.onmousemove = function (event) {
                        let left = event.clientX - initSpaceX;
                        let top = event.clientY - initSpaceY;
                        left < minLeft && (left = minLeft);
                        top < minTop && (top = minTop);
                        left >= maxLeft && (left = maxLeft);
                        top >= maxTop && (top = maxTop);
                        dialog.style.left = left + 'px';
                        dialog.style.top = top + 'px';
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
                                this.actualWidth = calcWidth + "px"
                            }
                        } else if (isRight) {
                            if (parentRight - hMoveDis > document.documentElement.clientWidth || calcWidth < this.minWidth) {
                                return;
                            } else {
                                this.actualWidth = calcWidth + "px"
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
                        let parentNode = parent.parentNode.parentNode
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
                            if (parentLeft + hMoveDis < $(parentNode).offset().left || calcWidth < this.minWidth) {
                                return
                            } else {
                                parent.style.left = parentLeft + hMoveDis + 'px'
                                this.actualWidth = calcWidth + "px"
                            }
                        } else if (isRight) {
                            if (parentRight - hMoveDis > ($(parentNode).offset().left + parentNode.offsetWidth) || (calcWidth < this.minWidth)) {
                                return;
                            } else {
                                this.actualWidth = calcWidth + "px"
                            }
                        }
                        if (isTop) {
                            if ((parentTop + vMoveDis < $(parentNode).offset().top) || (calcHeight < this.minHeight)) {
                                return
                            } else {
                                parent.style.top = parentTop + vMoveDis + 'px'
                                parent.style.height = calcHeight + "px"
                            }
                        } else if (isBottom) {
                            if ((parentBottom - vMoveDis > ($(parentNode).offset().top + parentNode.offsetHeight)) || (calcHeight < this.minHeight)) {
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
                if (this.appendToBody) {
                    this.$nextTick(() => {
                        let dialog = this.$refs.dialog;
                        dialog.style.height = this.minHeight+ 'px';
                        dialog.style.left = (document.documentElement.clientWidth - dialog.offsetWidth) / 2 + "px";
                        dialog.style.top = (document.documentElement.clientHeight - dialog.offsetHeight) / 2 + "px";
                    })
                } else {
                    this.$nextTick(() => {
                        let dialog = this.$refs.dialog;
                        dialog.style.height = this.minHeight+ 'px';
                        let parentNode = dialog.parentNode.parentNode
                        dialog.style.left = $(parentNode).offset().left + parentNode.clientLeft + ((parentNode.clientWidth - dialog.offsetWidth) / 2) + "px";
                        dialog.style.top = $(parentNode).offset().top + parentNode.clientTop + ((parentNode.clientHeight - dialog.offsetHeight) / 2) + "px";
                    })
                }
            }
        },
        mounted() {
            if (this.visible) {
                this.rendered = true;
                this.open();
                if (this.appendToBody) {
                    // 挂载到body上
                    document.body.appendChild(this.$el);
                }
            }
        },
        destroyed() {
            if (this.appendToBody && this.$el && this.$el.parentNode) {
                // 移除当前元素
                this.$el.parentNode.removeChild(this.$el);
            }
        }
    };
</script>
<style scoped lang="scss">
    .ace-dialog-container {
        /*position: fixed;*/
        /*width: 650px;*/
        /*height: 300px;*/
        /*border: 1px solid #999;*/
        /*left: 100px;*/
        /*top: 100px;*/
        /*border-radius: 5px;*/
        /*overflow: hidden;*/
        /*!*box-shadow: 0 1px 3px 2px #999;*!*/
        /*-o-user-select: none;*/
        /*-moz-user-select: none;*/
        /*!*火狐 firefox*!*/
        /*-webkit-user-select: none;*/
        /*!*webkit浏览器*!*/
        /*-ms-user-select: none;*/
        /*!*IE10+*!*/
        /*-khtml-user-select: none;*/
        /*!*早期的浏览器*!*/
        /*user-select: none;*/
        /*z-index: 9998;*/

        .resizeL,
        .resizeT,
        .resizeR,
        .resizeB,
        .resizeLT,
        .resizeTR,
        .resizeLB,
        .resizeBR {
            position: absolute;
            background: #000;
            overflow: hidden;
            opacity: 0;
            filter: alpha(opacity=0);
            z-index: 9999;
        }

        .resizeL,
        .resizeR {
            top: 0;
            width: 5px;
            height: 100%;
            cursor: w-resize;
        }

        .resizeR {
            right: 0;
        }

        .resizeT,
        .resizeB {
            width: 100%;
            height: 5px;
            cursor: n-resize;
        }

        .resizeT {
            top: 0;
        }

        .resizeB {
            bottom: 0;
        }

        .resizeLT,
        .resizeTR,
        .resizeLB,
        .resizeBR {
            width: 8px;
            height: 8px;
            background: #FF0;
        }

        .resizeLT {
            top: 0;
            left: 0;
            cursor: nw-resize;
        }

        .resizeTR {
            top: 0;
            right: 0;
            cursor: ne-resize;
        }

        .resizeLB {
            left: 0;
            bottom: 0;
            cursor: ne-resize;
        }

        .resizeBR {
            right: 0;
            bottom: 0;
            cursor: nw-resize;
        }
    }
</style>