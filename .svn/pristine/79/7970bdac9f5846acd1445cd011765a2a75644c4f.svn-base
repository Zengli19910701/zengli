<script>
    import AceTabNav from './AceTabNav';
    import AceContainer from "../../component/wrapper/AceContainer";

    export default {
        name: 'ElTabs',
        components: {
            AceTabNav
        },
        mixins: [AceContainer],
        props: {
            // 风格类型
            type: String,
            activeName: String,
            // 标签是否可以关闭
            closable: Boolean,
            // 标签是否可以添加
            addable: Boolean,
            // 选项卡的name
            value: {},
            // 标签是否可以同时增加和关闭
            editable: Boolean,
            // 选项卡所在位置
            tabPosition: {
                type: String,
                default: 'top'
            },
            // 切换标签前的钩子
            beforeLeave: Function,
            stretch: Boolean,
            headerBackgroundColor: String,
            headerBackgroundImage: String,
            headerAxialLength: String,
            headerNotAxialLength: String,
            headerMargin: String,
            navPadding: String,
            navPaddingTop: String,
            navPaddingBottom: String,
            navPaddingLeft: String,
            navPaddingRight: String,
            itemHeight: String,
            itemLineHeight: String,
            itemFontSize: String,
            itemColor: String,
            itemActiveColor: String,
            itemPadding: String,
            itemPaddingTop: String,
            itemPaddingBottom: String,
            itemPaddingLeft: String,
            itemPaddingRight: String,
            barBackgroundColor: String,
            barBackgroundImage: String,
            contentWidth: String,
            contentMinWidth: String,
            contentMaxWidth: String,
            contentHeight: String,
            contentMinHeight: String,
            contentMaxHeight: String,
            contentPadding: String,
            contentPaddingTop: String,
            contentPaddingBottom: String,
            contentPaddingLeft: String,
            contentPaddingRight: String,
            contentMargin: String,
            contentMarginTop: String,
            contentMarginBottom: String,
            contentMarginLeft: String,
            contentMarginRight: String,
            contentBackgroundColor: String,
            contentBackgroundImage: String,
            contentFontSize: String,
            contentFontColor: String,
            contentTextAlign: String,
        },

        provide() {
            return {
                rootTabs: this
            };
        },

        data() {
            return {
                currentName: this.value || this.activeName,
                panes: [],
                tabsStyle: {},
                contentStyle: {},
                headerStyle: {},
                navStyle: {},
                styleName: 'tabsStyle',
                marginWatch: true,
                paddingWatch: true,
                bgColorWatch: true,
                layoutWatch: true,
                borderWatch: true,
                widthWatch: true,
                heightWatch: true
            };
        },

        methods: {
            calcPaneInstances(isForceUpdate = false) {
                if (this.$slots.default) {
                    const paneSlots = this.$slots.default.filter(vnode => vnode.tag &&
                        vnode.componentOptions && vnode.componentOptions.Ctor.options.name === 'ElTabPane');
                    // update indeed
                    const panes = paneSlots.map(({componentInstance}) => componentInstance);
                    const panesChanged = !(panes.length === this.panes.length && panes.every((pane, index) => pane === this.panes[index]));
                    if (isForceUpdate || panesChanged) {
                        // 存储每个ElTabPane
                        this.panes = panes;
                    }
                } else if (this.panes.length !== 0) {
                    this.panes = [];
                }
            },
            handleTabClick(tab, tabName, event) {
                if (tab.disabled) return;
                this.setCurrentName(tabName);
                this.$emit('tab-click', tab, event);
            },
            handleTabRemove(pane, ev) {
                if (pane.disabled) return;
                ev.stopPropagation();
                this.$emit('edit', pane.name, 'remove');
                this.$emit('tab-remove', pane.name);
            },
            handleTabAdd() {
                this.$emit('edit', null, 'add');
                this.$emit('tab-add');
            },
            setCurrentName(value) {
                const changeCurrentName = () => {
                    this.currentName = value;
                    this.$emit('input', value);
                };
                if (this.currentName !== value && this.beforeLeave) {
                    const before = this.beforeLeave(value, this.currentName);
                    if (before && before.then) {
                        before
                            .then(() => {
                                changeCurrentName();
                                this.$refs.nav && this.$refs.nav.removeFocus();
                            }, () => {
                                // https://github.com/ElemeFE/element/pull/14816
                                // ignore promise rejection in `before-leave` hook
                            });
                    } else if (before !== false) {
                        changeCurrentName();
                    }
                } else {
                    changeCurrentName();
                }
            }
        },
        render(h) {
            let {
                type,
                handleTabClick,
                handleTabRemove,
                handleTabAdd,
                currentName,
                panes,
                editable,
                addable,
                tabPosition,
                stretch,
                // headerBackgroundColor
            } = this;

            const newButton = editable || addable
                ? (
                    <span
                        class="el-tabs__new-tab"
                        on-click={handleTabAdd}
                        tabindex="0"
                        on-keydown={(ev) => {
                            if (ev.keyCode === 13) {
                                handleTabAdd();
                            }
                        }}
                    >
            <i class="el-icon-plus"></i>
          </span>
                )
                : null;

            const navData = {
                props: {
                    currentName,
                    onTabClick: handleTabClick,
                    onTabRemove: handleTabRemove,
                    editable,
                    type,
                    panes,
                    stretch
                    // headerBackgroundColor
                },
                style: this.itemStyle,
                ref: 'nav'
            };
            const header = (
                <div class={['el-tabs__header', `is-${tabPosition}`]} style={this.headerStyle}>
                    {newButton}
                    <ace-tab-nav {...navData} style={this.navStyle}></ace-tab-nav>
                </div>
            );
            const panels = (
                <div class="el-tabs__content" style={this.contentStyle}>
                    {this.$slots.default}
                </div>
            );

            return (
                <div class={{
                    'el-tabs': true,
                    'el-tabs--card': type === 'card',
                    [`el-tabs--${tabPosition}`]: true,
                    'el-tabs--border-card': type === 'border-card'
                }} style={this.tabsStyle}>
                    {tabPosition !== 'bottom' ? [header, panels] : [panels, header]}
                </div>
            );
        },

        created() {
            if (!this.currentName) {
                this.setCurrentName('0');
            }
            this.headerStyle.backgroundColor = this.headerBackgroundColor
            this.headerStyle.backgroundImage = this.headerBackgroundImage
            if ((this.tabPosition == "left") || (this.tabPosition == "right")) {
                this.headerStyle.width = this.headerAxialLength
                this.headerStyle.height = this.headerNotAxialLength
            } else if ((this.tabPosition == "top") || (this.tabPosition == "bottom")) {
                this.headerStyle.width = this.headerNotAxialLength
                this.headerStyle.height = this.headerAxialLength
            }
            switch (this.tabPosition) {
                case "left":
                    this.headerStyle.marginRight = this.headerMargin;
                    break;
                case "right":
                    this.headerStyle.marginLeft = this.headerMargin;
                    break;
                case "top":
                    this.headerStyle.marginBottom = this.headerMargin;
                    break;
                default:
                    this.headerStyle.margintTop = this.headerMargin;
                    break;
            }
            if (this.navPadding == undefined) {
                this.navStyle.paddingTop = this.navPaddingTop;
                this.navStyle.paddingBottom = this.navPaddingBottom;
                this.navStyle.paddingLeft = this.navPaddingLeft;
                this.navStyle.paddingRight = this.navPaddingRight;
            } else {
                this.navStyle.padding = this.navPadding
            }

            this.contentStyle.overflow = "auto"
            this.contentStyle.width = this.contentWidth
            this.contentStyle.minWidth = this.contentMinWidth
            this.contentStyle.maxWidth = this.contentMaxWidth
            this.contentStyle.height = this.contentHeight
            this.contentStyle.minHeight = this.contentMinHeight
            this.contentStyle.maxHeight = this.contentMaxHeight
            if (this.contentPadding == undefined) {
                this.contentStyle.paddingTop = this.contentPaddingTop;
                this.contentStyle.paddingBottom = this.contentPaddingBottom;
                this.contentStyle.paddingLeft = this.contentPaddingLeft;
                this.contentStyle.paddingRight = this.contentPaddingRight;
            } else {
                this.contentStyle.padding = this.contentPadding
            }
            if (this.contentMargin == undefined) {
                this.contentStyle.marginTop = this.contentMarginTop;
                this.contentStyle.marginBottom = this.contentMarginBottom;
                this.contentStyle.marginLeft = this.contentMarginLeft;
                this.contentStyle.marginRight = this.contentMarginRight;
            } else {
                this.contentStyle.margin = this.contentMargin
            }
            this.contentStyle.backgroundColor = this.contentBackgroundColor
            this.contentStyle.backgroundImage = this.contentBackgroundImage;
            this.contentStyle.fontSize = this.contentFontSize
            this.contentStyle.color = this.contentFontColor
            this.contentStyle.textAlign = this.contentTextAlign

            this.$on('tab-nav-update', this.calcPaneInstances.bind(null, true));
        },

        watch: {
            activeName(value) {
                this.setCurrentName(value);
            },
            value(value) {
                this.setCurrentName(value);
            },
            currentName(value) {
                if (this.$refs.nav) {
                    this.$nextTick(() => {
                        this.$refs.nav.$nextTick(_ => {
                            this.$refs.nav.scrollToActiveTab();
                        });
                    });
                }
            },
            headerBackgroundColor() {
                this.headerStyle.backgroundColor = this.headerBackgroundColor
            },
            headerBackgroundImage() {
                this.headerStyle.backgroundImage = this.headerBackgroundImage
            },
            headerAxialLength() {
                if ((this.tabPosition == "left") || (this.tabPosition == "right")) {
                    this.headerStyle.width = this.headerAxialLength
                    this.headerStyle.height = this.headerNotAxialLength
                } else if ((this.tabPosition == "top") || (this.tabPosition == "bottom")) {
                    this.headerStyle.width = this.headerNotAxialLength
                    this.headerStyle.height = this.headerAxialLength
                }
            },
            headerNotAxialLength() {
                if ((this.tabPosition == "left") || (this.tabPosition == "right")) {
                    this.headerStyle.width = this.headerAxialLength
                    this.headerStyle.height = this.headerNotAxialLength
                } else if ((this.tabPosition == "top") || (this.tabPosition == "bottom")) {
                    this.headerStyle.width = this.headerNotAxialLength
                    this.headerStyle.height = this.headerAxialLength
                }
            },
            headerMargin() {
                switch (this.tabPosition) {
                    case "left":
                        this.headerStyle.marginRight = this.headerMargin;
                        break;
                    case "right":
                        this.headerStyle.marginLeft = this.headerMargin;
                        break;
                    case "top":
                        this.headerStyle.marginBottom = this.headerMargin;
                        break;
                    default:
                        this.headerStyle.margintTop = this.headerMargin;
                        break;
                }
            },
            navPadding() {
                if (this.navPadding == undefined) {
                    this.navStyle.paddingTop = this.navPaddingTop;
                    this.navStyle.paddingBottom = this.navPaddingBottom;
                    this.navStyle.paddingLeft = this.navPaddingLeft;
                    this.navStyle.paddingRight = this.navPaddingRight;
                } else {
                    this.navStyle.padding = this.navPadding
                }
            },
            navPaddingTop() {
                if (this.navPadding == undefined) {
                    this.navStyle.paddingTop = this.navPaddingTop;
                    this.navStyle.paddingBottom = this.navPaddingBottom;
                    this.navStyle.paddingLeft = this.navPaddingLeft;
                    this.navStyle.paddingRight = this.navPaddingRight;
                } else {
                    this.navStyle.padding = this.navPadding
                }
            },
            navPaddingBottom() {
                if (this.navPadding == undefined) {
                    this.navStyle.paddingTop = this.navPaddingTop;
                    this.navStyle.paddingBottom = this.navPaddingBottom;
                    this.navStyle.paddingLeft = this.navPaddingLeft;
                    this.navStyle.paddingRight = this.navPaddingRight;
                } else {
                    this.navStyle.padding = this.navPadding
                }
            },
            navPaddingLeft() {
                if (this.navPadding == undefined) {
                    this.navStyle.paddingTop = this.navPaddingTop;
                    this.navStyle.paddingBottom = this.navPaddingBottom;
                    this.navStyle.paddingLeft = this.navPaddingLeft;
                    this.navStyle.paddingRight = this.navPaddingRight;
                } else {
                    this.navStyle.padding = this.navPadding
                }
            },
            navPaddingRight() {
                if (this.navPadding == undefined) {
                    this.navStyle.paddingTop = this.navPaddingTop;
                    this.navStyle.paddingBottom = this.navPaddingBottom;
                    this.navStyle.paddingLeft = this.navPaddingLeft;
                    this.navStyle.paddingRight = this.navPaddingRight;
                } else {
                    this.navStyle.padding = this.navPadding
                }
            },
            contentWidth() {
                this.contentStyle.width = this.contentWidth
            },
            contentMinWidth() {
                this.contentStyle.minWidth = this.contentMinWidth
            },
            contentMaxWidth() {
                this.contentStyle.maxWidth = this.contentMaxWidth
            },
            contentHeight() {
                this.contentStyle.height = this.contentHeight
            },
            contentMinHeight() {
                this.contentStyle.minHeight = this.contentMinHeight
            },
            contentMaxHeight() {
                this.contentStyle.maxHeight = this.contentMaxHeight
            },
            contentPadding() {
                if (this.contentPadding == undefined) {
                    this.contentStyle.paddingTop = this.contentPaddingTop;
                    this.contentStyle.paddingBottom = this.contentPaddingBottom;
                    this.contentStyle.paddingLeft = this.contentPaddingLeft;
                    this.contentStyle.paddingRight = this.contentPaddingRight;
                } else {
                    this.contentStyle.padding = this.contentPadding
                }
            },
            contentPaddingTop() {
                if (this.contentPadding == undefined) {
                    this.contentStyle.paddingTop = this.contentPaddingTop;
                    this.contentStyle.paddingBottom = this.contentPaddingBottom;
                    this.contentStyle.paddingLeft = this.contentPaddingLeft;
                    this.contentStyle.paddingRight = this.contentPaddingRight;
                } else {
                    this.contentStyle.padding = this.contentPadding
                }
            },
            contentPaddingBottom() {
                if (this.contentPadding == undefined) {
                    this.contentStyle.paddingTop = this.contentPaddingTop;
                    this.contentStyle.paddingBottom = this.contentPaddingBottom;
                    this.contentStyle.paddingLeft = this.contentPaddingLeft;
                    this.contentStyle.paddingRight = this.contentPaddingRight;
                } else {
                    this.contentStyle.padding = this.contentPadding
                }
            },
            contentPaddingLeft() {
                if (this.contentPadding == undefined) {
                    this.contentStyle.paddingTop = this.contentPaddingTop;
                    this.contentStyle.paddingBottom = this.contentPaddingBottom;
                    this.contentStyle.paddingLeft = this.contentPaddingLeft;
                    this.contentStyle.paddingRight = this.contentPaddingRight;
                } else {
                    this.contentStyle.padding = this.contentPadding
                }
            },
            contentPaddingRight() {
                if (this.contentPadding == undefined) {
                    this.contentStyle.paddingTop = this.contentPaddingTop;
                    this.contentStyle.paddingBottom = this.contentPaddingBottom;
                    this.contentStyle.paddingLeft = this.contentPaddingLeft;
                    this.contentStyle.paddingRight = this.contentPaddingRight;
                } else {
                    this.contentStyle.padding = this.contentPadding
                }
            },
            contentMargin() {
                if (this.contentMargin == undefined) {
                    this.contentStyle.marginTop = this.contentMarginTop;
                    this.contentStyle.marginBottom = this.contentMarginBottom;
                    this.contentStyle.marginLeft = this.contentMarginLeft;
                    this.contentStyle.marginRight = this.contentMarginRight;
                } else {
                    this.contentStyle.margin = this.contentMargin
                }
            },
            contentMarginTop() {
                if (this.contentMargin == undefined) {
                    this.contentStyle.marginTop = this.contentMarginTop;
                    this.contentStyle.marginBottom = this.contentMarginBottom;
                    this.contentStyle.marginLeft = this.contentMarginLeft;
                    this.contentStyle.marginRight = this.contentMarginRight;
                } else {
                    this.contentStyle.margin = this.contentMargin
                }
            },
            contentMarginBottom() {
                if (this.contentMargin == undefined) {
                    this.contentStyle.marginTop = this.contentMarginTop;
                    this.contentStyle.marginBottom = this.contentMarginBottom;
                    this.contentStyle.marginLeft = this.contentMarginLeft;
                    this.contentStyle.marginRight = this.contentMarginRight;
                } else {
                    this.contentStyle.margin = this.contentMargin
                }
            },
            contentMarginLeft() {
                if (this.contentMargin == undefined) {
                    this.contentStyle.marginTop = this.contentMarginTop;
                    this.contentStyle.marginBottom = this.contentMarginBottom;
                    this.contentStyle.marginLeft = this.contentMarginLeft;
                    this.contentStyle.marginRight = this.contentMarginRight;
                } else {
                    this.contentStyle.margin = this.contentMargin
                }
            },
            contentMarginRight() {
                if (this.contentMargin == undefined) {
                    this.contentStyle.marginTop = this.contentMarginTop;
                    this.contentStyle.marginBottom = this.contentMarginBottom;
                    this.contentStyle.marginLeft = this.contentMarginLeft;
                    this.contentStyle.marginRight = this.contentMarginRight;
                } else {
                    this.contentStyle.margin = this.contentMargin
                }
            },
            contentBackgroundColor() {
                this.contentStyle.backgroundColor = this.contentBackgroundColor
            },
            contentBackgroundImage() {
                this.contentStyle.backgroundImage = this.contentBackgroundImage
            },
            contentFontSize() {
                this.contentStyle.fontSize = this.contentFontSize
            },
            contentFontColor() {
                this.contentStyle.color = this.contentFontColor
            },
            contentTextAlign() {
                this.contentStyle.textAlign = this.contentTextAlign
            },
        },

        mounted() {
            this.calcPaneInstances();
        },

        updated() {
            this.calcPaneInstances();
        }
    };
</script>
