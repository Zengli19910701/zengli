<template>
    <div :id="targetId">
    </div>
</template>

<script>
    import WebUploader from 'webuploader'
    import $ from 'jquery'
    import {getAppName} from "../../../utils";

    export default {
        name: "Uploader",
        components: {},
        props: {
            configurationKey: {
                type: String,
                default: function () {
                    return ''
                }
            },
            formId: {
                type: String,
                default: function () {
                    return ''
                }
            },
            allowUpload: {
                type: Boolean,
                default: function () {
                    return true
                }
            },
            allowDownload: {
                type: Boolean,
                default: function () {
                    return true
                }
            },
            allowDelete: {
                type: Boolean,
                default: function () {
                    return true
                }
            },
            maxSecretLevel: {
                type: Number,
                default: function () {
                    return 1
                }
            }
        },
        watch: {
            configurationKey: function () {
                this.load()
            },
            formId: function () {
                this.load()
            },
            allowUpload: function (val) {
                if (this.fileUploader != null) {
                    this.fileUploader.setAllowUpload(val);
                }
            },
            allowDelete: function (val) {
                if (this.fileUploader != null) {
                    this.fileUploader.setAllowDelete(val);
                }
            },
            allowDownload: function (val) {
                if (this.fileUploader != null) {
                    this.fileUploader.setAllowDownload(val);
                }
            },
            maxSecretLevel: function (val) {
                if (this.fileUploader != null) {
                    this.fileUploader.setMaxSecretLevel(val);
                }
            }
        },
        data() {
            return {
                targetId: this.$attrs.id === undefined ? this.getUuid() : this.$attrs.id,
                fileUploader: null,
                configuration: {}
            }
        },
        created() {
            this.$nextTick(function () {
                this.load();
            });
        },
        methods: {
            refresh() {
                this.load();
            },
            getUuid() {
                var s = [];
                var hexDigits = "0123456789abcdef";
                for (var i = 0; i < 36; i++) {
                    s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
                }
                s[14] = "4";  // bits 12-15 of the time_hi_and_version field to 0010
                s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1);  // bits 6-7 of the clock_seq_hi_and_reserved to 01
                s[8] = s[13] = s[18] = s[23] = "-";

                var uuid = s.join("");
                return uuid;
            },
            load() {
                window.ace = {
                    adornFileUploaderUrl: this.$http.adornFileUploaderUrl,
                };
                this.fileUploader = this.createFileUploader(this, {
                    allowUploadChanged: this.allowUploadChanged,
                    allowDeleteChanged: this.allowDeleteChanged,
                    allowDownloadChanged: this.allowDownloadChanged,
                    fileAdded: this.fileAdded,
                    fileDeleting: this.fileDeleting,
                    fileDeleteError: this.fileDeleteError,
                    fileDeleted: this.fileDeleted,
                    spaceAllocating: this.spaceAllocating,
                    spaceAllocated: this.spaceAllocated,
                    spaceAllocateError: this.spaceAllocateError,
                    uploadProgress: this.uploadProgress,
                    uploadComplete: this.uploadComplete,
                    uploadSuccess: this.uploadSuccess,
                    uploadError: this.uploadError,
                    uploadFinished: this.uploadFinished,
                    initError: this.initError,
                    initSuccess: this.initSuccess,
                    error: this.error
                });
            },
            allowUploadChanged(val) {
                this.$emit('allowUploadChanged', val);
            },
            allowDeleteChanged(val) {
                this.$emit('allowDeleteChanged', val);
            },
            allowDownloadChanged(val) {
                this.$emit('allowDownloadChanged', val);
            },
            fileAdded(file) {
                this.$emit('fileAdded', file);
            },
            fileDeleting(file) {
                this.$emit('fileDeleting', file);
            },
            fileDeleteError(file, code, msg) {
                this.$emit('fileDeleteError', file, code, msg);
            },
            fileDeleted(file) {
                this.$emit('fileDeleted', file);
            },
            spaceAllocating(file) {
                this.$emit('spaceAllocating', file);
            },
            spaceAllocated(file) {
                this.$emit('spaceAllocated', file);
            },
            spaceAllocateError(file, code, msg) {
                this.$emit('spaceAllocateError', file, code, msg);
            },
            uploadProgress(file, percentage) {
                this.$emit('uploadProgress', file, percentage);
            },
            uploadComplete(file) {
                this.$emit('uploadComplete', file);
            },
            uploadSuccess(file, response) {
                this.$emit('uploadSuccess', file, response);
            },
            uploadError(file, reason) {
                this.$emit('uploadError', file, reason);
            },
            uploadFinished() {
                this.$emit('uploadFinished');
            },
            initError(code, msg) {
                this.$emit('initError', code, msg);
            },
            initSuccess(webUploader, files, secretLevels, configuration) {
                this.$emit('initSuccess', webUploader, files, secretLevels, configuration);
            },
            error(type) {
                var reason;
                switch (type) {
                    case 'Q_EXCEED_NUM_LIMIT':
                        reason = '文件个数超过最大限制';
                        break;
                    case 'Q_EXCEED_SINGLE_SIZE_LIMIT':
                        reason = '单个文件大小超过最大限制';
                        break;
                    case 'Q_EXCEED_SIZE_LIMIT':
                        reason = '文件大小超过最大限制';
                        break;
                    case 'Q_TYPE_DENIED':
                        reason = '文件类型不支持';
                        break;
                    case 'NO_FILES':
                        reason = '没有文件可供下载';
                        break;
                    default:
                        reason = '未知';
                        break;
                }
                this.$emit('error', type, reason);
            },
            createFileUploader(parent, events) {
                var fileUploader = {
                    parent: parent,
                    getUuid: function () {
                        var s = [];
                        var hexDigits = "0123456789abcdef";
                        for (var i = 0; i < 36; i++) {
                            s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
                        }
                        s[14] = "4";  // bits 12-15 of the time_hi_and_version field to 0010
                        s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1);  // bits 6-7 of the clock_seq_hi_and_reserved to 01
                        s[8] = s[13] = s[18] = s[23] = "-";

                        var uuid = s.join("");
                        return uuid;
                    },
                    events: events ? {
                        allowUploadChanged: events.allowUploadChanged,
                        allowDeleteChanged: events.allowDeleteChanged,
                        allowDownloadChanged: events.allowDownloadChanged,
                        fileAdded: events.fileAdded,
                        fileDeleting: events.fileDeleting,
                        fileDeleteError: events.fileDeleteError,
                        fileDeleted: events.fileDeleted,
                        spaceAllocating: events.spaceAllocating,
                        spaceAllocated: events.spaceAllocated,
                        spaceAllocateError: events.spaceAllocateError,
                        uploadProgress: events.uploadProgress,
                        uploadComplete: events.uploadComplete,
                        uploadSuccess: events.uploadSuccess,
                        uploadError: events.uploadError,
                        uploadFinished: events.uploadFinished,
                        initError: events.initError,
                        initSuccess: events.initSuccess,
                        error: events.error
                    } : {},
                    initWebUploader: function () {
                        var fu = this;
                        if (fu.webUploaderInitializing) {
                            fu.onWebUploaderInitialized(fu.doInitWebUploader);
                        } else {
                            fu.doInitWebUploader();
                        }
                    },
                    doInitWebUploader: function () {
                        var fu = this;
                        fu.webUploaderInitializing = true;
                        var option = {
                            // {Selector} [可选] [默认值：undefined] 指定Drag And Drop拖拽的容器，如果不指定，则不启动。
                            dnd: undefined,
                            // {Selector} [可选] [默认值：false] 是否禁掉整个页面的拖拽功能，如果不禁用，图片拖进来的时候会默认被浏览器打开。
                            disableGlobalDnd: false,
                            // 选择文件的按钮。可选。
                            // 内部根据当前运行是创建，可能是input元素，也可能是flash.
                            pick: {
                                id: "#" + fu.pickerId
                            },
                            // {Boolean} [可选] [默认值：false] 设置为 true 后，不需要手动调用上传，有文件选择即开始上传。
                            auto: true,
                            // {Boolean} [可选] [默认值：false] 是否允许在文件传输时提前把下一个文件准备好。 对于一个文件的准备工作比较耗时，比如图片压缩，md5序列化。 如果能提前在当前文件传输期处理，可以节省总体耗时。
                            prepareNextFile: false,
                            // {Boolean} [可选] [默认值：false] 是否要分片处理大文件上传。
                            chunked: true,
                            //  {Boolean} [可选] [默认值：5242880] 如果要分片，分多大一片？ 默认大小为5M.
                            chunkSize: fu.configuration.chunkSize,
                            // {Boolean} [可选] [默认值：2] 如果某个分片由于网络问题出错，允许自动重传多少次？
                            chunkRetry: 3,
                            // {Object} [可选] [默认值：{}] 文件上传请求的参数表，每次发送都会发送此对象中的参数。
                            formData: {
                                configurationKey: fu.parent.configurationKey,
                                appName: getAppName()
                            },
                            // swf文件路径
                            swf: 'webuploader/Uploader.swf',
                            // 文件接收服务端。
                            server: window.ace.adornFileUploaderUrl('fileUpload/upload')
                        }
                        // {Arroy} [可选] [默认值：null] 指定接受哪些类型的文件。 由于目前还有ext转mimeType表，所以这里需要分开指定。
                        if (fu.configuration.accept !== undefined) {
                            var acceptArr = fu.configuration.accept.split('|');
                            if (acceptArr.length == 3) {
                                option.accept = {
                                    title: acceptArr[0],
                                    extensions: acceptArr[1],
                                    mimeTypes: acceptArr[2]
                                };
                            }
                        }
                        // compress {Object} [可选] 配置压缩的图片的选项。如果此选项为false, 则图片在上传前不进行压缩。
                        if (fu.configuration.enableImageCompress !== undefined && fu.configuration.enableImageCompress === true) {
                            option.compress = {};
                            if (fu.configuration.compressedImageWidth !== undefined) {
                                option.compress.width = fu.configuration.compressedImageWidth;
                            }
                            if (fu.configuration.compressedImageHeight !== undefined) {
                                option.compress.height = fu.configuration.compressedImageHeight;
                            }
                            if (fu.configuration.compressImageSize !== undefined) {
                                option.compress.compressSize = fu.configuration.compressImageSize;
                            }
                        } else {
                            option.compress = false;
                        }
                        // {Boolean} [可选] [默认值：3] 上传并发数。允许同时最大上传进程数。
                        // option.threads = 3
                        // {Object} [可选] [默认值：'file'] 设置文件上传域的name。
                        // option.fileVal = 'file'
                        // {Object} [可选] [默认值：'POST'] 文件上传方式，POST或者GET。
                        // option.method = 'POST'
                        // {Object} [可选] [默认值：false] 是否已二进制的流的方式发送文件，这样整个上传内容php://input都为文件内容， 其他参数在$_GET数组中。
                        // option.sendAsBinary = false
                        // {int} [可选] [默认值：undefined] 验证文件总数量, 超出则不允许加入队列。
                        if (fu.configuration.fileNumLimit !== undefined) {
                            option.fileNumLimit = fu.configuration.fileNumLimit;
                        }
                        // {int} [可选] [默认值：undefined] 验证文件总大小是否超出限制, 超出则不允许加入队列。
                        if (fu.configuration.fileSizeLimit !== undefined) {
                            option.fileSizeLimit = fu.configuration.fileSizeLimit;
                        }
                        // {int} [可选] [默认值：undefined] 验证单个文件大小是否超出限制, 超出则不允许加入队列。
                        if (fu.configuration.fileSingleSizeLimit !== undefined) {
                            option.fileSingleSizeLimit = fu.configuration.fileSingleSizeLimit;
                        }
                        // {Boolean} [可选] [默认值：undefined] 去重， 根据文件名字、文件大小和最后修改时间来生成hash Key。
                        option.duplicate = false
                        //  {String, Array} [可选] [默认值：undefined] 默认所有 Uploader.register 了的 widget 都会被加载，如果禁用某一部分，请通过此 option 指定黑名单。
                        // option.disableWidgets

                        var uploader = WebUploader.create(option);
                        this.webUploader = uploader;
                        uploader.fileUploader = fu;
                        // 当有文件被加入队列之前触发
                        uploader.on('beforeFileQueued', function (file) {
                            if (fu.configuration.fileNumLimit !== undefined) {
                                if (fu.files.length + 1 > fu.configuration.fileNumLimit) {
                                    fu.events.error('Q_EXCEED_NUM_LIMIT');
                                    return false;
                                }
                            }
                            if (fu.configuration.fileSingleSizeLimit !== undefined) {
                                if (file.size > fu.configuration.fileSingleSizeLimit) {
                                    fu.events.error('Q_EXCEED_SINGLE_SIZE_LIMIT');
                                    return false;
                                }
                            }
                            if (fu.configuration.fileSizeLimit !== undefined) {
                                if (fu.configuration.fileSizeLimit < fu.totalSize + file.size) {
                                    fu.events.error('Q_EXCEED_SIZE_LIMIT');
                                    return false;
                                }
                            }
                            if (this.options.accept != null) {
                                if (this.options.accept.extensions != null) {
                                    var extensions = this.options.accept.extensions.split(',');
                                    if (extensions.index(file.ext) < 0) {
                                        fu.events.error('Q_TYPE_DENIED');
                                        return false;
                                    }
                                }
                            }
                            var handler = true;
                            file.yfId = fu.getUuid();
                            file.formId = fu.parent.formId;
                            file.isOwnFile = true;
                            file.fileName = file.name;
                            file.fileSize = file.size;
                            file.fileSizeText = fu.getFileSizeText(file.fileSize);
                            file.webUploader = fu;
                            file.download = function () {
                                this.webUploader.downloadFile(this);
                            };
                            file.delete = function () {
                                this.webUploader.deleteFile(this);
                            };
                            file.getDownloadUrl = function () {
                                return this.webUploader.getDownloadFileUrl(this);
                            };
                            file.getPreviewUrl = function () {
                                return this.webUploader.getPreviewUrl(this);
                            };
                            file.getThumbnailUrl = function () {
                                return this.webUploader.getThumbnailUrl(this);
                            };
                            file.secretLevel = fu.secretLevelSelect.value;
                            file.secretLevelText = fu.getSecretLevelText(file.secretLevel);
                            fu.files.push(file);
                            fu.totalSize = file.size;
                            if (fu.events.fileAdded !== undefined) {
                                fu.events.fileAdded(file);
                            }
                            if (fu.events.spaceAllocating !== undefined) {
                                fu.events.spaceAllocating(file);
                            }
                            $.ajax({
                                file: file,
                                contentType: 'application/json;charset=utf-8',
                                type: 'post',
                                async: false,
                                url: window.ace.adornFileUploaderUrl('fileRepository/allocateSpace'),
                                data: JSON.stringify({
                                    fileName: file.name,
                                    formId: file.formId,
                                    secretLevel: file.secretLevel,
                                    md5: file.md5 === undefined ? '' : file.md5,
                                    contentType: file.type,
                                    fileSize: file.size,
                                    chunks: file.chunks === undefined ? 1 : file.chunks,
                                    yfId: file.yfId,
                                    configurationKey: fu.parent.configurationKey,
                                    appName: getAppName()
                                }),
                                success: function (data) {
                                    if (data && data.code === 40000) {
                                        this.file.yfId = data.id;
                                        if (fu.events.spaceAllocated != null) {
                                            fu.events.spaceAllocated(this.file);
                                        }
                                    } else {
                                        if (fu.events.spaceAllocateError != null) {
                                            fu.events.spaceAllocateError(this.file, data.code, data.msg);
                                        }
                                        handler = false;
                                    }
                                }
                            });
                            return handler;
                        });

                        // 当有文件添加进来的时候
                        uploader.on('fileQueued', function (file) {
                        });

                        // 文件上传过程中创建进度条实时显示。
                        uploader.on('uploadProgress', function (file, percentage) {
                            if (fu.events.uploadProgress !== undefined) {
                                fu.events.uploadProgress(file, percentage)
                            }
                        });

                        uploader.on('uploadSuccess', function (file, response) {
                            file.exists = true;
                            file.response = response;
                            if (fu.events.uploadSuccess !== undefined) {
                                fu.events.uploadSuccess(file, response);
                            }
                        });

                        uploader.on('uploadError', function (file, reason) {
                            if (fu.events.uploadError !== undefined) {
                                fu.events.uploadError(file, reason);
                            }
                        });

                        uploader.on('uploadComplete', function (file) {
                            if (fu.events.uploadComplete !== undefined) {
                                fu.events.uploadComplete(file);
                            }
                        });

                        uploader.on('uploadFinished', function () {
                            this.reset();
                            if (fu.events.uploadFinished !== undefined) {
                                fu.events.uploadFinished();
                            }
                        });

                        uploader.on('uploadBeforeSend', function (obj, data, header) {
                            data.yfId = obj.file.yfId;
                            data.configurationKey = this.fileUploader.parent.configurationKey;
                        });

                        uploader.on('error', function (type) {
                            if (fu.events.error !== undefined) {
                                fu.events.error(type);
                            }
                        });

                        this.webUploaderInitializing = false;
                        if (this.onWebUploaderInitialized) {
                            this.onWebUploaderInitialized();
                        }
                    },
                    getFileSizeText: function (fileSize) {
                        var str = fileSize + "B";
                        if (fileSize > 1073741824) {
                            str = ((fileSize / 1024 / 1024 / 1024 * 100) / 100).toFixed(2) + "GB";
                        } else if (fileSize > 1048576) {
                            str = ((fileSize / 1024 / 1024 * 100) / 100).toFixed(2) + "MB";
                        } else if (fileSize > 1024) {
                            str = (((fileSize / 1024) * 100) / 100).toFixed(2) + "KB";
                        }
                        return str;
                    },
                    getSecretLevelText: function (secretLevel) {
                        for (var i = 0; i < this.secretLevels.length; i++) {
                            var t = this.secretLevels[i];
                            if (t.value == secretLevel) {
                                return t.name;
                            }
                        }
                        return '未知';
                    },
                    downloadZipped: function () {
                        var fu = this;
                        $.ajax({
                            type: 'get',
                            url: window.ace.adornFileUploaderUrl('fileInfo/getFileCountByFormId', 'configurationKey=' + fu.parent.configurationKey + '&formId=' + fu.parent.formId),
                            success: function (data) {
                                if (data && data.code === 40000) {
                                    if (data.count > 0) {
                                        window.open(window.ace.adornFileUploaderUrl('fileDownload/downloadZipped', 'configurationKey=' + fu.parent.configurationKey + "&downloadToken=" + fu.downloadToken), '_blank');
                                    } else {
                                        if (fu.events.error != null) {
                                            fu.events.error('NO_FILES');
                                        }
                                    }
                                }
                            }
                        });
                    },
                    setAllowUpload: function (val) {
                        var fu = this;
                        fu.parent.allowUpload = val;
                        var picker = document.getElementById(fu.pickerId);
                        var selSecretLevel = document.getElementById(fu.parent.targetId + '-secret-level');
                        if (val) {
                            if (picker != null) {
                                picker.className = 'webuploader-pick-allow-upload';
                            }
                            fu.destroy();
                            fu.initWebUploader();
                            // 重置密级控件样式
                            if (selSecretLevel != null) {
                                selSecretLevel.className = 'select-secret-level';
                            }
                        } else {
                            if (picker != null) {
                                picker.className = 'webuploader-pick-not-allow-upload';
                            }
                            fu.destroy();
                            // 重置密级控件样式
                            if (selSecretLevel != null) {
                                selSecretLevel.className = 'select-secret-level-not-allow-upload';
                            }
                        }
                        if (fu.events.allowUploadChanged !== undefined) {
                            fu.events.allowUploadChanged(val);
                        }
                    },
                    setAllowDelete: function (val) {
                        this.parent.allowDelete = val;
                        if (this.events.allowDeleteChanged !== undefined) {
                            this.events.allowDeleteChanged(val);
                        }
                    },
                    setAllowDownload: function (val) {
                        this.parent.allowDownload = val;
                        var btnDownloadZipped = document.getElementById(fu.parent.targetId + '-download-zipped');
                        if (val) {
                            // 重置打包下载按钮样式
                            if (btnDownloadZipped != null) {
                                btnDownloadZipped.className = "btn-download-zipped";
                            }
                        } else {
                            // 重置打包下载按钮样式
                            if (btnDownloadZipped != null) {
                                btnDownloadZipped.className = "btn-download-zipped-not-allow-download";
                            }
                        }
                        if (this.events.allowDownloadChanged !== undefined) {
                            this.events.allowDownloadChanged(val);
                        }
                    },
                    isAllowUpload: function () {
                        return this.parent.allowUpload && this.configuration.allowUpload;
                    },
                    isAllowDelete: function () {
                        return this.parent.allowDelete && this.configuration.allowDelete;
                    },
                    isAllowDownload: function () {
                        return this.parent.allowDownload && this.configuration.allowDownload;
                    },
                    deleteFile: function (file) {
                        if (this.isAllowDelete()) {
                            if (this.events.fileDeleting != null) {
                                this.events.fileDeleting(file);
                            }
                            try {
                                this.webUploader.cancelFile(file.id);
                            } catch (e) {

                            }
                            for (var i = 0; i < this.files.length; i++) {
                                var f = this.files[i];
                                if (f.id == file.id) {
                                    this.files.splice(i, 1);
                                    this.totalSize -= f.fileSize;
                                    break;
                                }
                            }
                            var fileDeleting = file;
                            var fileDeleted = this.events.fileDeleted;
                            var fileDeleteError = this.events.fileDeleteError;
                            // 根据file的状态判断是否需要通过远端删除
                            if (file.exists) {
                                $.ajax({
                                    contentType: 'application/json;charset=utf-8',
                                    type: 'post',
                                    url: window.ace.adornFileUploaderUrl('fileInfo/deleteByFileId'),
                                    data: JSON.stringify({
                                        configurationKey: this.parent.configurationKey,
                                        fileId: file.yfId,
                                        appName: getAppName()
                                    }),
                                    success: function (data) {
                                        if (data && data.code === 40000) {
                                            if (fileDeleted != null) {
                                                fileDeleted(fileDeleting);
                                            }
                                        } else {
                                            if (fileDeleteError != null) {
                                                fileDeleteError(fileDeleting, data.code, data.msg);
                                            }
                                        }
                                    }
                                });
                            } else {
                                if (fileDeleted != null) {
                                    fileDeleted(fileDeleting);
                                }
                            }
                        }
                    },
                    load: function () {
                        var fu = this;
                        if (fu.loading) {
                            fu.onLoaded(fu.doLoad);
                        } else {
                            fu.doLoad();
                        }
                    },
                    doLoad: function () {
                        var fu = this;
                        fu.loading = true;
                        var div = document.getElementById(this.parent.targetId);
                        if (div == null) {
                            // alert('目标div不存在');
                            return;
                        }
                        div.innerText = '';
                        div.fileUploader = this;
                        $.ajax({
                            contentType: 'application/json;charset=utf-8',
                            type: "post",
                            async: false,
                            url: window.ace.adornFileUploaderUrl('fileConfiguration/load'),
                            data: JSON.stringify({
                                configurationKey: this.parent.configurationKey,
                                formId: this.parent.formId,
                                appName: getAppName()
                            }),
                            success: function (data, status) {
                                if (data && data.code === 40000) {
                                    fu.secretLevels = data.secretLevels;
                                    fu.downloadToken = data.downloadToken;
                                    fu.initLayout(data.fileConfiguration, data.fileInfos, data.secretLevels);
                                } else {
                                    if (fu.events.initError !== undefined) {
                                        fu.events.initError(data.code, data.msg);
                                    }
                                }
                                fu.loading = false;
                                if (fu.onLoaded) {
                                    fu.onLoaded();
                                }

                            }
                        });
                    },
                    initLayout: function (config, fileInfos, secretLevels) {
                        var div = document.getElementById(this.parent.targetId);
                        this.configuration = {
                            accept: config.accept,
                            fileNumLimit: config.fileNumLimit,
                            fileSingleSizeLimit: config.fileSingleSizeLimit,
                            fileSizeLimit: config.fileSizeLimit,
                            enableSecretLevel: config.enableSecretLevel === 1,
                            allowUpload: config.allowUpload === 1,
                            allowDelete: config.allowDelete === 1,
                            allowDownload: config.allowDownload === 1,
                            uploadOperationKey: config.uploadOperationKey,
                            deleteOperationKey: config.deleteOperationKey,
                            downloadOperationKey: config.downloadOperationKey,
                            enableUserSeparate: config.enableUserSeparate === 1,
                            enableImageCompress: config.enableImageCompress === 1,
                            compressedImageWidth: config.compressedImageWidth,
                            compressedImageHeight: config.compressedImageHeight,
                            compressImageSize: config.compressImageSize,
                            enablePreview: config.enablePreview === 1,
                            enableReview: config.enableReview === 1,
                            chunkSize: config.chunkSize
                        };
                        div.className = 'custom-uploader';
                        div.innerHTML = '';
                        var divToolbar = document.createElement('div');
                        divToolbar.className = 'toolbar';
                        // 密级选择
                        var secretLevelSelect = document.createElement('select');
                        secretLevelSelect.id = div.id + '-secret-level';
                        secretLevelSelect.className = this.isAllowUpload() && this.configuration.enableSecretLevel ? 'select-secret-level' : 'select-secret-level-not-allow-upload';
                        for (var j = 0; j < secretLevels.length; j++) {
                            var item = secretLevels[j]
                            var opt = document.createElement('option');
                            opt.value = item.value;
                            opt.text = item.name;
                            secretLevelSelect.add(opt);
                        }
                        this.secretLevelSelect = secretLevelSelect;
                        divToolbar.appendChild(secretLevelSelect);
                        // 选文件按钮
                        var btnPicker = document.createElement('div');
                        this.picker = btnPicker;
                        btnPicker.id = this.pickerId;
                        btnPicker.className = "el-button el-button--primary el-button--small select-file";
                        btnPicker.innerHTML = '选择文件';
                        divToolbar.appendChild(btnPicker);
                        // 打包下载按钮
                        var btnDownloadZipped = document.createElement('button');
                        btnDownloadZipped.type = 'button';
                        btnDownloadZipped.id = div.id + '-download-zipped';
                        btnDownloadZipped.webUploader = this;
                        btnDownloadZipped.className = this.isAllowDownload() ? 'btn-download-zipped el-button el-button--primary el-button--small is-plain download-file' : 'btn-download-zipped-not-allow-download el-button el-button--primary el-button--small is-plain download-file';
                        btnDownloadZipped.innerHTML = '打包下载';
                        btnDownloadZipped.addEventListener('click', function () {
                            this.webUploader.downloadZipped();
                        });
                        divToolbar.appendChild(btnDownloadZipped);
                        div.appendChild(divToolbar);
                        if (this.isAllowUpload()) {
                            this.initWebUploader();
                        } else {
                            btnPicker.className = 'webuploader-pick-not-allow-upload';
                        }
                        this.totalSize = 0;
                        for (var i = 0; i < fileInfos.length; i++) {
                            var file = fileInfos[i];
                            this.totalSize += file.fileSize;
                            file.yfId = file.id;
                            file.webUploader = this;
                            file.fileSizeText = this.getFileSizeText(file.fileSize);
                            file.secretLevelText = this.getSecretLevelText(file.secretLevel);
                            file.download = function () {
                                this.webUploader.downloadFile(this);
                            };
                            file.delete = function () {
                                this.webUploader.deleteFile(this);
                            };
                            file.getDownloadUrl = function () {
                                return this.webUploader.getDownloadFileUrl(this);
                            };
                            file.getPreviewUrl = function () {
                                return this.webUploader.getPreviewUrl(this);
                            };
                            file.getThumbnailUrl = function () {
                                return this.webUploader.getThumbnailUrl(this);
                            };
                            file.exists = true;
                        }
                        this.files = fileInfos;
                        if (this.events.initSuccess != null) {
                            this.events.initSuccess(this, fileInfos, secretLevels, this.configuration);
                        }
                    },
                    getDownloadFileUrl: function (file) {
                        return window.ace.adornFileUploaderUrl('fileDownload/download', 'configurationKey=' + encodeURI(this.parent.configurationKey) + '&fileToken=' + file.yfId);
                    },
                    getPreviewUrl: function (file) {
                        return window.ace.adornFileUploaderUrl('fileDownload/preview', 'configurationKey=' + encodeURI(this.parent.configurationKey) + '&fileToken=' + file.yfId);
                    },
                    getThumbnailUrl: function (file) {
                        return window.ace.adornFileUploaderUrl('fileDownload/download', 'configurationKey=' + encodeURI(this.parent.configurationKey) + '&fileToken=' + file.yfId + '&t=1');
                    },
                    downloadFile: function (file) {
                        if (this.isAllowDownload()) {
                            window.open(this.getDownloadFileUrl(file), '_blank');
                        }
                    },
                    destroy: function () {
                        if (this.webUploader != null) {
                            try {
                                this.webUploader.destroy();
                            } catch (e) {

                            }
                        }
                    }
                };
                fileUploader.pickerId = fileUploader.getUuid();
                fileUploader.load();
                return fileUploader;
            }
        },
        beforeDestroy() {
            if (this.fileUploader != null) {
                if (this.fileUploader.webUploader != null) {
                    try {
                        this.fileUploader.webUploader.stop(true)
                    } catch (e) {

                    }
                }
            }
        }
    }
</script>
<style lang="scss">
    @import "@/platform/assets/scss/mixi.scss";

    .custom-uploader {
        .webuploader-container {
            position: relative;
        }
        .webuploader-element-invisible {
            position: absolute !important;
            clip: rect(1px 1px 1px 1px); /* IE6, IE7 */
            clip: rect(1px, 1px, 1px, 1px);
        }

        .webuploader-pick-disable {
            opacity: 0.6;
            pointer-events: none;
        }
        .toolbar {
            display: flex;
            align-items: center;
            div.webuploader-pick + div {
                width: 100% !important;
                height: 100% !important;
                top: 0 !important;
                left: 0 !important;
            }
        }
        .select-secret-level {
            position: relative;
            -webkit-appearance: none;
            background-color: #fff;
            background-image: none;
            border-radius: 4px;
            border: 1px solid #dcdfe6;
            box-sizing: border-box;
            color: #606266;
            display: inline-block;
            font-size: inherit;
            height: 32px;
            line-height: 32px;
            outline: none;
            padding: 0 15px;
            transition: border-color .2s cubic-bezier(.645, .045, .355, 1);
            width: 125px;
            margin-right: 10px;
        }
        //禁止上传
        .select-secret-level-not-allow-upload {
            display: none;
        }
        .webuploader-pick-not-allow-upload {
            display: none;
        }
        .btn-download-zipped-not-allow-download {
            display: none;
        }
        .custom-dark {
            .custom-uploader {
                .toolbar {
                    background-color: $dark--bg--color;
                }
                .select-file {
                    color: #eee;
                }
                .download-file {
                    color: #eee;
                }
            }
        }
    }

    .custom-dark {
        .custom-uploader {
            .toolbar {
                background-color: transparent;
            }
            .select-file {
                color: $dark-common-color;
            }
            .download-file {
                color: $dark-common-color;
            }
        }

        .dark-select {
            background-color: $dark--bg--color;
            color: $dark-common-color;
        }
    }

</style>
