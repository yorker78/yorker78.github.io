import { useEffect, useState } from 'react'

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
// resume.pdf stays the blended one, so old links keep working
const RESUMES = [
    {
        label: 'MLOps',
        url: '/assets/pdf/resume-mlops.pdf',
        file: 'BillyYorkResume-MLOps.pdf',
    },
    {
        label: 'Blended',
        url: '/assets/pdf/resume.pdf',
        file: 'BillyYorkResume.pdf',
    },
    {
        label: 'Full Stack',
        url: '/assets/pdf/resume-fullstack.pdf',
        file: 'BillyYorkResume-FullStack.pdf',
    },
] as const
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
    const [pick, setPick] = useState(1) // Blended
    const resume = RESUMES[pick]
    useEffect(() => {
        adobeReady().then(() => {
            const view = new window.AdobeDC!.View({
                clientId: ADOBE_CLIENT_ID,
                divId: VIEWER_DIV,
            })
            view.previewFile(
                {
                    content: { location: { url: resume.url } },
                    metaData: {
                        fileName: resume.file,
                        id: resume.url,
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
    }, [resume])

    return (
        <div className='grid'>
            {/* the picks sit centered over the resume, Download and the date at the ends */}
            <div className='s12 resume-bar'>
                <a className='button' href={resume.url} download={resume.file}>
                    Download<i aria-hidden>download</i>
                </a>
                <nav className='group connected resume-picks'>
                    {RESUMES.map((r, i) => (
                        <button
                            key={r.label}
                            className={[
                                'button',
                                ['left-round', 'no-round', 'right-round'][i],
                                i === pick
                                    ? 'active'
                                    : 'border secondary-border secondary-text',
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            aria-pressed={i === pick}
                            onClick={() => {
                                setPick(i)
                            }}>
                            {r.label}
                        </button>
                    ))}
                </nav>
                <p
                    className='border round left-padding right-padding center-align middle-align primary no-margin'
                    style={{ height: '40px' }}>
                    <strong>Last Updated:</strong>&nbsp;November 2026
                </p>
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
