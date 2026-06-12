<template>

</template>

<script>
    export default {
        name: "AceComponent",
        data() {
            return {
                styleName: "componentStyle"
            }
        },
        props: {
            backgroundColor: {
                type: String,
                default: '#fff'
            },
            fontSize: String,
            padding: String,
            paddingTop: String,
            paddingBottom: String,
            paddingLeft: String,
            paddingRight: String,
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
            backgroundColor: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'backgroundColor', val)
                },
                immediate: true
            },
            fontSize: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'fontSize', val)
                }
            },
            padding: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'padding', val)
                },
                immediate: true
            },
            paddingTop: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'paddingTop', val)
                },
                immediate: true
            },
            paddingBottom: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'paddingBottom', val)
                },
                immediate: true
            },
            paddingLeft: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'paddingLeft', val)
                },
                immediate: true
            },
            paddingRight: {
                handler(val) {
                    val && this.$set(this[this.styleName], 'paddingRight', val)
                },
                immediate: true
            },
            marginTop: {
                handler(val) {
                    if (val && !this.margin) {
                        this.$set(this[this.styleName], 'marginTop', val)
                    } else if (!this.margin) {
                        this.$set(this[this.styleName], 'marginTop', 0)
                    } else {
                        this.$set(this[this.styleName], 'marginTop', 0)
                    }
                },
                immediate: true
            },
            marginBottom: {
                handler(val) {
                    if (val && !this.margin) {
                        this.$set(this[this.styleName], 'marginBottom', val)
                    } else if (!this.margin) {
                        this.$set(this[this.styleName], 'marginBottom', 0)
                    } else {
                        this.$set(this[this.styleName], 'marginBottom', 0)
                    }
                },
                immediate: true
            },
            marginLeft: {
                handler(val) {
                    if (val && !this.margin) {
                        this.$set(this[this.styleName], 'marginLeft', val)
                    } else if (!this.margin) {
                        this.$set(this[this.styleName], 'marginLeft', 0)
                    } else {
                        this.$set(this[this.styleName], 'marginLeft', 0)
                    }
                },
                immediate: true
            },
            marginRight: {
                handler(val) {
                    if (val && !this.margin) {
                        this.$set(this[this.styleName], 'marginRight', val)
                    } else if (!this.margin) {
                        this.$set(this[this.styleName], 'marginRight', 0)
                    } else {
                        this.$set(this[this.styleName], 'marginRight', 0)
                    }
                },
                immediate: true
            },
            margin: {
                handler(val) {
                    if (val) {
                        this.$set(this[this.styleName], 'margin', val)
                    } else {
                        this.$set(this[this.styleName], 'margin', 0);
                        ['marginTop', 'marginBottom', 'marginLeft', 'marginRight'].forEach(item => this.$set(this[this.styleName], item, this[item] ? this[item] : 0))
                    }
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