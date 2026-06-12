<template>

</template>

<script>
    export default {
        name: "AceWrapper",
        data() {
            return {
                styleName: {
                    type: String,
                    default: 'wrapperStyle'
                }
            }
        },
        props: {
            marginTop: String,
            marginBottom: String,
            marginRight: String,
            marginLeft: String,
            margin: String,
            borderWidth: {
                type: String,
                default: '0'
            },
            borderColor: {
                type: String,
                default: '#fff'
            },
            borderStyle: {
                type: String,
                default: 'solid'
            }
        },
        watch: {
            marginTop: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'marginTop', val)
                },
                immediate: true
            },
            marginBottom: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'marginBottom', val)
                },
                immediate: true
            },
            marginLeft: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'marginLeft', val)
                },
                immediate: true
            },
            marginRight: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'marginRight', val)
                },
                immediate: true
            },
            margin: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'margin', val)
                },
                immediate: true
            },
            borderWidth: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'borderWidth', val)
                },
                immediate: true
            },
            borderColor: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'borderColor', val)
                },
                immediate: true
            },
            borderStyle: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'borderStyle', val)
                },
                immediate: true
            }
        }
    }
</script>

<style scoped>

</style>