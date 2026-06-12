<template>

</template>

<script>
    export default {
        name: "AceContainer",
        data() {
            return {
                styleName: "containerStyle",
                marginArr: ['marginTop', 'marginBottom', 'marginLeft', 'marginRight'],
                paddingArr: ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight'],
                borderArr: ['border-width', 'border-style', 'border-color'],
                marginWatch: false,
                paddingWatch: false,
                bgColorWatch: false,
                fontSizeWatch: false,
                colorWatch: false,
                layoutWatch: false,
                borderWatch: false,
                widthWatch: false,
                heightWatch: false
            }
        },
        props: {
            color: String,
            layout: String,
            height: {
                type: String,
                default: '100%'
            },
            width: {
                type: String,
                default: '100%'
            },
            backgroundColor: String,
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
            borderColor: String,
            borderStyle: {
                type: String,
                default: 'solid'
            },
            border: String
        },
        watch: {
            color: {
                handler(val) {
                    this.colorWatch && val ? this.$set(this[this.styleName], 'color', val) : this.$delete(this[this.styleName], 'color')
                },
                immediate: true
            },
            marginTop: {
                handler(val) {
                    this.marginWatch && (val && !this.margin) ? this.$set(this[this.styleName], 'marginTop', val) : this.$delete(this[this.styleName], 'marginTop')
                },
                immediate: true
            },
            marginBottom: {
                handler(val) {
                    this.marginWatch && (val && !this.margin) ? this.$set(this[this.styleName], 'marginBottom', val) : this.$delete(this[this.styleName], 'marginBottom')
                },
                immediate: true
            },
            marginLeft: {
                handler(val) {
                    this.marginWatch && (val && !this.margin) ? this.$set(this[this.styleName], 'marginLeft', val) : this.$delete(this[this.styleName], 'marginLeft')
                },
                immediate: true
            },
            marginRight: {
                handler(val) {
                    this.marginWatch && (val && !this.margin) ? this.$set(this[this.styleName], 'marginRight', val) : this.$delete(this[this.styleName], 'marginRight')
                },
                immediate: true
            },
            margin: {
                handler(val) {
                    if (this.marginWatch) {
                        if (val) {
                            this.$set(this[this.styleName], 'margin', val);
                            this.marginArr.forEach(item => this.$delete(this[this.styleName], item));
                        } else {
                            this.$delete(this[this.styleName], 'margin');
                            this.marginArr.forEach(item => this.$set(this[this.styleName], item, this[item] ? this[item] : 0));
                        }
                    }
                },
                immediate: true
            },
            layout: {
                handler(val) {
                    if (this.layoutWatch) {
                        if (val == 'fit') {
                            this.$delete(this[this.styleName], 'padding')
                            this.paddingArr.forEach(item => this.$delete(this[this.styleName], item))
                        } else {
                            if (!this.padding) {
                                this.paddingArr.forEach(item => this.$set(this[this.styleName], item, this[item] ? this[item] : 0))
                            } else {
                                this.$set(this[this.styleName], 'padding', this.padding)
                            }
                        }
                    }
                },
                immediate: true
            },
            height: {
                handler(val) {
                    this.heightWatch && val ? this.$set(this[this.styleName], 'height', val) : this.$delete(this[this.styleName], 'height')
                },
                immediate: true
            },
            width: {
                handler(val) {
                    this.widthWatch && val ? this.$set(this[this.styleName], 'width', val) : this.$delete(this[this.styleName], 'width')
                },
                immediate: true
            },
            backgroundColor: {
                handler(val) {
                    this.bgColorWatch && val ? this.$set(this[this.styleName], 'backgroundColor', val) : this.$delete(this[this.styleName], 'backgroundColor')
                },
                immediate: true
            },
            fontSize: {
                handler(val) {
                    this.fontSizeWatch && val ? this.$set(this[this.styleName], 'fontSize', val) : this.$delete(this[this.styleName], 'fontSize')
                },
                immediate: true
            },
            padding: {
                handler(val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit') {
                            if (val) {
                                this.$set(this[this.styleName], 'padding', val);
                                this.paddingArr.forEach(item => this.$delete(this[this.styleName], item));
                            } else {
                                this.$delete(this[this.styleName], 'padding');
                                this.paddingArr.forEach(item => this.$set(this[this.styleName], item, this[item] ? this[item] : 0));
                            }
                        }
                    }
                },
                immediate: true
            },
            paddingTop: {
                handler(val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit') {
                            if (val && !this.padding) {
                                this.$set(this[this.styleName], 'paddingTop', val)
                            } else {
                                this.$delete(this[this.styleName], 'paddingTop')
                            }
                        }
                    }
                },
                immediate: true
            },
            paddingBottom: {
                handler(val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit') {
                            if (val && !this.padding) {
                                this.$set(this[this.styleName], 'paddingBottom', val)
                            } else {
                                this.$delete(this[this.styleName], 'paddingBottom')
                            }
                        }
                    }
                },
                immediate: true
            },
            paddingLeft: {
                handler(val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit') {
                            if (val && !this.padding) {
                                this.$set(this[this.styleName], 'paddingLeft', val)
                            } else {
                                this.$delete(this[this.styleName], 'paddingLeft')
                            }
                        }
                    }
                },
                immediate: true
            },
            paddingRight: {
                handler(val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit') {
                            if (val && !this.padding) {
                                this.$set(this[this.styleName], 'paddingRight', val)
                            } else {
                                this.$delete(this[this.styleName], 'paddingRight')
                            }
                        }
                    }
                },
                immediate: true
            },
            border: {
                handler(val) {
                    if (this.borderWatch) {
                        if (val) {
                            this.borderArr.forEach(item => this.$delete(this[this.styleName], item));
                            this.$set(this[this.styleName], 'border', val);
                        } else {
                            this.$delete(this[this.styleName], 'border');
                            this.borderArr.forEach(item => this.$set(this[this.styleName], item, this[item] ? this[item] : 0));
                        }
                    }
                },
                immediate: true
            },
            borderWidth: {
                handler(val) {
                    if(this.borderWatch){
                        if (val && !this.border) {
                            this.$set(this[this.styleName], 'borderWidth', val)
                        } else {
                            this.$delete(this[this.styleName], 'borderWidth')
                        }
                    }
                },
                immediate: true
            },
            borderColor: {
                handler(val) {
                    if(this.borderWatch){
                        if (val && !this.border) {
                            this.$set(this[this.styleName], 'borderColor', val)
                        } else {
                            this.$delete(this[this.styleName], 'borderColor')
                        }
                    }
                },
                immediate: true
            },
            borderStyle: {
                handler(val) {
                    if(this.borderWatch){
                        if (val && !this.border) {
                            this.$set(this[this.styleName], 'borderStyle', val)
                        } else {
                            this.$delete(this[this.styleName], 'borderStyle')
                        }
                    }
                },
                immediate: true
            }
        }
    }
</script>