<script>
    export default {
        name: 'AceLabelWrap',
        props: {
            // width是否自动计算
            isAutoWidth: Boolean,
            // form上labelWidth是否为auto，如果设为auto，则当label宽度值变化时，更新form中存储的label宽度数组及formItem中的label宽度
            updateAll: Boolean
        },

        // 接收传递的elForm组件及elFormItem组件实例
        inject: ['elForm', 'elFormItem'],

        render() {
            // 使用时是否设置有插槽<slot name="label">{{label + form.labelSuffix}}</slot>
            const slots = this.$slots.default;
            if (!slots) return null;
            // 当form-item或者form上设置的labelWidth为auto时
            if (this.isAutoWidth) {
                // 获取form组件内计算出的label宽度
                const autoLabelWidth = this.elForm.autoLabelWidth;
                const style = {};
                if (autoLabelWidth && autoLabelWidth !== 'auto') {
                    // marginLeft需要通过label的宽度减去元素的宽度进行设置
                    const marginLeft = parseInt(autoLabelWidth, 10) - this.computedWidth;
                    if (marginLeft) {
                        style.marginLeft = marginLeft + 'px';
                    }
                }
                // el-form-item__label-wrap表示向左浮动 同时添加margin-left
                return (<div class="el-form-item__label-wrap" style={style}>
                    {slots}
                </div>);
            } else {
                // 不添加属性，直接返回
                return slots[0];
            }
        },

        methods: {
            // 根据插槽内的元素宽度设置computedWidth
            getLabelWidth() {
                if (this.$el && this.$el.firstElementChild) {
                    // 插槽内有子元素
                    const computedWidth = window.getComputedStyle(this.$el.firstElementChild).width;
                    return Math.ceil(parseFloat(computedWidth));
                } else {
                    return 0;
                }
            },
            // 初始化及数据更新时调用
            updateLabelWidth(action = 'update') {
                // 内部插槽有子元素 并且isAutoWidth为true
                if (this.$slots.default && this.isAutoWidth && this.$el.firstElementChild) {
                    if (action === 'update') {
                        // 更新计算宽度
                        this.computedWidth = this.getLabelWidth();
                    } else if (action === 'remove') {
                        this.elForm.deregisterLabelWidth(this.computedWidth);
                    }
                }
            }
        },

        watch: {
            computedWidth(val, oldVal) {
                // elForm中labelWidth设为auto，则自动更新elForm中宽度数组及elFormItem中存储的label宽度
                if (this.updateAll) {
                    this.elForm.registerLabelWidth(val, oldVal);
                    this.elFormItem.updateComputedLabelWidth(val);
                }
            }
        },
        data() {
            return {
                computedWidth: 0
            };
        },

        mounted() {
            this.updateLabelWidth('update');
        },

        updated() {
            this.updateLabelWidth('update');
        },

        beforeDestroy() {
            this.updateLabelWidth('remove');
        }
    };
</script>
