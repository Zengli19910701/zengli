<template>
    <div class="el-collapse-item"
         :class="{'is-active': isActive, 'is-disabled': disabled }">
        <div
                role="tab"
                :aria-expanded="isActive"
                :aria-controls="`el-collapse-content-${id}`"
                :aria-describedby="`el-collapse-content-${id}`"
        >
            <div
                    class="el-collapse-item__header"
                    @click="handleHeaderClick"
                    role="button"
                    :id="`el-collapse-head-${id}`"
                    :tabindex="disabled ? undefined : 0"
                    :style="headerStyle"
                    @keyup.space.enter.stop="handleEnterClick"
                    :class="{
          'focusing': focusing,
          'is-active': isActive
        }"
                    @focus="handleFocus"
                    @blur="focusing = false"
            >
                <div>
                    <slot name="title">{{title}}</slot>
                </div>
                <i
                        class="el-collapse-item__arrow el-icon-arrow-right"
                        :class="{'is-active': isActive}">
                </i>
            </div>
        </div>
        <el-collapse-transition>
            <div
                    class="el-collapse-item__wrap"
                    v-show="isActive"
                    role="tabpanel"
                    :aria-hidden="!isActive"
                    :aria-labelledby="`el-collapse-head-${id}`"
                    :id="`el-collapse-content-${id}`"
            >
                <div class="el-collapse-item__content" :style="contentStyle">
                    <slot></slot>
                </div>
            </div>
        </el-collapse-transition>
    </div>
</template>
<script>
    import ElCollapseTransition from 'element-ui/src/transitions/collapse-transition';
    import Emitter from 'element-ui/src/mixins/emitter';
    import {generateId} from 'element-ui/src/utils/util';

    export default {
        name: 'AceCollapseItem',
        componentName: 'ElCollapseItem',
        mixins: [Emitter],
        components: {ElCollapseTransition},
        data() {
            return {
                paddingArr: ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight'],
                contentWrapStyle: {
                    height: 'auto',
                    display: 'block'
                },
                contentHeight: 0,
                focusing: false,
                isClick: false,
                id: generateId(),
                contentStyle: {'overflow':'auto'},
                headerStyle: {},
                bgColor: '',
                activeBgColor: ''
            };
        },
        inject: ['aceCollapse'],
        props: {
            title: String,
            name: {
                type: [String, Number],
                default() {
                    return this._uid;
                }
            },
            headerFontSize: {
                type: String
            },
            bodyFontSize: {
                type: String
            },
            backgroundColor: String,
            activeBackgroundColor: String,
            disabled: Boolean,
            headerColor: String,
            bodyColor: String,
            layout: String,
            height: String,
            headerPadding: String,
            headerPaddingTop: String,
            headerPaddingBottom: String,
            headerPaddingLeft: String,
            headerPaddingRight: String,
            bodyPadding: String,
            bodyPaddingTop: String,
            bodyPaddingBottom: String,
            bodyPaddingLeft: String,
            bodyPaddingRight: String
        },
        watch: {
            headerFontSize: {
                handler(val) {
                    val = val || this.aceCollapse.itemHeaderFontSize
                    val ? this.$set(this.headerStyle, 'fontSize', val) : this.$delete(this.headerStyle, 'fontSize')
                },
                immediate: true
            },
            bodyFontSize: {
                handler(val) {
                    val = val || this.aceCollapse.itemBodyFontSize
                    val ? this.$set(this.contentStyle, 'fontSize', val) : this.$delete(this.contentStyle, 'fontSize')
                },
                immediate: true
            },
            'aceCollapse.itemHeaderFontSize': {
                handler(val) {
                    val = this.headerFontSize || val
                    val ? this.$set(this.headerStyle, 'fontSize', val) : this.$delete(this.headerStyle, 'fontSize')
                },
                immediate: true
            },
            'aceCollapse.itemBodyFontSize': {
                handler(val) {
                    val = this.bodyFontSize || val
                    val ? this.$set(this.contentStyle, 'fontSize', val) : this.$delete(this.contentStyle, 'fontSize')
                },
                immediate: true
            },
            backgroundColor: {
                handler(val) {
                    this.bgColor = val || this.aceCollapse.itemBackgroundColor
                },
                immediate: true
            },
            activeBackgroundColor: {
                handler(val) {
                    this.activeBgColor = val || this.aceCollapse.itemActiveBackgroundColor
                },
                immediate: true
            },
            'aceCollapse.itemBackgroundColor': {
                handler(val) {
                    this.bgColor = this.backgroundColor || val
                },
                immediate: true
            },
            'aceCollapse.itemActiveBackgroundColor': {
                handler(val) {
                    this.activeBgColor = this.activeBackgroundColor || val
                },
                immediate: true
            },
            headerColor: {
                handler(val) {
                    val = val || this.aceCollapse.itemHeaderColor
                    val ? this.$set(this.headerStyle, 'color', val) : this.$delete(this.headerStyle, 'color')
                },
                immediate: true
            },
            'aceCollapse.itemHeaderColor': {
                handler(val) {
                    val = this.headerColor || val
                    val ? this.$set(this.headerStyle, 'color', val) : this.$delete(this.headerStyle, 'color')
                },
                immediate: true
            },
            bodyColor: {
                handler(val) {
                    val = val || this.aceCollapse.itemBodyColor
                    val ? this.$set(this.contentStyle, 'color', val) : this.$delete(this.contentStyle, 'color')
                },
                immediate: true
            },
            'aceCollapse.itemBodyColor': {
                handler(val) {
                    val = this.bodyColor || val
                    val ? this.$set(this.contentStyle, 'color', val) : this.$delete(this.contentStyle, 'color')
                },
                immediate: true
            },
            headerPadding: {
                handler(val) {
                    val = val || this.aceCollapse.itemHeaderPadding
                    if (val) {
                        this.$set(this.headerStyle, 'padding', val);
                        this.paddingArr.forEach(item => this.$delete(this.headerStyle, item));
                    } else {
                        this.$delete(this.headerStyle, 'padding');
                        this.paddingArr.forEach(item => this.$set(this.headerStyle, item, this[item] ? this[item] : 0));
                    }
                },
                immediate: true
            },
            'aceCollapse.itemHeaderPadding': {
                handler(val) {
                    val = this.headerPadding || val
                    if (val) {
                        this.$set(this.headerStyle, 'padding', val);
                        this.paddingArr.forEach(item => this.$delete(this.headerStyle, item));
                    } else {
                        this.$delete(this.headerStyle, 'padding');
                        this.paddingArr.forEach(item => this.$set(this.headerStyle, item, this[item] ? this[item] : 0));
                    }
                },
                immediate: true
            },
            headerPaddingTop: {
                handler(val) {
                    val = val || this.aceCollapse.itemHeaderPaddingTop
                    if (val && !this.headerPadding && !this.aceCollapse.itemHeaderPadding) {
                        this.$set(this.headerStyle, 'paddingTop', val)
                    } else {
                        this.$delete(this.headerStyle, 'paddingTop')
                    }
                },
                immediate: true
            },
            'aceCollapse.itemHeaderPaddingTop': {
                handler(val) {
                    val = this.headerPaddingTop || val
                    if (val && !this.headerPadding && !this.aceCollapse.itemHeaderPadding) {
                        this.$set(this.headerStyle, 'paddingTop', val)
                    } else {
                        this.$delete(this.headerStyle, 'paddingTop')
                    }
                },
                immediate: true
            },
            headerPaddingBottom: {
                handler(val) {
                    val = val || this.aceCollapse.itemHeaderPaddingBottom
                    if (val && !this.headerPadding && !this.aceCollapse.itemHeaderPadding) {
                        this.$set(this.headerStyle, 'paddingBottom', val)
                    } else {
                        this.$delete(this.headerStyle, 'paddingBottom')
                    }
                },
                immediate: true
            },
            'aceCollapse.itemHeaderPaddingBottom': {
                handler(val) {
                    val = this.headerPaddingBottom || val
                    if (val && !this.headerPadding && !this.aceCollapse.itemHeaderPadding) {
                        this.$set(this.headerStyle, 'paddingBottom', val)
                    } else {
                        this.$delete(this.headerStyle, 'paddingBottom')
                    }
                },
                immediate: true
            },
            headerPaddingLeft: {
                handler(val) {
                    val = val || this.aceCollapse.itemHeaderPaddingLeft
                    if (val && !this.headerPadding && !this.aceCollapse.itemHeaderPadding) {
                        this.$set(this.headerStyle, 'paddingLeft', val)
                    } else {
                        this.$delete(this.headerStyle, 'paddingLeft')
                    }
                },
                immediate: true
            },
            'aceCollapse.itemHeaderPaddingLeft': {
                handler(val) {
                    val = this.headerPaddingLeft || val
                    if (val && !this.headerPadding && !this.aceCollapse.itemHeaderPadding) {
                        this.$set(this.headerStyle, 'paddingLeft', val)
                    } else {
                        this.$delete(this.headerStyle, 'paddingLeft')
                    }
                },
                immediate: true
            },
            headerPaddingRight: {
                handler(val) {
                    val = val || this.aceCollapse.itemHeaderPaddingRight
                    if (val && !this.headerPadding && !this.aceCollapse.itemHeaderPadding) {
                        this.$set(this.headerStyle, 'paddingRight', val)
                    } else {
                        this.$delete(this.headerStyle, 'paddingRight')
                    }
                },
                immediate: true
            },
            'aceCollapse.itemHeaderPaddingRight': {
                handler(val) {
                    val = this.headerPaddingRight || val
                    if (val && !this.headerPadding && !this.aceCollapse.itemHeaderPadding) {
                        this.$set(this.headerStyle, 'paddingRight', val)
                    } else {
                        this.$delete(this.headerStyle, 'paddingRight')
                    }
                },
                immediate: true
            },
            bodyPadding: {
                handler(val) {
                    val = val || this.aceCollapse.itemBodyPadding
                    if (val) {
                        this.$set(this.contentStyle, 'padding', val);
                        this.paddingArr.forEach(item => this.$delete(this.contentStyle, item));
                    } else {
                        this.$delete(this.contentStyle, 'padding');
                        this.paddingArr.forEach(item => this.$set(this.contentStyle, item, this[item] ? this[item] : 0));
                    }
                },
                immediate: true
            },
            'aceCollapse.itemBodyPadding': {
                handler(val) {
                    val = this.bodyPadding || val
                    if (val) {
                        this.$set(this.contentStyle, 'padding', val);
                        this.paddingArr.forEach(item => this.$delete(this.contentStyle, item));
                    } else {
                        this.$delete(this.contentStyle, 'padding');
                        this.paddingArr.forEach(item => this.$set(this.contentStyle, item, this[item] ? this[item] : 0));
                    }
                },
                immediate: true
            },
            bodyPaddingTop: {
                handler(val) {
                    if (this.layout != 'fit' && this.aceCollapse.itemLayout != 'fit') {
                        val = val || this.aceCollapse.itemBodyPaddingTop
                        if (val && !this.bodyPadding && !this.aceCollapse.itemBodyPadding) {
                            this.$set(this.contentStyle, 'paddingTop', val)
                        } else {
                            this.$delete(this.contentStyle, 'paddingTop')
                        }
                    }
                },
                immediate: true
            },
            'aceCollapse.itemBodyPaddingTop': {
                handler(val) {
                    if (this.layout != 'fit' && this.aceCollapse.itemLayout != 'fit') {
                        val = this.bodyPaddingTop || val
                        if (val && !this.bodyPadding && !this.aceCollapse.itemBodyPadding) {
                            this.$set(this.contentStyle, 'paddingTop', val)
                        } else {
                            this.$delete(this.contentStyle, 'paddingTop')
                        }
                    }
                },
                immediate: true
            },
           bodyPaddingBottom: {
                handler(val) {
                    if (this.layout != 'fit' && this.aceCollapse.itemLayout != 'fit') {
                        val = val || this.aceCollapse.itemBodyPaddingBottom
                        if (val && !this.bodyPadding && !this.aceCollapse.itemBodyPadding) {
                            this.$set(this.contentStyle, 'paddingBottom', val)
                        } else {
                            this.$delete(this.contentStyle, 'paddingBottom')
                        }
                    }
                },
                immediate: true
            },
            'aceCollapse.itemBodyPaddingBottom': {
                handler(val) {
                    if (this.layout != 'fit' && this.aceCollapse.itemLayout != 'fit') {
                        val = this.bodyPaddingBottom || val
                        if (val && !this.bodyPadding && !this.aceCollapse.itemBodyPadding) {
                            this.$set(this.contentStyle, 'paddingBottom', val)
                        } else {
                            this.$delete(this.contentStyle, 'paddingBottom')
                        }
                    }
                },
                immediate: true
            },
            bodyPaddingLeft: {
                handler(val) {
                    if (this.layout != 'fit' && this.aceCollapse.itemLayout != 'fit') {
                        val = val || this.aceCollapse.itemBodyPaddingLeft
                        if (val && !this.bodyPadding && !this.aceCollapse.itemBodyPadding) {
                            this.$set(this.contentStyle, 'paddingLeft', val)
                        } else {
                            this.$delete(this.contentStyle, 'paddingLeft')
                        }
                    }
                },
                immediate: true
            },
            'aceCollapse.itemBodyPaddingLeft': {
                handler(val) {
                    if (this.layout != 'fit' && this.aceCollapse.itemLayout != 'fit') {
                        val = this.bodyPaddingLeft || val
                        if (val && !this.bodyPadding && !this.aceCollapse.itemBodyPadding) {
                            this.$set(this.contentStyle, 'paddingLeft', val)
                        } else {
                            this.$delete(this.contentStyle, 'paddingLeft')
                        }
                    }
                },
                immediate: true
            },
            bodyPaddingRight: {
                handler(val) {
                    if (this.layout != 'fit' && this.aceCollapse.itemLayout != 'fit') {
                        val = val || this.aceCollapse.itemBodyPaddingRight
                        if (val && !this.bodyPadding && !this.aceCollapse.itemBodyPadding) {
                            this.$set(this.contentStyle, 'paddingRight', val)
                        } else {
                            this.$delete(this.contentStyle, 'paddingRight')
                        }
                    }
                },
                immediate: true
            },
            'aceCollapse.itemBodyPaddingRight': {
                handler(val) {
                    if (this.layout != 'fit' && this.aceCollapse.itemLayout != 'fit') {
                        val = this.bodyPaddingRight || val
                        if (val && !this.bodyPadding && !this.aceCollapse.itemBodyPadding) {
                            this.$set(this.contentStyle, 'paddingRight', val)
                        } else {
                            this.$delete(this.contentStyle, 'paddingRight')
                        }
                    }
                },
                immediate: true
            },
            height: {
                handler(val) {
                    val = val || this.aceCollapse.itemHeight
                    val ? this.$set(this.contentStyle, 'height', val) : this.$delete(this.contentStyle, 'height')
                },
                immediate: true
            },
            'aceCollapse.itemHeight': {
                handler(val) {
                    val = this.height || val
                    val ? this.$set(this.contentStyle, 'height', val) : this.$delete(this.contentStyle, 'height')
                },
                immediate: true
            },
            layout: {
                handler(val) {
                    val = val || this.aceCollapse.itemLayout
                    val ? this.$set(this.contentStyle, 'layout', val) : this.$delete(this.contentStyle, 'layout')
                },
                immediate: true
            },
            'aceCollapse.layout': {
                handler(val) {
                    val = this.layout || val
                    val ? this.$set(this.contentStyle, 'layout', val) : this.$delete(this.contentStyle, 'layout')
                },
                immediate: true
            }
        },
        computed: {
            isActive() {
                let val = this.aceCollapse.activeNames.indexOf(this.name) > -1
                if (val) {
                    this.$set(this.headerStyle, 'backgroundColor', this.activeBgColor)
                    this.$set(this.contentStyle, 'backgroundColor', this.activeBgColor)
                } else {
                    this.$set(this.headerStyle, 'backgroundColor', this.bgColor)
                    this.$set(this.contentStyle, 'backgroundColor', this.bgColor)
                }
                return val;
            }
        },
        created() {
            this.$set(this.headerStyle, 'backgroundColor', this.bgColor)
            this.$set(this.contentStyle, 'backgroundColor', this.bgColor)
        },
        methods: {
            handleFocus() {
                setTimeout(() => {
                    if (!this.isClick) {
                        this.focusing = true;
                    } else {
                        this.isClick = false;
                    }
                }, 50);
            },
            handleHeaderClick() {
                if (this.disabled) return;
                this.dispatch('ElCollapse', 'item-click', this);
                this.focusing = false;
                this.isClick = true;
            },
            handleEnterClick() {
                this.dispatch('ElCollapse', 'item-click', this);
            }
        },
    };
</script>
<style scoped>
    ::-webkit-scrollbar {
        width: 3px;
        background-color: #dedede;
    }

    ::-webkit-scrollbar-track {
        border-radius: 5px;
    }

    ::-webkit-scrollbar-thumb {
        background-color: #ccc;
    }

    .el-collapse-item__header {
        transition: all .2s;
    }
</style>