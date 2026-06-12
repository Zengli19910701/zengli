<template>

</template>

<script>
    export default {
        name: "AceItemWrapper",
        watch: {
            data() {
                return {
                    itemStyleName: {
                        type: String,
                        default: 'itemWrapperStyle'
                    }
                }
            },
            props: {
                padding: String,
                paddingTop: String,
                paddingBottom: String,
                paddingLeft: String,
                paddingRight: String,
            },
            watch: {
                padding: {
                    handler(val) {
                        val && this.$set(this[this.itemStyleName], 'padding', val)
                    },
                    immediate: true
                },
                paddingTop: {
                    handler(val) {
                        val && this.$set(this[this.itemStyleName], 'paddingTop', val)
                    },
                    immediate: true
                },
                paddingBottom: {
                    handler(val) {
                        val && this.$set(this[this.itemStyleName], 'paddingBottom', val)
                    },
                    immediate: true
                },
                paddingLeft: {
                    handler(val) {
                        val && this.$set(this[this.itemStyleName], 'paddingLeft', val)
                    },
                    immediate: true
                },
                paddingRight: {
                    handler(val) {
                        val && this.$set(this[this.itemStyleName], 'paddingRight', val)
                    },
                    immediate: true
                }
            }
        }
    }
</script>

<style scoped>

</style>