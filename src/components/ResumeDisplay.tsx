import { useEffect } from 'react'

// The slice of Adobe's PDF Embed API (loaded by a <script> in index.html)
// that this page uses
interface AdobeView {
    previewFile: (
        file: {
            content: { location: { url: string } }
            metaData: { fileName: string; id: string }
        },
        viewerConfig: Record<string, unknown>
    ) => Promise<unknown>
}

declare global {
    interface Window {
        AdobeDC?: {
            View: new (config: { clientId: string; divId: string }) => AdobeView
        }
    }
}

// Adobe ties each client ID to one domain. These are public by design (the
// browser needs them) and only work on the domain they were issued for.
const ADOBE_CLIENT_ID =
    window.location.hostname === 'localhost'
        ? 'a36b76507eb34773a2b006fda7862d78'
        : 'ab5c14ac89e24fe4b5aa7bc1141deca5'
const RESUME_URL = '/assets/pdf/resume.pdf'
const VIEWER_DIV = 'adobe-dc-view'

const adobeReady = () =>
    new Promise<void>((resolve) => {
        if (window.AdobeDC) {
            resolve()
        } else {
            document.addEventListener('adobe_dc_view_sdk.ready', () =>
                resolve()
            )
        }
    })

const ResumeDisplay = () => {
    useEffect(() => {
        adobeReady().then(() => {
            const view = new window.AdobeDC!.View({
                clientId: ADOBE_CLIENT_ID,
                divId: VIEWER_DIV,
            })
            view.previewFile(
                {
                    content: { location: { url: RESUME_URL } },
                    metaData: {
                        fileName: 'BillyYorkResume.pdf',
                        id: '6d07d124-ac85-43b3-a867-36930f502ac6',
                    },
                },
                {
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
                }
            )
        })
    }, [])

    return (
        <div className='grid'>
            <div className='s6 m4 l3 left'>
                <p
                    className='border round left-padding center-align middle-align primary'
                    style={{ height: '40px' }}>
                    <strong>Last Updated:</strong>&nbsp;November 2026
                </p>
            </div>
            <div className='s1 m2 l3'></div>
            <div className='s5 m6 l6 right-align'>
                <a
                    className='button'
                    href={RESUME_URL}
                    download='BillyYorkResume.pdf'>
                    Download<i aria-hidden>download</i>
                </a>
            </div>
            <div className='m2 l3'></div>
            <div className='s12 m8 l6'>
                <article className='round large-width'>
                    <div id={VIEWER_DIV}></div>
                </article>
            </div>
        </div>
    )
}

export default ResumeDisplay
