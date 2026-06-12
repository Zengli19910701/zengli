<template>
    <div className="el-collapse" role="tablist" aria-multiselectable="true" :style="collapseStyle"
         onselectstart="return false">
        <slot></slot>
    </div>
</template>
<script>
    import AceContainer from "../../component/wrapper/AceContainer";

    export default {
        name: 'AceCollapse',
        componentName: 'ElCollapse',
        mixins: [AceContainer],
        provide() {
            return {
                'aceCollapse': this
            }
        },
        props: {
            // 手风琴模式
            accordion: Boolean,
            // 当前激活选项
            value: {
                type: [Array, String, Number],
                default() {
                    return [];
                }
            },
            overflow: {
                type: String,
                value: 'visible'
            },
            itemLayout: String,
            itemHeaderFontSize: String,
            itemBodyFontSize: String,
            itemHeaderPadding: String,
            itemHeaderPaddingTop: String,
            itemHeaderPaddingBottom: String,
            itemHeaderPaddingLeft: String,
            itemHeaderPaddingRight: String,
            itemBodyPadding: String,
            itemBodyPaddingTop: String,
            itemBodyPaddingBottom: String,
            itemBodyPaddingLeft: String,
            itemBodyPaddingRight: String,
            itemHeight: String,
            itemBackgroundColor: String,
            itemActiveBackgroundColor: String,
            itemHeaderColor: String,
            itemBodyColor: String,
            height: String
        },
        data() {
            return {
                activeNames: [].concat(this.value),
                collapseStyle: {'background-clip': 'content-box'},
                styleName: 'collapseStyle',
                widthWatch: true,
                heightWatch: true,
                marginWatch: true,
                paddingWatch: true,
                layoutWatch: true
            };
        },
        watch: {
            value(value) {
                this.activeNames = [].concat(value);
            },
            overflow: {
                handler(value) {
                    if (value) {
                        this.$set(this.collapseStyle, 'overflow', value)
                    }
                },
                immediate: true
            }
        },
        methods: {
            setActiveNames(activeNames) {
                activeNames = [].concat(activeNames);
                let value = this.accordion ? activeNames[0] : activeNames;
                this.activeNames = activeNames;
                this.$emit('input', value);
                this.$emit('change', value);
            },
            handleItemClick(item) {
                // 当前已激活项不重复激活
                if (this.accordion) {
                    // 手风琴模式当前只能激活一个
                    this.setActiveNames(
                        (this.activeNames[0] || this.activeNames[0] === 0) &&
                        this.activeNames[0] === item.name
                            ? '' : item.name
                    );
                } else {
                    let activeNames = this.activeNames.slice(0);
                    let index = activeNames.indexOf(item.name);
                    if (index > -1) {
                        activeNames.splice(index, 1);
                    } else {
                        activeNames.push(item.name);
                    }
                    this.setActiveNames(activeNames);
                }
            }
        },
        created() {
            this.$on('item-click', this.handleItemClick);
        }
    };
</script>