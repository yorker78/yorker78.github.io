/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-nocheck
import { Component } from 'react'

class ViewSDKClient {
    constructor() {
        this.readyPromise = new Promise((resolve) => {
            if (window.AdobeDC) {
                resolve()
            } else {
                /* Wait for Adobe Acrobat Services PDF Embed API to be ready */
                document.addEventListener('adobe_dc_view_sdk.ready', () => {
                    resolve()
                })
            }
        })
        this.adobeDCView = undefined
    }

    ready() {
        return this.readyPromise
    }

    previewFile(divId: string, viewerConfig: object) {
        const config = {
            /* Pass your registered client id */
            clientId: 'a36b76507eb34773a2b006fda7862d78',
            divId: '',
        }
        if (divId) {
            /* Optional only for Light Box embed mode */
            /* Pass the div id in which PDF should be rendered */
            config.divId = divId
        }
        /* Initialize the AdobeDC View object */
        this.adobeDCView = new window.AdobeDC.View(config)

        /* Invoke the file preview API on Adobe DC View object */
        const previewFilePromise = this.adobeDCView.previewFile(
            {
                /* Pass information on how to access the file */
                content: {
                    /* Location of file where it is hosted */
                    location: {
                        url: '/assets/pdf/resume.pdf',
                        /*
                    If the file URL requires some additional headers, then it can be passed as follows:-
                    headers: [
                        {
                            key: "<HEADER_KEY>",
                            value: "<HEADER_VALUE>",
                        }
                    ]
                    */
                    },
                },
                /* Pass meta data of file */
                metaData: {
                    /* file name */
                    fileName: 'BillyYorkResume.pdf',
                    /* file ID */
                    id: '6d07d124-ac85-43b3-a867-36930f502ac6',
                },
            },
            viewerConfig
        )

        return previewFilePromise
    }

    previewFileUsingFilePromise(
        divId: 'string',
        filePromise: Promise<unknown>,
        fileName: 'string'
    ) {
        /* Initialize the AdobeDC View object */
        this.adobeDCView = new window.AdobeDC.View({
            /* Pass your registered client id */
            clientId: 'a36b76507eb34773a2b006fda7862d78',
            /* Pass the div id in which PDF should be rendered */
            divId,
        })

        /* Invoke the file preview API on Adobe DC View object */
        this.adobeDCView.previewFile(
            {
                /* Pass information on how to access the file */
                content: {
                    /* pass file promise which resolve to arrayBuffer */
                    promise: filePromise,
                },
                /* Pass meta data of file */
                metaData: {
                    /* file name */
                    fileName: fileName,
                },
            },
            {}
        )
    }

    registerSaveApiHandler() {
        /* Define Save API Handler */
        const saveApiHandler = (
            metaData: object,
            content: unknown,
            options: unknown
        ) => {
            console.log(metaData, content, options)
            return new Promise((resolve) => {
                /* Dummy implementation of Save API, replace with your business logic */
                setTimeout(() => {
                    const response = {
                        code: window.AdobeDC.View.Enum.ApiResponseCode.SUCCESS,
                        data: {
                            metaData: Object.assign(metaData, {
                                updatedAt: new Date().getTime(),
                            }),
                        },
                    }
                    resolve(response)
                }, 2000)
            })
        }
        this.adobeDCView.registerCallback(
            window.AdobeDC.View.Enum.CallbackType.SAVE_API,
            saveApiHandler,
            {}
        )
    }

    registerEventsHandler() {
        /* Register the callback to receive the events */
        this.adobeDCView.registerCallback(
            /* Type of call back */
            window.AdobeDC.View.Enum.CallbackType.EVENT_LISTENER,
            /* call back function */
            (event: Event) => {
                console.log(event)
            },
            /* options to control the callback execution */
            {
                /* Enable PDF analytics events on user interaction. */
                enablePDFAnalytics: true,
            }
        )
    }
}

class ResumeDisplay extends Component {
    componentDidMount(): void {
        const viewSDKClient = new ViewSDKClient()
        viewSDKClient.ready().then(() => {
            viewSDKClient.previewFile('adobe-dc-view', {
                embedMode: 'IN_LINE',
                showHUDView: false,
                showZoomControl: false,
                showAnnotationTools: false,
                showFullScreen: false,
                enableFormFilling: false,
                showDownloadPDF: false,
                showPrintPDF: false,
                showThumbnails: false,
                showBookmarks: false,
                showFullScreenViewButton: false,
            })
        })
    }

    render() {
        return (
            <div className='grid'>
                <div className='s6 m4 l3 left'>
                    <p
                        className='border round left-padding center-align middle-align primary'
                        style={{ height: '40px' }}>
                        <strong>Last Updated:</strong>&nbsp;March 2026
                    </p>
                </div>
                <div className='s1 m2 l3'></div>
                <div className='s5 m6 l6 right-align'>
                    <a
                        className='button'
                        href='/assets/pdf/resume.pdf'
                        download='BillyYorkResume.pdf'>
                        Download<i>download</i>
                    </a>
                </div>
                <div className='m2 l3'></div>
                <div className='s12 m8 l6'>
                    <article className='round large-width'>
                        <div id='adobe-dc-view' className=''></div>
                        {/* <embed className='responsive large-height' src='../assets/pdf/resume.pdf'></embed> */}
                    </article>
                </div>
            </div>
        )
    }
}

export default ResumeDisplay
