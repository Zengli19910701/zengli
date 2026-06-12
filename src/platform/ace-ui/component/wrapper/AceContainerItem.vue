<template>

</template>

<script>
    export default {
        name: "AceContainerItem",
        data() {
            return {
                parentComponent: {},
                parentComponentName: '',
                styleName: 'containerItemStyle',
                paddingArr: ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight'],
                paddingWatch: false,
                bgColorWatch: false,
                fontSizeWatch: false,
                colorWatch: false,
                layoutWatch: false,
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
            paddingRight: String
        },
        watch: {
            color: {
                handler(val) {
                    if (this.colorWatch) {
                        val = val || this.parentComponent.itemColor
                        val ? this.$set(this[this.styleName], 'color', val) : this.$delete(this[this.styleName], 'color')
                    }
                },
                immediate: true
            },
            padding: {
                handler(val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                            val = val || this.parentComponent.itemPadding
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
                        if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                            val = val || this.parentComponent.itemPaddingTop
                            if (val && !this.padding && !this.parentComponent.itemPadding) {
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
                        if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                            val = val || this.parentComponent.itemPaddingBottom
                            if (val && !this.padding && !this.parentComponent.itemPadding) {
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
                        if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                            val = val || this.parentComponent.itemPaddingLeft
                            if (val && !this.padding && !this.parentComponent.itemPadding) {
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
                        if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                            val = val || this.parentComponent.itemPaddingRight
                            if (val && !this.padding && !this.parentComponent.itemPadding) {
                                this.$set(this[this.styleName], 'paddingRight', val)
                            } else {
                                this.$delete(this[this.styleName], 'paddingRight')
                            }
                        }
                    }
                },
                immediate: true
            },
            height: {
                handler(val) {
                    if (this.heightWatch) {
                        val = val || this.parentComponent.itemHeight
                        val ? this.$set(this[this.styleName], 'height', val) : this.$delete(this[this.styleName], 'height')
                    }
                }
                ,
                immediate: true
            },
            width: {
                handler(val) {
                    if (this.widthWatch) {
                        val = val || this.parentComponent.itemWidth
                        val ? this.$set(this[this.styleName], 'width', val) : this.$delete(this[this.styleName], 'width')
                    }
                },
                immediate: true
            }
            ,
            backgroundColor: {
                handler(val) {
                    if (this.bgColorWatch) {
                        val = val || this.parentComponent.itemBackgroundColor
                        val ? this.$set(this[this.styleName], 'backgroundColor', val) : this.$delete(this[this.styleName], 'backgroundColor')
                    }
                }
                ,
                immediate: true
            }
            ,
            fontSize: {
                handler(val) {
                    if (this.fontSizeWatch) {
                        val = val || this.parentComponent.itemFontSize
                        val ? this.$set(this[this.styleName], 'fontSize', val) : this.$delete(this[this.styleName], 'fontSize')
                    }
                },
                immediate: true
            },
            layout: {
                handler(val) {
                    if (this.layoutWatch) {
                        val = val || this.parentComponent.itemLayout
                        if (val == 'fit') {
                            this.$delete(this[this.styleName], 'padding')
                            this.paddingArr.forEach(item => {
                                this.$delete(this[this.styleName], item)
                            })
                        } else {
                            if (this.paddingWatch) {
                                let len = this.padding || this.parentComponent.itemPadding
                                if (len) {
                                    this.$set(this[this.styleName], 'padding', len)
                                } else {
                                    this.paddingArr.forEach(item => this.$set(this[this.styleName], item, this[item] ? this[item] : 0));
                                }
                            }
                        }
                    }
                },
                immediate: true
            }
        },
        created() {
            this.$watch(`${this.parentComponentName}.itemColor`, function (val) {
                if (this.colorWatch) {
                    val = this.color || val
                    val ? this.$set(this[this.styleName], 'color', val) : this.$delete(this[this.styleName], 'color', val)
                }
            }, {immediate: true})
            this.$watch(`${this.parentComponentName}.itemPadding`, function (val) {
                if (this.paddingWatch) {
                    if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                        val = this.padding || val
                        if (val) {
                            this.$set(this[this.styleName], 'padding', val);
                            this.paddingArr.forEach(item => this.$delete(this[this.styleName], item));
                        } else {
                            this.$delete(this[this.styleName], 'padding');
                            this.paddingArr.forEach(item => this.$set(this[this.styleName], item, this[item] ? this[item] : 0));
                        }
                    }
                }
            }, {immediate: true})
            this.$watch(`${this.parentComponentName}.itemPaddingTop`, function (val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                            val = this.paddingTop || val
                            if (val && !this.padding && !this.parentComponent.itemPadding) {
                                this.$set(this[this.styleName], 'paddingTop', val)
                            } else {
                                this.$delete(this[this.styleName], 'paddingTop')
                            }
                        }
                    }
                }, {immediate: true}
            )
            this.$watch(`${this.parentComponentName}.itemPaddingBottom`, function (val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                            val = this.paddingBottom || val
                            if (val && !this.padding && !this.parentComponent.itemPadding) {
                                this.$set(this[this.styleName], 'paddingBottom', val)
                            } else {
                                this.$delete(this[this.styleName], 'paddingBottom')
                            }
                        }
                    }
                }, {immediate: true}
            )
            this.$watch(`${this.parentComponentName}.itemPaddingLeft`, function (val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                            val = this.paddingLeft || val
                            if (val && !this.padding && !this.parentComponent.itemPadding) {
                                this.$set(this[this.styleName], 'paddingLeft', val)
                            } else {
                                this.$delete(this[this.styleName], 'paddingLeft')
                            }
                        }
                    }
                }, {immediate: true}
            )
            this.$watch(`${this.parentComponentName}.itemPaddingRight`, function (val) {
                    if (this.paddingWatch) {
                        if (this.layout != 'fit' && this.parentComponent.itemLayout != 'fit') {
                            val = this.paddingRight || val
                            if (val && !this.padding && !this.parentComponent.itemPadding) {
                                this.$set(this[this.styleName], 'paddingRight', val)
                            } else {
                                this.$delete(this[this.styleName], 'paddingRight')
                            }
                        }
                    }
                }, {immediate: true}
            )
            this.$watch(`${this.parentComponentName}.itemHeight`, function (val) {
                    if (this.heightWatch) {
                        val = this.height || val
                        val ? this.$set(this[this.styleName], 'height', val) : this.$delete(this[this.styleName], 'height')
                    }
                }, {immediate: true}
            )
            this.$watch(`${this.parentComponentName}.itemWidth`, function (val) {
                    if (this.widthWatch) {
                        val = this.width || val
                        val ? this.$set(this[this.styleName], 'width', val) : this.$delete(this[this.styleName], 'width')
                    }
                }, {immediate: true}
            )
            this.$watch(`${this.parentComponentName}.itemBackgroundColor`, function (val) {
                    if (this.bgColorWatch) {
                        val = this.backgroundColor || val
                        val ? this.$set(this[this.styleName], 'backgroundColor', val) : this.$delete(this[this.styleName], 'backgroundColor')
                    }
                }, {immediate: true}
            )
            this.$watch(`${this.parentComponentName}.itemFontSize`, function (val) {
                    if (this.fontSizeWatch) {
                        val = this.width || val
                        val ? this.$set(this[this.styleName], 'fontSize', val) : this.$delete(this[this.styleName], 'fontSize')
                    }
                }, {immediate: true}
            )
            this.$watch(`${this.parentComponentName}.itemLayout`, function (val) {
                    if (this.layoutWatch) {
                        val = this.layout || val
                        val = val || this.parentComponent.itemLayout
                        if (val == 'fit') {
                            this.$delete(this[this.styleName], 'padding')
                            this.paddingArr.forEach(item => {
                                this.$delete(this[this.styleName], item)
                            })
                        } else {
                            if (this.paddingWatch) {
                                let len = this.padding || this.parentComponent.itemPadding
                                if (len) {
                                    this.$set(this[this.styleName], 'padding', len)
                                } else {
                                    this.paddingArr.forEach(item => this.$set(this[this.styleName], item, this[item] ? this[item] : 0));
                                }
                            }
                        }
                    }
                }, {immediate: true}
            )
        }
    }
</script>

<style scoped>

</style>