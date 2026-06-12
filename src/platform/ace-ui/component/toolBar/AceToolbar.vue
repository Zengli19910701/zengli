<template>
    <div class="toolbar-wrapper" :style="toolbarStyle">
        <slot></slot>
    </div>
</template>

<script>
    import AceContainer from "../wrapper/AceContainer";

    export default {
        name: "AceToolbar",
        mixins: [AceContainer],
        data() {
            return {
                styleName: 'toolbarStyle',
                toolbarStyle: {},
                marginWatch: true,
                paddingWatch: true,
                bgColorWatch: true,
                layoutWatch: true,
                borderWatch: true,
                // widthWatch: true,
                // heightWatch: true
            }
        },
        provide() {
            return {
                aceToolbar: this
            }
        },
        props: {
            // width: {
            //     type: String,
            //     default: 'fit-content'
            // },
            // height: {
            //     type: String,
            //     default: 'fit-content'
            // },
            align: {
                type: String,
                default: 'left'
            },
            // direction: String,
            gutter: Number
        },
        watch: {
            align: {
                handler(val) {
                    val ? '' : val = 'left';
                    // if (['top', 'bottom', 'left', 'right'].indexOf(val) != -1) {
                    switch (val) {
                        // case 'top':
                        case 'left': {
                            val && this.$set(this.toolbarStyle, 'justify-content', 'flex-start');
                            break;
                        }
                        // case 'bottom':
                        case 'right': {
                            val && this.$set(this.toolbarStyle, 'justify-content', 'flex-end');
                            break;
                        }
                        case 'center': {
                            val && this.$set(this.toolbarStyle, 'justify-content', 'center');
                            break;
                        }
                    }
                },
                // } else {
                //     console.error('align值必须为left/right/center中一个')
                // }
                // },
                immediate: true
            },
            direction: {
                handler(val) {
                    val ? '' : val = 'horizontal'
                    if (['horizontal', 'vertical'].indexOf(val) != -1) {
                        switch (val) {
                            case 'horizontal': {
                                val && this.$set(this.toolbarStyle, 'flex-direction', 'row');
                                break;
                            }
                            case 'vertical': {
                                val && this.$set(this.toolbarStyle, 'flex-direction', 'column');
                                break;
                            }
                        }
                    } else {
                        console.error('direction值必须为horizontal/vertical中一个')
                    }
                },
                immediate: true
            }
        }
    }
</script>

<style scoped>
    .toolbar-wrapper {
        display: flex;
        align-items: center;
        overflow: hidden;
        border-radius: 5px;
        border: 1px solid #333;
    }
</style>