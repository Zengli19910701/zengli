<template>
    <div :style="toolBarItemStyle" class="bar_item">
        <slot></slot>
    </div>
</template>

<script>

    export default {
        name: "AceToolBarItem",
        inject: ['aceToolbar'],
        data() {
            return {
                toolBarItemStyle: {'flex-shrink': 0}
            }
        },
        watch: {
            'aceToolbar.gutter': {
                handler(val) {
                    if (val || val == 0) {
                        // if (this.aceToolbar.direction == 'horizontal') {
                        this.toolBarItemStyle.paddingTop = 0
                        this.toolBarItemStyle.paddingBottom = 0
                        this.toolBarItemStyle.paddingLeft = `${val / 2}px`
                        this.toolBarItemStyle.paddingRight = `${val / 2}px`
                        // } else if (this.aceToolbar.direction == 'vertical') {
                        //     this.toolBarItemStyle.paddingLeft = 0
                        //     this.toolBarItemStyle.paddingRight = 0
                        //     this.toolBarItemStyle.paddingTop = `${val / 2}px`
                        //     this.toolBarItemStyle.paddingBottom = `${val / 2}px`
                        // }
                    }
                },
                immediate: true
            },
            'aceToolbar.direction': {
                handler() {
                    let gutter = this.aceToolbar.gutter
                    if (gutter) {
                        // if (this.aceToolbar.direction == 'horizontal') {
                        this.toolBarItemStyle.paddingTop = 0
                        this.toolBarItemStyle.paddingBottom = 0
                        this.toolBarItemStyle.paddingLeft = `${gutter / 2}px`
                        this.toolBarItemStyle.paddingRight = `${gutter / 2}px`
                        // } else if (this.aceToolbar.direction == 'vertical') {
                        //     this.toolBarItemStyle.paddingLeft = 0
                        //     this.toolBarItemStyle.paddingRight = 0
                        //     this.toolBarItemStyle.paddingTop = `${gutter / 2}px`
                        //     this.toolBarItemStyle.paddingBottom = `${gutter / 2}px`
                        // }
                    }
                },
                immediate: true
            }
        }
    }
</script>

<style scoped>
    .bar_item {
        text-align: center;
        margin: 0;
        padding: 0;
        display: inline-block;
    }
</style>