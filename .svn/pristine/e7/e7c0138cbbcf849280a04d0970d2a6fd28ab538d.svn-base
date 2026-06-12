<template>
    <div class="el-breadcrumb" aria-label="Breadcrumb" role="navigation" :style="breadStyle">
        <slot></slot>
    </div>
</template>

<script>
    import AceContainer from "../wrapper/AceContainer";

    export default {
        name: "AceBreadcrumb",
        mixins: [AceContainer],
        props: {
            separator: {
                type: String,
                default: '/'
            },
            separatorClass: {
                type: String,
                default: ''
            },
            width: {
                type: String,
                default: 'fit-content'
            },
            height: {
                type: String,
                default: 'fit-content'
            }
        },
        data() {
            return {
                breadStyle: {},
                styleName: 'breadStyle',
                marginWatch: true,
                paddingWatch: true,
                bgColorWatch: true,
                layoutWatch: true,
                borderWatch: true,
                widthWatch: true,
                heightWatch: true,
                fontSizeWatch: true
            }
        },
        provide() {
            return {
                aceBreadcrumb: this
            };
        },
        watch: {
            backgroundColor: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'backgroundColor', val)
                },
                immediate: true
            },
            fontSize: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'fontSize', val)
                }
            },
            padding: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'padding', val)
                },
                immediate: true
            },
            paddingTop: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'paddingTop', val)
                },
                immediate: true
            },
            paddingBottom: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'paddingBottom', val)
                },
                immediate: true
            },
            paddingLeft: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'paddingLeft', val)
                },
                immediate: true
            },
            paddingRight: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'paddingRight', val)
                },
                immediate: true
            },
            marginTop: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'marginTop', val)
                },
                immediate: true
            },
            marginBottom: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'marginBottom', val)
                },
                immediate: true
            },
            marginLeft: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'marginLeft', val)
                },
                immediate: true
            },
            marginRight: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'marginRight', val)
                },
                immediate: true
            },
            margin: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'margin', val)
                },
                immediate: true
            },
            borderWidth: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'borderWidth', val)
                },
                immediate: true
            },
            borderColor: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'borderColor', val)
                },
                immediate: true
            },
            borderStyle: {
                handler(val) {
                    val && this.$set(this.breadStyle, 'borderStyle', val)
                },
                immediate: true
            }
        },
        mounted() {
            const items = this.$el.querySelectorAll('.el-breadcrumb__item');
            if (items.length) {
                items[items.length - 1].setAttribute('aria-current', 'page');
            }
        }
    }
</script>

<style scoped>

</style>