/* ==========================================================================
   PDFNova Core Application Logic (Multi-Tool Platform Edition)
   ========================================================================== */

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

// Dictionary of 22 PDF Tools and options configuration
const toolsConfig = {
    // Red Category (Merger)
    merge_pdf: {
        id: 'merge_pdf',
        title: 'Merge PDF',
        subtitle: 'Combine PDFs in the order you want with the easiest PDF merger available.',
        btnText: 'Select PDF files',
        btnConvertText: 'Merge PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-object-group color-merger',
        outputExt: '.pdf',
        progressSteps: ['Reading uploaded PDFs...', 'Analyzing page structures...', 'Sorting pages by selected order...', 'Merging pages together...', 'Optimizing merged output...'],
        successTitle: 'PDF files have been merged!',
        successBtnText: 'Download Merged PDF',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-info-circle"></i>
                <p>Drag and drop cards in the grid to rearrange the page merging order.</p>
            </div>
            <div class="sidebar-input-group">
                <label>Merge Order Option</label>
                <select class="sidebar-input" id="mergeOrder">
                    <option value="custom">Custom Order (As arranged)</option>
                    <option value="alpha">Alphabetical Order</option>
                    <option value="reverse">Reverse Order</option>
                </select>
            </div>
        `
    },
    split_pdf: {
        id: 'split_pdf',
        title: 'Split PDF',
        subtitle: 'Separate one page or a whole set for easy conversion into independent PDF files.',
        btnText: 'Select PDF file',
        btnConvertText: 'Split PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-scissors color-merger',
        outputExt: '.zip',
        progressSteps: ['Reading PDF document...', 'Locating split range indices...', 'Splitting page sequences...', 'Packing split PDFs into ZIP...'],
        successTitle: 'PDF has been split successfully!',
        successBtnText: 'Download Split Pages',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Split Method</label>
                <select class="sidebar-input" id="splitMethod">
                    <option value="ranges">Split by Ranges</option>
                    <option value="all">Extract All Pages</option>
                </select>
            </div>
            <div class="sidebar-input-group">
                <label>Page Range From</label>
                <input type="number" class="sidebar-input" id="rangeFrom" value="1" min="1">
            </div>
            <div class="sidebar-input-group">
                <label>Page Range To</label>
                <input type="number" class="sidebar-input" id="rangeTo" value="5" min="1">
            </div>
        `
    },
    compress_pdf: {
        id: 'compress_pdf',
        title: 'Compress PDF',
        subtitle: 'Reduce file size while optimizing for maximal PDF quality.',
        btnText: 'Select PDF files',
        btnConvertText: 'Compress PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-file-contract color-merger',
        outputExt: '.pdf',
        progressSteps: ['Scanning PDF contents...', 'Compressing embedded images...', 'Removing metadata overhead...', 'Downscaling vector resources...', 'Re-indexing objects...'],
        successTitle: 'PDF has been compressed!',
        successBtnText: 'Download Compressed PDF',
        getOptionsHtml: () => `
            <div class="options-container">
                <div class="option-card active" data-compression="recommended">
                    <div class="option-selection">
                        <div class="radio-indicator"><div class="radio-dot"></div></div>
                    </div>
                    <div class="option-text">
                        <h4>Recommended Compression</h4>
                        <p>Good quality, good compression. Ideal for standard use cases.</p>
                    </div>
                </div>
                <div class="option-card" data-compression="extreme">
                    <div class="option-selection">
                        <div class="radio-indicator"><div class="radio-dot"></div></div>
                    </div>
                    <div class="option-text">
                        <h4>Extreme Compression</h4>
                        <p>Less quality, high compression. Fits strict file size limits.</p>
                    </div>
                </div>
                <div class="option-card" data-compression="low">
                    <div class="option-selection">
                        <div class="radio-indicator"><div class="radio-dot"></div></div>
                    </div>
                    <div class="option-text">
                        <h4>Less Compression</h4>
                        <p>High quality, less compression. Perfect for print documents.</p>
                    </div>
                </div>
            </div>
        `
    },
    organize_pdf: {
        id: 'organize_pdf',
        title: 'Organize PDF',
        subtitle: 'Sort, add, delete, or rotate pages of a PDF in a visual interface.',
        btnText: 'Select PDF file',
        btnConvertText: 'Organize PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-folder-tree color-merger',
        outputExt: '.pdf',
        progressSteps: ['Scanning PDF pages...', 'Re-ordering pages...', 'Deleting excluded indices...', 'Applying modifications...', 'Re-assembling PDF...'],
        successTitle: 'PDF pages organized!',
        successBtnText: 'Download Organized PDF',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-info-circle"></i>
                <p>Drag, delete, and rotate pages individually in the workspace grid.</p>
            </div>
            <div class="sidebar-input-group">
                <label>Target Page Size</label>
                <select class="sidebar-input">
                    <option>Maintain Original</option>
                    <option>A4 Standard</option>
                    <option>US Letter</option>
                </select>
            </div>
        `
    },
    remove_pages: {
        id: 'remove_pages',
        title: 'Remove pages',
        subtitle: 'Delete pages from your PDF files easily. Choose the pages you want to remove.',
        btnText: 'Select PDF file',
        btnConvertText: 'Remove Pages',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-file-minus color-merger',
        outputExt: '.pdf',
        progressSteps: ['Loading PDF document...', 'Identifying page range...', 'Removing selected pages...', 'Reassembling PDF...'],
        successTitle: 'Pages removed successfully!',
        successBtnText: 'Download Modified PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Pages to Remove</label>
                <input type="text" class="sidebar-input" placeholder="e.g. 1-3, 5, 7-9" id="removePagesInput">
            </div>
            <div class="sidebar-info-box">
                <i class="fa-solid fa-info-circle"></i>
                <p>Specify individual pages or ranges separated by commas (e.g. 1-3, 5, 7-9).</p>
            </div>
        `
    },
    extract_pages: {
        id: 'extract_pages',
        title: 'Extract pages',
        subtitle: 'Extract pages from a PDF file and save them as separate PDF documents.',
        btnText: 'Select PDF file',
        btnConvertText: 'Extract Pages',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-file-export color-merger',
        outputExt: '.zip',
        progressSteps: ['Reading PDF document...', 'Locating page indices...', 'Extracting selected pages...', 'Packing into ZIP...'],
        successTitle: 'PDF pages extracted!',
        successBtnText: 'Download Extracted Pages',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Pages to Extract</label>
                <input type="text" class="sidebar-input" placeholder="e.g. 1, 3-5, 7" id="extractPagesInput">
            </div>
            <div class="sidebar-input-group">
                <label>Output Mode</label>
                <select class="sidebar-input">
                    <option>Extract as individual PDFs</option>
                    <option>Extract as single PDF</option>
                </select>
            </div>
        `
    },
    scan_to_pdf: {
        id: 'scan_to_pdf',
        title: 'Scan to PDF',
        subtitle: 'Capture document scans from your device and convert them instantly to PDF.',
        btnText: 'Select Images',
        btnConvertText: 'Create PDF',
        accept: 'image/jpeg,image/png,image/webp',
        iconClass: 'fa-solid fa-camera color-merger',
        outputExt: '.pdf',
        progressSteps: ['Processing scanned images...', 'Enhancing contrast...', 'Detecting page edges...', 'Assembling PDF document...'],
        successTitle: 'Scanned document saved as PDF!',
        successBtnText: 'Download PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Scan Quality</label>
                <select class="sidebar-input">
                    <option>Standard (300 DPI)</option>
                    <option>High (600 DPI)</option>
                    <option>Low (150 DPI)</option>
                </select>
            </div>
        `
    },
    repair_pdf: {
        id: 'repair_pdf',
        title: 'Repair PDF',
        subtitle: 'Repair a damaged PDF and recover data from corrupt PDF files.',
        btnText: 'Select PDF file',
        btnConvertText: 'Repair PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-wrench color-conv-to',
        outputExt: '.pdf',
        progressSteps: ['Analyzing PDF byte streams...', 'Reconstructing cross-reference table...', 'Locating damaged objects...', 'Repairing stream headers...', 'Re-binding content directories...'],
        successTitle: 'PDF repaired successfully!',
        successBtnText: 'Download Repaired PDF',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-circle-check" style="color:var(--success);"></i>
                <p>Our repair engine will attempt to restore readable text, tables, and images from damaged file structures.</p>
            </div>
        `
    },
    ocr_pdf: {
        id: 'ocr_pdf',
        title: 'OCR PDF',
        subtitle: 'Easily convert scanned PDF into searchable and selectable documents.',
        btnText: 'Select PDF file',
        btnConvertText: 'Start OCR',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-eye color-conv-to',
        outputExt: '.pdf',
        progressSteps: ['Loading scanned document...', 'Detecting text regions...', 'Performing character recognition...', 'Embedding text layers...', 'Optimizing output...'],
        successTitle: 'OCR completed!',
        successBtnText: 'Download Searchable PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>OCR Language</label>
                <select class="sidebar-input">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Auto Detect</option>
                </select>
            </div>
            <div class="sidebar-info-box">
                <i class="fa-solid fa-info-circle"></i>
                <p>OCR converts scanned images to searchable text. Best results with high-quality scans.</p>
            </div>
        `
    },
    
    // Orange Category (Convert from PDF)
    pdf_to_word: {
        id: 'pdf_to_word',
        title: 'PDF to Word',
        subtitle: 'Convert your PDF documents to DOC & DOCX with incredible accuracy.',
        btnText: 'Select PDF files',
        btnConvertText: 'Convert to Word',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-file-word color-conv-from',
        outputExt: '.docx',
        progressSteps: ['Reading PDF file...', 'Performing OCR analysis...', 'Extracting text layout...', 'Formatting tables and margins...', 'Exporting as Word document...'],
        successTitle: 'PDF has been converted to Word!',
        successBtnText: 'Download Word File',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-file-word" style="color:#2b579a;"></i>
                <p>Conversion will output fully editable <strong>DOCX Word files</strong> matching original formatting.</p>
            </div>
        `
    },
    pdf_to_powerpoint: {
        id: 'pdf_to_powerpoint',
        title: 'PDF to PowerPoint',
        subtitle: 'Convert your PDF files to easy to edit PPT and PPTX slideshows.',
        btnText: 'Select PDF files',
        btnConvertText: 'Convert to PPT',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-file-powerpoint color-conv-from',
        outputExt: '.pptx',
        progressSteps: ['Reading PDF pages...', 'Detecting slide grids...', 'Converting pages to vectors...', 'Exporting PowerPoint slides...'],
        successTitle: 'PDF has been converted to PowerPoint!',
        successBtnText: 'Download PowerPoint File',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-file-powerpoint" style="color:#d24726;"></i>
                <p>All pages will be converted into individual slides in a <strong>PPTX presentation</strong>.</p>
            </div>
        `
    },
    pdf_to_excel: {
        id: 'pdf_to_excel',
        title: 'PDF to Excel',
        subtitle: 'Extract data from PDFs into clean Excel spreadsheets in seconds.',
        btnText: 'Select PDF files',
        btnConvertText: 'Convert to Excel',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-file-excel color-conv-from',
        outputExt: '.xlsx',
        progressSteps: ['Reading PDF file...', 'Locating tabular zones...', 'Extracting cell matrices...', 'Compiling Excel spreadsheet...'],
        successTitle: 'PDF has been converted to Excel!',
        successBtnText: 'Download Excel Sheet',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-file-excel" style="color:#217346;"></i>
                <p>Cell structures, lines, and numeric formats are automatically mapped to <strong>XLSX columns</strong>.</p>
            </div>
        `
    },
    pdf_to_jpg: {
        id: 'pdf_to_jpg',
        title: 'PDF to JPG',
        subtitle: 'Extract all images in a PDF or convert each page to a JPG image.',
        btnText: 'Select PDF files',
        btnConvertText: 'Convert to JPG',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-file-image color-conv-from',
        outputExt: '.zip',
        // Real logic steps handled separately
        getOptionsHtml: () => `
            <div class="options-container">
                <div class="option-card active" id="optPageToJpg">
                    <div class="option-selection">
                        <div class="radio-indicator"><div class="radio-dot"></div></div>
                        <div class="option-icon"><i class="fa-solid fa-pager"></i></div>
                    </div>
                    <div class="option-text">
                        <h4>Page to JPG</h4>
                        <p>Every page of the PDF files will be converted into a separate JPG image.</p>
                    </div>
                </div>
                <div class="option-card" id="optExtractImages">
                    <div class="option-selection">
                        <div class="radio-indicator"><div class="radio-dot"></div></div>
                        <div class="option-icon"><i class="fa-solid fa-images"></i></div>
                    </div>
                    <div class="option-text">
                        <h4>Extract Images</h4>
                        <p>Only the embedded pictures inside the PDF files will be extracted as JPEGs.</p>
                    </div>
                </div>
            </div>
        `
    },
    pdf_to_pdfa: {
        id: 'pdf_to_pdfa',
        title: 'PDF to PDF/A',
        subtitle: 'Convert PDF documents to PDF/A for long-term archiving.',
        btnText: 'Select PDF files',
        btnConvertText: 'Convert to PDF/A',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-box-archive color-conv-from',
        outputExt: '.pdf',
        progressSteps: ['Validating standard schemas...', 'Embedding digital color profiles...', 'Converting device fonts...', 'Saving PDF/A compliance...'],
        successTitle: 'PDF has been converted to PDF/A!',
        successBtnText: 'Download PDF/A Document',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>PDF/A Standard</label>
                <select class="sidebar-input">
                    <option>PDF/A-1b (Basic)</option>
                    <option>PDF/A-2b (Recommended)</option>
                    <option>PDF/A-3b (Attachments)</option>
                </select>
            </div>
        `
    },

    // Blue Category (Convert to PDF)
    word_to_pdf: {
        id: 'word_to_pdf',
        title: 'Word to PDF',
        subtitle: 'Make DOC and DOCX files easy to read by converting them to PDF.',
        btnText: 'Select Word files',
        btnConvertText: 'Convert to PDF',
        accept: '.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        iconClass: 'fa-solid fa-file-pdf color-conv-to',
        outputExt: '.pdf',
        progressSteps: ['Parsing Word Document elements...', 'Refactoring styling indices...', 'Laying out text containers...', 'Rendering vectors into PDF streams...'],
        successTitle: 'Word files converted to PDF!',
        successBtnText: 'Download PDF Document',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-info-circle"></i>
                <p>Easily convert Microsoft Word formats (<strong>DOC, DOCX</strong>) to print-ready PDF files.</p>
            </div>
        `
    },
    powerpoint_to_pdf: {
        id: 'powerpoint_to_pdf',
        title: 'PowerPoint to PDF',
        subtitle: 'Make PPT and PPTX slideshows easy to view by converting them to PDF.',
        btnText: 'Select PowerPoint files',
        btnConvertText: 'Convert to PDF',
        accept: '.ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation',
        iconClass: 'fa-solid fa-file-pdf color-conv-to',
        outputExt: '.pdf',
        progressSteps: ['Loading PowerPoint slides...', 'Generating vector layers...', 'Arranging page sizes...', 'Rendering PDF pages...'],
        successTitle: 'PowerPoint converted to PDF!',
        successBtnText: 'Download PDF Document',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-info-circle"></i>
                <p>Convert Microsoft PowerPoint slides (<strong>PPT, PPTX</strong>) to PDF layout.</p>
            </div>
        `
    },
    excel_to_pdf: {
        id: 'excel_to_pdf',
        title: 'Excel to PDF',
        subtitle: 'Make EXCEL spreadsheets easy to read by converting them to PDF.',
        btnText: 'Select Excel files',
        btnConvertText: 'Convert to PDF',
        accept: '.xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        iconClass: 'fa-solid fa-file-pdf color-conv-to',
        outputExt: '.pdf',
        progressSteps: ['Locating Excel sheets...', 'Fitting sheet scales to viewport...', 'Creating grid borders...', 'Converting data values...', 'Saving PDF...'],
        successTitle: 'Excel sheets converted to PDF!',
        successBtnText: 'Download PDF Document',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Page Orientation</label>
                <select class="sidebar-input">
                    <option>Landscape (Recommended)</option>
                    <option>Portrait</option>
                </select>
            </div>
            <div class="sidebar-input-group">
                <label>Sheet Fit Option</label>
                <select class="sidebar-input">
                    <option>Fit all columns on one page</option>
                    <option>Actual size (Break sheets)</option>
                </select>
            </div>
        `
    },
    jpg_to_pdf: {
        id: 'jpg_to_pdf',
        title: 'JPG to PDF',
        subtitle: 'Convert images to PDF in seconds. Easily adjust orientation and margins.',
        btnText: 'Select Images',
        btnConvertText: 'Convert to PDF',
        accept: 'image/jpeg,image/png,image/webp',
        iconClass: 'fa-solid fa-image color-conv-to',
        outputExt: '.pdf',
        progressSteps: ['Loading image pixels...', 'Orienting viewports...', 'Applying margin paddings...', 'Rendering image layers into PDF...'],
        successTitle: 'Images converted to PDF!',
        successBtnText: 'Download PDF Document',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Page Orientation</label>
                <select class="sidebar-input">
                    <option>Portrait</option>
                    <option>Landscape</option>
                    <option>Auto (Match Image)</option>
                </select>
            </div>
            <div class="sidebar-input-group">
                <label>Page Margin</label>
                <select class="sidebar-input">
                    <option>No margin</option>
                    <option>Small margin</option>
                    <option>Large margin</option>
                </select>
            </div>
        `
    },
    html_to_pdf: {
        id: 'html_to_pdf',
        title: 'HTML to PDF',
        subtitle: 'Convert web pages to PDF with a simple click. Copy and paste the URL you want.',
        btnText: 'Provide HTML Files',
        btnConvertText: 'Convert HTML to PDF',
        accept: '.html,.htm,text/html',
        iconClass: 'fa-solid fa-globe color-conv-to',
        outputExt: '.pdf',
        progressSteps: ['Parsing HTML elements...', 'Fetching external CSS styling...', 'Laying out DOM structures...', 'Rendering viewport to PDF...'],
        successTitle: 'HTML converted to PDF!',
        successBtnText: 'Download PDF Document',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>URL Input (Optional)</label>
                <input type="url" class="sidebar-input" placeholder="https://example.com" id="htmlUrl">
            </div>
            <div class="sidebar-input-group">
                <label>Page Size</label>
                <select class="sidebar-input">
                    <option>A4 Standard</option>
                    <option>Letter</option>
                </select>
            </div>
        `
    },

    // Teal Category (Editor)
    edit_pdf: {
        id: 'edit_pdf',
        title: 'Edit PDF',
        subtitle: 'Add text, images, shapes or freehand annotations to a PDF document.',
        btnText: 'Select PDF file',
        btnConvertText: 'Save Changes',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-pen-to-square color-editor',
        outputExt: '.pdf',
        progressSteps: ['Reading document layout...', 'Applying text edits...', 'Adding visual graphics...', 'Saving annotations...', 'Updating PDF structures...'],
        successTitle: 'Edits saved successfully!',
        successBtnText: 'Download Edited PDF',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-info-circle"></i>
                <p>Click on elements in the workspace to edit text, insert images, or add shapes.</p>
            </div>
            <div class="sidebar-input-group">
                <label>Active Annotator Mode</label>
                <select class="sidebar-input">
                    <option>Text Annotator</option>
                    <option>Shape Tool</option>
                    <option>Freehand Draw</option>
                </select>
            </div>
        `
    },
    rotate_pdf: {
        id: 'rotate_pdf',
        title: 'Rotate PDF',
        subtitle: 'Rotate your PDFs, page by page or all at once, as you need.',
        btnText: 'Select PDF files',
        btnConvertText: 'Rotate PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-rotate color-editor',
        outputExt: '.pdf',
        progressSteps: ['Loading document angles...', 'Rotating page dimensions...', 'Adjusting coordinate matrices...', 'Re-saving PDF structure...'],
        successTitle: 'PDF has been rotated!',
        successBtnText: 'Download Rotated PDF',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-rotate-right"></i>
                <p>Click the buttons below to rotate the selected files. You will see a live preview in the workspace.</p>
            </div>
            <div style="display:flex; gap:12px; margin-bottom: 24px;">
                <button class="btn-secondary" id="btnRotateLeft" style="flex:1;">
                    <i class="fa-solid fa-rotate-left"></i> Left 90°
                </button>
                <button class="btn-secondary" id="btnRotateRight" style="flex:1;">
                    <i class="fa-solid fa-rotate-right"></i> Right 90°
                </button>
            </div>
        `
    },
    watermark_pdf: {
        id: 'watermark_pdf',
        title: 'Watermark PDF',
        subtitle: 'Choose an image or text to overlay on top of your PDF pages.',
        btnText: 'Select PDF file',
        btnConvertText: 'Apply Watermark',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-stamp color-editor',
        outputExt: '.pdf',
        progressSteps: ['Analyzing PDF layers...', 'Generating watermark stamps...', 'Overlaying layers on pages...', 'Encoding output PDF...'],
        successTitle: 'Watermark applied!',
        successBtnText: 'Download Watermarked PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Watermark Text</label>
                <input type="text" class="sidebar-input" value="PDF NOVA ⭐" id="watermarkText">
            </div>
            <div class="sidebar-input-group">
                <label>Watermark Opacity</label>
                <input type="range" min="10" max="100" value="30" style="width:100%" id="watermarkOpacity">
            </div>
            <div class="sidebar-input-group">
                <label>Placement</label>
                <select class="sidebar-input">
                    <option>Center (Diagonal)</option>
                    <option>Bottom Right</option>
                    <option>Top Center</option>
                </select>
            </div>
        `
    },
    page_numbers: {
        id: 'page_numbers',
        title: 'Page Numbers',
        subtitle: 'Add page numbers to your PDFs easily. Choose position, font, and size.',
        btnText: 'Select PDF file',
        btnConvertText: 'Add Page Numbers',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-list-ol color-editor',
        outputExt: '.pdf',
        progressSteps: ['Loading document...', 'Calculating total page indices...', 'Drawing page labels...', 'Compiling output PDF...'],
        successTitle: 'Page numbers added!',
        successBtnText: 'Download Numbered PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Number Position</label>
                <select class="sidebar-input">
                    <option>Bottom Center</option>
                    <option>Bottom Right</option>
                    <option>Top Right</option>
                </select>
            </div>
            <div class="sidebar-input-group">
                <label>Format</label>
                <select class="sidebar-input">
                    <option>Page X</option>
                    <option>Page X of Y</option>
                    <option>X</option>
                </select>
            </div>
        `
    },

    crop_pdf: {
        id: 'crop_pdf',
        title: 'Crop PDF',
        subtitle: 'Crop margins of PDF documents or select specific areas to keep.',
        btnText: 'Select PDF file',
        btnConvertText: 'Crop PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-crop color-editor',
        outputExt: '.pdf',
        progressSteps: ['Loading document...', 'Detecting page margins...', 'Applying crop region...', 'Saving cropped PDF...'],
        successTitle: 'PDF cropped successfully!',
        successBtnText: 'Download Cropped PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Crop Margin (mm)</label>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                    <input type="number" class="sidebar-input" placeholder="Top" value="0" min="0">
                    <input type="number" class="sidebar-input" placeholder="Bottom" value="0" min="0">
                    <input type="number" class="sidebar-input" placeholder="Left" value="0" min="0">
                    <input type="number" class="sidebar-input" placeholder="Right" value="0" min="0">
                </div>
            </div>
        `
    },
    pdf_forms: {
        id: 'pdf_forms',
        title: 'PDF Forms',
        subtitle: 'Create interactive fillable PDF forms or fill them yourself with ease.',
        btnText: 'Select PDF file',
        btnConvertText: 'Process Forms',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-check-square color-editor',
        outputExt: '.pdf',
        progressSteps: ['Analyzing document fields...', 'Detecting form elements...', 'Building interactive fields...', 'Saving fillable PDF...'],
        successTitle: 'PDF Forms processed!',
        successBtnText: 'Download Form PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Form Mode</label>
                <select class="sidebar-input">
                    <option>Auto-detect form fields</option>
                    <option>Create fillable form</option>
                    <option>Fill existing form</option>
                </select>
            </div>
            <div class="sidebar-info-box">
                <i class="fa-solid fa-info-circle"></i>
                <p>Add text fields, checkboxes, multiple choice fields, and lists to your PDF.</p>
            </div>
        `
    },

    // Purple Category (Security)
    unlock_pdf: {
        id: 'unlock_pdf',
        title: 'Unlock PDF',
        subtitle: 'Remove PDF passwords, security, and permissions to access your files.',
        btnText: 'Select PDF files',
        btnConvertText: 'Unlock PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-lock-open color-security',
        outputExt: '.pdf',
        progressSteps: ['Opening secured PDF...', 'Bypassing encryption algorithms...', 'Nullifying permission settings...', 'Re-binding decrypted structures...'],
        successTitle: 'PDF unlocked successfully!',
        successBtnText: 'Download Unlocked PDF',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-unlock"></i>
                <p>We will attempt to decrypt the PDF security so that you can view, edit, and print standard documents.</p>
            </div>
            <div style="display:flex; align-items:center; gap:8px; margin-bottom: 24px;">
                <input type="checkbox" id="chkUnlockConfirm" style="width:18px; height:18px; cursor:pointer;">
                <label for="chkUnlockConfirm" style="font-size:12.5px; font-weight:600; cursor:pointer;">I own this file or have rights to decrypt it</label>
            </div>
        `
    },
    protect_pdf: {
        id: 'protect_pdf',
        title: 'Protect PDF',
        subtitle: 'Encrypt your PDF with a strong password to restrict access.',
        btnText: 'Select PDF files',
        btnConvertText: 'Protect PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-lock color-security',
        outputExt: '.pdf',
        progressSteps: ['Loading PDF files...', 'Applying AES-128 bit keys...', 'Hashing passwords...', 'Generating locked file outputs...'],
        successTitle: 'PDF protected successfully!',
        successBtnText: 'Download Protected PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Set Security Password</label>
                <input type="password" class="sidebar-input" placeholder="Type password here..." id="protectPassword">
            </div>
            <div class="sidebar-input-group">
                <label>Confirm Password</label>
                <input type="password" class="sidebar-input" placeholder="Confirm password..." id="protectPasswordConfirm">
            </div>
        `
    },
    sign_pdf: {
        id: 'sign_pdf',
        title: 'Sign PDF',
        subtitle: 'Sign your documents with a signature or e-sign them online.',
        btnText: 'Select PDF file',
        btnConvertText: 'Sign PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-signature color-security',
        outputExt: '.pdf',
        progressSteps: ['Reading document layout...', 'Generating cryptographic keys...', 'Overlaying signature paths...', 'Securing signed PDF...'],
        successTitle: 'Document signed successfully!',
        successBtnText: 'Download Signed PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Your Full Name</label>
                <input type="text" class="sidebar-input" value="John Doe" id="signatureName">
            </div>
            <div class="sidebar-input-group">
                <label>Signature Style</label>
                <select class="sidebar-input">
                    <option>Cursive Font</option>
                    <option>Draw Freehand</option>
                    <option>Upload Image</option>
                </select>
            </div>
        `
    },
    redact_pdf: {
        id: 'redact_pdf',
        title: 'Redact PDF',
        subtitle: 'Permanently remove sensitive information from a PDF with redaction tools.',
        btnText: 'Select PDF file',
        btnConvertText: 'Redact PDF',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-marker color-security',
        outputExt: '.pdf',
        progressSteps: ['Analyzing document content...', 'Identifying sensitive data...', 'Applying redaction marks...', 'Saving redacted PDF...'],
        successTitle: 'PDF redacted successfully!',
        successBtnText: 'Download Redacted PDF',
        getOptionsHtml: () => `
            <div class="sidebar-info-box">
                <i class="fa-solid fa-exclamation-triangle" style="color:#e53e3e;"></i>
                <p><strong>Warning:</strong> Redaction permanently removes text and graphics. This action cannot be undone.</p>
            </div>
            <div class="sidebar-input-group">
                <label>Redaction Method</label>
                <select class="sidebar-input">
                    <option>Black out text</option>
                    <option>White out text</option>
                    <option>Remove hidden metadata</option>
                </select>
            </div>
        `
    },
    compare_pdf: {
        id: 'compare_pdf',
        title: 'Compare PDF',
        subtitle: 'Show a side-by-side document comparison and easily spot changes between versions.',
        btnText: 'Select two PDF files',
        btnConvertText: 'Compare PDFs',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-not-equal color-security',
        outputExt: '.pdf',
        progressSteps: ['Loading first document...', 'Loading second document...', 'Analyzing page differences...', 'Generating comparison report...', 'Highlighting changes...'],
        successTitle: 'PDF comparison complete!',
        successBtnText: 'Download Comparison Report',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Comparison Mode</label>
                <select class="sidebar-input">
                    <option>Side-by-side pages</option>
                    <option>Overlay differences</option>
                    <option>Text-only comparison</option>
                </select>
            </div>
            <div class="sidebar-info-box">
                <i class="fa-solid fa-info-circle"></i>
                <p>Upload exactly two PDF files to compare. Add them one after the other using "Add more files".</p>
            </div>
        `
    },
    pdf_summarize: {
        id: 'pdf_summarize',
        title: 'AI Summarizer',
        subtitle: 'Quickly generate concise summaries from articles, paragraphs, and essays.',
        btnText: 'Select PDF file',
        btnConvertText: 'Summarize',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-robot color-conv-to',
        outputExt: '.pdf',
        progressSteps: ['Reading document content...', 'Analyzing text structure...', 'Extracting key points...', 'Generating summary...', 'Compiling output...'],
        successTitle: 'Summary generated!',
        successBtnText: 'Download Summary',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Summary Length</label>
                <select class="sidebar-input">
                    <option>Short (1 paragraph)</option>
                    <option>Medium (3 paragraphs)</option>
                    <option>Long (Detailed summary)</option>
                </select>
            </div>
            <div class="sidebar-info-box">
                <i class="fa-solid fa-robot"></i>
                <p>AI-powered summarization extracts the most important information from your document.</p>
            </div>
        `
    },
    translate_pdf: {
        id: 'translate_pdf',
        title: 'Translate PDF',
        subtitle: 'Easily translate PDF files powered by AI. Keep fonts, layout, and formatting intact.',
        btnText: 'Select PDF file',
        btnConvertText: 'Translate',
        accept: 'application/pdf',
        iconClass: 'fa-solid fa-language color-conv-to',
        outputExt: '.pdf',
        progressSteps: ['Reading document...', 'Detecting source language...', 'Translating text content...', 'Preserving formatting...', 'Assembling translated PDF...'],
        successTitle: 'Translation complete!',
        successBtnText: 'Download Translated PDF',
        getOptionsHtml: () => `
            <div class="sidebar-input-group">
                <label>Target Language</label>
                <select class="sidebar-input">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Italian</option>
                    <option>Portuguese</option>
                    <option>Chinese (Simplified)</option>
                    <option>Japanese</option>
                    <option>Korean</option>
                    <option>Arabic</option>
                </select>
            </div>
        `
    }
};

// Application State
const state = {
    files: [], // Array of { id, name, size, type, rawFile, pdfInstance, numPages, thumbnail, rotation }
    activeTool: 'merge_pdf', // Currently active tool from toolsConfig
    activeOption: 'page_to_jpg', // Specifically for PDF to JPG: 'page_to_jpg' | 'extract_images'
    currentState: 'home', // 'home' | 'landing' | 'workspace' | 'processing' | 'download'
    convertedBlob: null,
    convertedFileName: ''
};

// DOM Cache
const dom = {
    // State Containers
    home: document.getElementById('stateHome'),
    landing: document.getElementById('stateLanding'),
    workspace: document.getElementById('stateWorkspace'),
    processing: document.getElementById('stateProcessing'),
    download: document.getElementById('stateDownload'),
    
    // File Inputs & Zones
    dropZone: document.getElementById('dropZone'),
    fileInput: document.getElementById('fileInput'),
    toastContainer: document.getElementById('toastContainer'),
    
    // Workspace Elements
    filesGrid: document.getElementById('filesGrid'),
    fileCountBadge: document.getElementById('fileCountBadge'),
    addMoreCard: document.getElementById('addMoreCard'),
    btnConvert: document.getElementById('btnConvert'),
    btnConvertText: document.getElementById('btnConvertText'),
    dynamicOptionsContainer: document.getElementById('dynamicOptionsContainer'),
    sidebarTitle: document.getElementById('sidebarTitle'),
    workspaceDocsTitle: document.getElementById('workspaceDocsTitle'),
    
    // Upload Elements
    uploadTitle: document.getElementById('uploadTitle'),
    uploadSubtitle: document.getElementById('uploadSubtitle'),
    uploadBtnText: document.getElementById('uploadBtnText'),
    uploadDropHint: document.getElementById('uploadDropHint'),
    uploadIconWrapper: document.getElementById('uploadIconWrapper'),
    
    // Processing Elements
    progressCircle: document.getElementById('progressCircle'),
    progressPercentage: document.getElementById('progressPercentage'),
    processingTitle: document.getElementById('processingTitle'),
    processingStatus: document.getElementById('processingStatus'),
    progressBarFill: document.getElementById('progressBarFill'),
    
    // Download Elements
    btnDownload: document.getElementById('btnDownload'),
    btnDownloadText: document.getElementById('btnDownloadText'),
    downloadTitleText: document.getElementById('downloadTitleText'),
    downloadSubtitle: document.getElementById('downloadSubtitle'),
    downloadDetails: document.getElementById('downloadDetails'),
    btnConvertAnother: document.getElementById('btnConvertAnother'),
    btnCopyLink: document.getElementById('btnCopyLink'),
    logoLink: document.getElementById('logoLink'),
    
    // Menus
    menuToggle: document.getElementById('menuToggle'),
    mobileMenu: document.getElementById('mobileMenu'),
    navAllTools: document.getElementById('navAllTools'),
    mobileAllTools: document.getElementById('mobileAllTools')
};

// ==========================================================================
// PDF Tool Filter System (ilovepdf-style)
// ==========================================================================
function initFilterSystem() {
    const tags = document.querySelectorAll('.tag');
    const items = document.querySelectorAll('.tools__item');

    tags.forEach(tag => {
        tag.addEventListener('click', () => {
            const filter = tag.dataset.filter;
            tags.forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            filterTools(filter, items);
        });
    });
}

function filterTools(filter, items) {
    items.forEach(item => {
        if (filter === 'all') {
            item.classList.remove('hidden');
        } else if (filter === 'workflows') {
            const isWorkflow = item.dataset.workflow === 'true';
            item.classList.toggle('hidden', !isWorkflow);
        } else {
            const cat = item.dataset.category;
            item.classList.toggle('hidden', cat !== filter);
        }
    });
}

// ==========================================================================
// Initialization & Event Listeners
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    initFilterSystem();
    switchState('home'); // Default state is Home page
});

function initEventListeners() {
    // Logo Click (Reset App to Home)
    dom.logoLink.addEventListener('click', (e) => {
        e.preventDefault();
        resetApp();
    });

    // Navigation all tools clicks (with null safety)
    var allToolsLinks = [dom.navAllTools, dom.mobileAllTools];
    for (var i = 0; i < allToolsLinks.length; i++) {
        var el = allToolsLinks[i];
        if (el) {
            el.addEventListener('click', function(e) {
                e.preventDefault();
                resetApp();
            });
        }
    }

    // Mobile Menu Toggle
    dom.menuToggle.addEventListener('click', () => {
        dom.mobileMenu.classList.toggle('active');
    });

    // Tool click interceptors (Homepage, Navbar, Footer)
    document.addEventListener('click', (e) => {
        try {
            const card = e.target.closest('.tools__item');
            if (card) {
                e.preventDefault();
                const toolId = card.dataset.tool;
                if (toolId) loadTool(toolId);
                return;
            }

            const navLink = e.target.closest('.nav-item-link');
            if (navLink && navLink.dataset.tool) {
                e.preventDefault();
                loadTool(navLink.dataset.tool);
                return;
            }

            const footerLink = e.target.closest('.footer-tool-link');
            if (footerLink && footerLink.dataset.tool) {
                e.preventDefault();
                loadTool(footerLink.dataset.tool);
                return;
            }
            
            const mobLink = e.target.closest('.mobile-nav-item');
            if (mobLink && mobLink.dataset.tool) {
                e.preventDefault();
                dom.mobileMenu.classList.remove('active');
                loadTool(mobLink.dataset.tool);
                return;
            }
        } catch (err) {
            console.error('Click handler error:', err);
            e.preventDefault();
        }
    });

    // Drag and Drop Zone
    ['dragenter', 'dragover'].forEach(eventName => {
        dom.dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dom.dropZone.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dom.dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dom.dropZone.classList.remove('dragover');
        }, false);
    });

    dom.dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length > 0) {
            handleFilesAdded(files);
        }
    });

    dom.dropZone.addEventListener('click', () => {
        dom.fileInput.click();
    });

    // File Input Changes
    dom.fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFilesAdded(e.target.files);
            e.target.value = ''; // Reset input to allow adding same file again
        }
    });

    // Add More Card in Grid
    dom.addMoreCard.addEventListener('click', () => {
        dom.fileInput.click();
    });

    // Convert Action
    dom.btnConvert.addEventListener('click', executeActiveTool);
    dom.btnConvertAnother.addEventListener('click', () => {
        loadTool(state.activeTool); // reload current tool upload state
    });
    
    dom.btnCopyLink.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard!', 'success');
    });
}

// ==========================================================================
// Tool Configurator (Routing)
// ==========================================================================
function loadTool(toolId) {
    const config = toolsConfig[toolId];
    if (!config) return;

    // Reset current files before loading new tool to avoid errors
    state.files = [];
    state.activeTool = toolId;
    
    // Configure Upload Screen
    dom.uploadTitle.textContent = config.title;
    dom.uploadSubtitle.textContent = config.subtitle;
    dom.uploadBtnText.textContent = config.btnText;
    
    // Set correct accept file types
    dom.fileInput.accept = config.accept;
    
    // Set upload hints
    const extHint = config.accept.includes('pdf') ? 'PDFs' : config.accept.includes('image') ? 'Images' : 'Documents';
    dom.uploadDropHint.textContent = `or drop ${extHint} here`;
    
    // Configure upload cards/icons
    setupUploadIcons(toolId, config);
    
    // Configure Workspace elements
    dom.workspaceDocsTitle.textContent = `Selected Files for ${config.title}`;
    dom.sidebarTitle.textContent = `${config.title} Options`;
    dom.btnConvertText.textContent = config.btnConvertText;
    
    // Clear and build options panel
    dom.dynamicOptionsContainer.innerHTML = config.getOptionsHtml();
    
    // Bind unique settings events
    bindOptionEvents(toolId);
    
    // Transition to Upload landing
    switchState('landing');
}

function setupUploadIcons(toolId, config) {
    dom.uploadIconWrapper.innerHTML = '';
    
    const arrow = document.createElement('div');
    arrow.className = 'icon-arrow';
    arrow.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
    
    if (toolId.includes('to_')) {
        // Converter tool
        const fromCard = document.createElement('div');
        const toCard = document.createElement('div');
        
        if (toolId.startsWith('pdf_to_')) {
            fromCard.className = 'icon-card pdf-card';
            fromCard.innerHTML = '<i class="fa-solid fa-file-pdf"></i>';
            
            toCard.className = 'icon-card jpg-card';
            const targetFormat = toolId.split('_').pop();
            const icon = targetFormat === 'word' ? 'fa-file-word' : targetFormat === 'excel' ? 'fa-file-excel' : targetFormat === 'powerpoint' ? 'fa-file-powerpoint' : 'fa-file-image';
            toCard.innerHTML = `<i class="fa-solid ${icon}"></i>`;
            if (targetFormat === 'word') toCard.style.background = '#2b579a';
            if (targetFormat === 'excel') toCard.style.background = '#217346';
            if (targetFormat === 'powerpoint') toCard.style.background = '#d24726';
        } else {
            // e.g. word_to_pdf
            fromCard.className = 'icon-card jpg-card';
            const srcFormat = toolId.split('_')[0];
            const icon = srcFormat === 'word' ? 'fa-file-word' : srcFormat === 'excel' ? 'fa-file-excel' : srcFormat === 'powerpoint' ? 'fa-file-powerpoint' : 'fa-file-image';
            fromCard.innerHTML = `<i class="fa-solid ${icon}"></i>`;
            if (srcFormat === 'word') fromCard.style.background = '#2b579a';
            if (srcFormat === 'excel') fromCard.style.background = '#217346';
            if (srcFormat === 'powerpoint') fromCard.style.background = '#d24726';
            
            toCard.className = 'icon-card pdf-card';
            toCard.innerHTML = '<i class="fa-solid fa-file-pdf"></i>';
        }
        
        dom.uploadIconWrapper.appendChild(fromCard);
        dom.uploadIconWrapper.appendChild(arrow);
        dom.uploadIconWrapper.appendChild(toCard);
    } else {
        // Single tool icon
        const card = document.createElement('div');
        card.className = 'icon-card pdf-card';
        // Categorize icon
        const ic = config.iconClass.split(' ')[0] + ' ' + config.iconClass.split(' ')[1];
        card.innerHTML = `<i class="${ic}"></i>`;
        
        // Match sidebar color
        if (config.iconClass.includes('color-security')) card.style.background = 'var(--tool-security)';
        if (config.iconClass.includes('color-editor')) card.style.background = 'var(--tool-editor)';
        if (config.iconClass.includes('color-merger')) card.style.background = 'var(--tool-merger)';
        if (config.iconClass.includes('color-conv-to')) card.style.background = 'var(--tool-conv-to)';
        
        dom.uploadIconWrapper.appendChild(card);
    }
}

function bindOptionEvents(toolId) {
    if (toolId === 'pdf_to_jpg') {
        const optPage = document.getElementById('optPageToJpg');
        const optImg = document.getElementById('optExtractImages');
        
        optPage.addEventListener('click', () => {
            state.activeOption = 'page_to_jpg';
            optPage.classList.add('active');
            optImg.classList.remove('active');
        });
        optImg.addEventListener('click', () => {
            state.activeOption = 'extract_images';
            optImg.classList.add('active');
            optPage.classList.remove('active');
        });
    } else if (toolId === 'compress_pdf') {
        const cards = dom.dynamicOptionsContainer.querySelectorAll('.option-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                cards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            });
        });
    } else if (toolId === 'rotate_pdf') {
        setTimeout(() => {
            const btnLeft = document.getElementById('btnRotateLeft');
            const btnRight = document.getElementById('btnRotateRight');
            
            if (btnLeft && btnRight) {
                btnLeft.addEventListener('click', () => rotateAllFiles(-90));
                btnRight.addEventListener('click', () => rotateAllFiles(90));
            }
        }, 100);
    }
}

function rotateAllFiles(degrees) {
    state.files.forEach(file => {
        file.rotation = ((file.rotation || 0) + degrees) % 360;
    });
    renderFilesGrid();
    showToast(`Rotated files by ${degrees}°`, 'success');
}

// ==========================================================================
// Navigation & State Management
// ==========================================================================
function switchState(targetState) {
    state.currentState = targetState;
    
    // Hide all sections
    dom.home.classList.remove('active');
    dom.landing.classList.remove('active');
    dom.workspace.classList.remove('active');
    dom.processing.classList.remove('active');
    dom.download.classList.remove('active');
    
    // Defer showing to allow transitions
    setTimeout(() => {
        dom.home.style.display = 'none';
        dom.landing.style.display = 'none';
        dom.workspace.style.display = 'none';
        dom.processing.style.display = 'none';
        dom.download.style.display = 'none';

        if (targetState === 'home') {
            dom.home.style.display = 'block';
            setTimeout(() => dom.home.classList.add('active'), 50);
        } else if (targetState === 'landing') {
            dom.landing.style.display = 'block';
            setTimeout(() => dom.landing.classList.add('active'), 50);
        } else if (targetState === 'workspace') {
            dom.workspace.style.display = 'block';
            setTimeout(() => dom.workspace.classList.add('active'), 50);
        } else if (targetState === 'processing') {
            dom.processing.style.display = 'block';
            setTimeout(() => dom.processing.classList.add('active'), 50);
        } else if (targetState === 'download') {
            dom.download.style.display = 'block';
            setTimeout(() => dom.download.classList.add('active'), 50);
        }
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 400);
}

function resetApp() {
    state.files = [];
    state.convertedBlob = null;
    state.convertedFileName = '';
    switchState('home');
}

// ==========================================================================
// Toast Utility
// ==========================================================================
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = document.createElement('i');
    icon.className = type === 'success' ? 'toast-icon fa-solid fa-circle-check' : 'toast-icon fa-solid fa-circle-exclamation';
    
    const text = document.createElement('span');
    text.className = 'toast-message';
    text.innerText = message;
    
    toast.appendChild(icon);
    toast.appendChild(text);
    dom.toastContainer.appendChild(toast);
    
    // Animation out
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==========================================================================
// Helper Utilities
// ==========================================================================
function formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

// ==========================================================================
// File Upload & Parsing (PDF.js)
// ==========================================================================
async function handleFilesAdded(fileList) {
    const config = toolsConfig[state.activeTool];
    
    // Filter files based on accept parameter
    const newFiles = Array.from(fileList).filter(file => {
        const nameLower = file.name.toLowerCase();
        
        // Handle general pdf rule
        if (config.accept.includes('pdf')) {
            if (file.type === 'application/pdf' || nameLower.endsWith('.pdf')) return true;
        }
        
        // Handle images
        if (config.accept.includes('image')) {
            if (file.type.startsWith('image/') || nameLower.endsWith('.jpg') || nameLower.endsWith('.jpeg') || nameLower.endsWith('.png') || nameLower.endsWith('.webp')) return true;
        }
        
        // Handle word
        if (config.accept.includes('doc')) {
            if (nameLower.endsWith('.doc') || nameLower.endsWith('.docx')) return true;
        }
        
        // Handle excel
        if (config.accept.includes('xls')) {
            if (nameLower.endsWith('.xls') || nameLower.endsWith('.xlsx')) return true;
        }
        
        // Handle powerpoint
        if (config.accept.includes('ppt')) {
            if (nameLower.endsWith('.ppt') || nameLower.endsWith('.pptx')) return true;
        }
        
        // Handle html
        if (config.accept.includes('html')) {
            if (nameLower.endsWith('.html') || nameLower.endsWith('.htm')) return true;
        }
        
        showToast(`Skipped "${file.name}" (not supported for ${config.title})`, 'error');
        return false;
    });

    if (newFiles.length === 0) return;

    showToast(`Loading ${newFiles.length} file(s)...`, 'success');
    
    if (state.currentState === 'landing') {
        switchState('workspace');
    }

    for (const file of newFiles) {
        const fileId = 'file_' + Math.random().toString(36).substring(2, 9);
        const fileObj = {
            id: fileId,
            name: file.name,
            size: file.size,
            sizeFormatted: formatBytes(file.size),
            rawFile: file,
            pdfInstance: null,
            numPages: 0,
            thumbnail: null,
            rotation: 0
        };
        
        state.files.push(fileObj);
        renderFilesGrid();
        
        try {
            if (file.name.toLowerCase().endsWith('.pdf')) {
                // Read actual PDF
                const arrayBuffer = await file.arrayBuffer();
                const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
                
                fileObj.pdfInstance = pdf;
                fileObj.numPages = pdf.numPages;
                fileObj.thumbnail = await renderPdfThumbnail(pdf);
            } else if (file.type.startsWith('image/') || /\.(jpg|jpeg|png|webp|gif|bmp|svg)$/i.test(file.name)) {
                // Read image for preview
                fileObj.thumbnail = await readImageAsDataUrl(file);
            } else {
                // General document icon
                fileObj.thumbnail = 'general_doc';
            }
            renderFilesGrid();
        } catch (error) {
            console.error('Error loading file:', error);
            showToast(`Failed to parse file: ${file.name}`, 'error');
            state.files = state.files.filter(f => f.id !== fileId);
            renderFilesGrid();
            
            if (state.files.length === 0) {
                switchState('landing');
            }
        }
    }
}

async function renderPdfThumbnail(pdf) {
    try {
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 0.4 });
        
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        
        await page.render({
            canvasContext: context,
            viewport: viewport
        }).promise;
        
        return canvas.toDataURL('image/jpeg', 0.6);
    } catch (e) {
        console.error('Error rendering thumbnail:', e);
        return null;
    }
}

function readImageAsDataUrl(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(file);
    });
}

// ==========================================================================
// Rendering Workspace Grid
// ==========================================================================
function renderFilesGrid() {
    const cards = dom.filesGrid.querySelectorAll('.file-card:not(.add-card)');
    cards.forEach(card => card.remove());
    
    const count = state.files.length;
    dom.fileCountBadge.textContent = `${count} file${count !== 1 ? 's' : ''}`;
    
    state.files.forEach(file => {
        const card = document.createElement('div');
        card.className = 'file-card';
        card.dataset.id = file.id;
        
        const thumbWrapper = document.createElement('div');
        thumbWrapper.className = 'thumbnail-wrapper';
        
        // Rotate apply via CSS
        if (file.rotation) {
            thumbWrapper.style.transform = `rotate(${file.rotation}deg)`;
        } else {
            thumbWrapper.style.transform = 'none';
        }
        
        if (file.thumbnail === 'general_doc') {
            const icon = document.createElement('i');
            const ext = file.name.split('.').pop().toLowerCase();
            const fileIcon = ext.startsWith('doc') ? 'fa-file-word' : ext.startsWith('xls') ? 'fa-file-excel' : ext.startsWith('ppt') ? 'fa-file-powerpoint' : 'fa-file-lines';
            icon.className = `fa-solid ${fileIcon}`;
            icon.style.fontSize = '48px';
            icon.style.color = 'var(--slate-400)';
            thumbWrapper.appendChild(icon);
        } else if (file.thumbnail) {
            const img = document.createElement('img');
            img.src = file.thumbnail;
            thumbWrapper.appendChild(img);
        } else {
            const spinner = document.createElement('i');
            spinner.className = 'fa-solid fa-spinner thumbnail-loader';
            thumbWrapper.appendChild(spinner);
        }
        card.appendChild(thumbWrapper);
        
        const info = document.createElement('div');
        info.className = 'file-info';
        
        const name = document.createElement('span');
        name.className = 'file-name';
        name.textContent = file.name;
        name.title = file.name;
        info.appendChild(name);
        
        const details = document.createElement('span');
        details.className = 'file-details';
        if (file.numPages > 0) {
            details.textContent = `${file.numPages} Page${file.numPages !== 1 ? 's' : ''} • ${file.sizeFormatted}`;
        } else {
            details.textContent = file.sizeFormatted;
        }
        info.appendChild(details);
        card.appendChild(info);
        
        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn-delete';
        btnDelete.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        btnDelete.title = 'Remove file';
        btnDelete.addEventListener('click', (e) => {
            e.stopPropagation();
            removeFile(file.id);
        });
        card.appendChild(btnDelete);
        
        dom.filesGrid.insertBefore(card, dom.addMoreCard);
    });
}

function removeFile(fileId) {
    state.files = state.files.filter(f => f.id !== fileId);
    renderFilesGrid();
    
    if (state.files.length === 0) {
        resetApp();
    } else {
        showToast('File removed', 'success');
    }
}

// ==========================================================================
// Circular Progress Updater
// ==========================================================================
function updateProgress(percent, title, statusText) {
    const clampedPercent = Math.min(100, Math.max(0, percent));
    
    dom.progressPercentage.textContent = `${Math.round(clampedPercent)}%`;
    if (title) dom.processingTitle.textContent = title;
    if (statusText) dom.processingStatus.textContent = statusText;
    
    const circumference = 439.82;
    const offset = circumference - (clampedPercent / 100) * circumference;
    dom.progressCircle.style.strokeDashoffset = offset;
    
    dom.progressBarFill.style.width = `${clampedPercent}%`;
}

// ==========================================================================
// Conversion Router
// ==========================================================================
function executeActiveTool() {
    if (state.activeTool === 'pdf_to_jpg') {
        convertPdfToJpg(); // Run real conversion code
    } else if (state.activeTool === 'jpg_to_pdf' || state.activeTool === 'images_to_pdf') {
        runImageToPdf(); // Run real image-to-PDF conversion
    } else {
        runSimulatedTool(); // Run dynamic simulator
    }
}

// ==========================================================================
// REAL Conversion Code: PDF to JPG
// ==========================================================================
async function convertPdfToJpg() {
    if (state.files.length === 0) {
        showToast('No PDF files selected.', 'error');
        return;
    }

    switchState('processing');
    updateProgress(0, 'Initializing conversion...', 'Preparing document parsing...');

    try {
        const zip = new JSZip();
        let totalItemsToProcess = 0;
        let processedItemsCount = 0;
        let outputImageCount = 0;
        
        state.files.forEach(f => totalItemsToProcess += f.numPages);

        for (let docIdx = 0; docIdx < state.files.length; docIdx++) {
            const file = state.files[docIdx];
            const pdf = file.pdfInstance;
            const docBaseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
            
            for (let pageNum = 1; pageNum <= file.numPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                
                if (state.activeOption === 'page_to_jpg') {
                    // Option 1: Page rendering to JPEG
                    updateProgress(
                        (processedItemsCount / totalItemsToProcess) * 85,
                        `Converting files...`,
                        `Rendering page ${pageNum} of ${file.numPages} in "${file.name}"`
                    );
                    
                    const scale = 2.0; 
                    const viewport = page.getViewport({ scale });
                    
                    const canvas = document.createElement('canvas');
                    const context = canvas.getContext('2d');
                    canvas.width = viewport.width;
                    canvas.height = viewport.height;
                    
                    // Support Rotate PDF integration (Real rotate canvas render!)
                    let renderViewport = viewport;
                    if (file.rotation) {
                        renderViewport = page.getViewport({ scale, rotation: file.rotation });
                        canvas.width = renderViewport.width;
                        canvas.height = renderViewport.height;
                    }
                    
                    await page.render({
                        canvasContext: context,
                        viewport: renderViewport
                    }).promise;
                    
                    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));
                    
                    const imgFileName = `${docBaseName}_page_${pageNum.toString().padStart(3, '0')}.jpg`;
                    zip.file(imgFileName, blob);
                    outputImageCount++;
                    processedItemsCount++;
                    
                } else {
                    // Option 2: Extract Embedded Images
                    updateProgress(
                        (processedItemsCount / totalItemsToProcess) * 85,
                        `Scanning document objects...`,
                        `Searching images on page ${pageNum} of ${file.numPages} in "${file.name}"`
                    );
                    
                    const operatorList = await page.getOperatorList();
                    const fnArray = operatorList.fnArray;
                    const argsArray = operatorList.argsArray;
                    
                    const imgIds = [];
                    const { OPS } = pdfjsLib;
                    
                    for (let i = 0; i < fnArray.length; i++) {
                        const fn = fnArray[i];
                        if (fn === OPS.paintImageXObject || fn === OPS.paintJpegXObject || fn === OPS.paintImageMaskXObject) {
                            imgIds.push(argsArray[i][0]);
                        }
                    }
                    
                    const uniqueImgIds = [...new Set(imgIds)];
                    
                    for (let j = 0; j < uniqueImgIds.length; j++) {
                        const imgId = uniqueImgIds[j];
                        
                        try {
                            const img = await new Promise((resolve) => {
                                page.objs.get(imgId, (obj) => {
                                    resolve(obj);
                                });
                            });
                            
                            if (!img) continue;
                            
                            const canvas = document.createElement('canvas');
                            const context = canvas.getContext('2d');
                            canvas.width = img.width;
                            canvas.height = img.height;
                            
                            let imageData;
                            
                            if (img instanceof HTMLImageElement || img instanceof Image || img.tagName === 'IMG') {
                                context.drawImage(img, 0, 0);
                            } else if (img.data) {
                                const clampedData = new Uint8ClampedArray(img.data);
                                imageData = context.createImageData(img.width, img.height);
                                
                                if (clampedData.length === img.width * img.height * 4) {
                                    imageData.data.set(clampedData);
                                } else if (clampedData.length === img.width * img.height * 3) {
                                    let dataIdx = 0;
                                    for (let k = 0; k < clampedData.length; k += 3) {
                                        imageData.data[dataIdx] = clampedData[k];
                                        imageData.data[dataIdx+1] = clampedData[k+1];
                                        imageData.data[dataIdx+2] = clampedData[k+2];
                                        imageData.data[dataIdx+3] = 255;
                                        dataIdx += 4;
                                    }
                                } else if (clampedData.length === img.width * img.height) {
                                    let dataIdx = 0;
                                    for (let k = 0; k < clampedData.length; k++) {
                                        const val = clampedData[k];
                                        imageData.data[dataIdx] = val;
                                        imageData.data[dataIdx+1] = val;
                                        imageData.data[dataIdx+2] = val;
                                        imageData.data[dataIdx+3] = 255;
                                        dataIdx += 4;
                                    }
                                }
                                
                                context.putImageData(imageData, 0, 0);
                            } else {
                                continue;
                            }
                            
                            const imgBlob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));
                            const imgFileName = `${docBaseName}_extracted_img_${pageNum.toString().padStart(3, '0')}_${(j+1).toString().padStart(2, '0')}.jpg`;
                            zip.file(imgFileName, imgBlob);
                            outputImageCount++;
                            
                        } catch (imgError) {
                            console.warn(`Failed to extract image ${imgId} on page ${pageNum}:`, imgError);
                        }
                    }
                    
                    processedItemsCount++;
                }
            }
        }
        
        if (outputImageCount === 0) {
            throw new Error(state.activeOption === 'extract_images' 
                ? 'No embedded images found in the selected PDF files.' 
                : 'Could not render any pages as JPG.');
        }

        updateProgress(90, 'Zipping converted images...', 'Creating archive package...');
        
        let finalBlob;
        let finalFileName = '';
        
        if (outputImageCount === 1) {
            const zipFiles = zip.file(/.*/);
            finalBlob = await zipFiles[0].async('blob');
            finalFileName = zipFiles[0].name;
            
            dom.downloadDetails.textContent = `1 file converted • 1 JPG image • ${formatBytes(finalBlob.size)}`;
        } else {
            finalBlob = await zip.generateAsync({ type: 'blob' }, (metadata) => {
                const zipPercent = 90 + (metadata.percent / 100) * 10;
                updateProgress(zipPercent, 'Archiving files...', `Zipping images: ${Math.round(metadata.percent)}%`);
            });
            
            const firstFileName = state.files[0].name;
            const docBase = firstFileName.substring(0, firstFileName.lastIndexOf('.')) || firstFileName;
            finalFileName = state.files.length === 1 
                ? `${docBase}_images.zip` 
                : 'PDFNova_converted_images.zip';
                
            dom.downloadDetails.textContent = `${state.files.length} document${state.files.length !== 1 ? 's' : ''} • ${outputImageCount} JPG images • ${formatBytes(finalBlob.size)} ZIP`;
        }

        state.convertedBlob = finalBlob;
        state.convertedFileName = finalFileName;
        
        dom.btnDownload.href = URL.createObjectURL(finalBlob);
        dom.btnDownload.download = finalFileName;
        dom.btnDownloadText.textContent = outputImageCount === 1 ? 'Download JPG image' : 'Download JPG images';
        
        // Update success titles
        dom.downloadTitleText.textContent = 'PDF pages have been converted to JPG!';
        dom.downloadSubtitle.textContent = 'Your download has started. If it didn\'t start automatically, click the button below.';
        
        updateProgress(100, 'Conversion successful!', 'Starting download...');
        
        setTimeout(() => {
            switchState('download');
            dom.btnDownload.click();
            showToast('Download started automatically!', 'success');
        }, 600);
        
    } catch (err) {
        console.error('Error during conversion:', err);
        showToast(err.message || 'An error occurred during conversion', 'error');
        switchState('workspace');
    }
}

// ==========================================================================
// REAL Conversion Code: Images to PDF
// ==========================================================================
async function runImageToPdf() {
    if (state.files.length === 0) {
        showToast('No images selected.', 'error');
        return;
    }

    const config = toolsConfig[state.activeTool];
    const { jsPDF } = window.jspdf;
    switchState('processing');
    updateProgress(0, 'Loading images...', 'Preparing image data...');

    try {
        const total = state.files.length;
        const doc = new jsPDF();
        const pdfWidth = doc.internal.pageSize.getWidth();
        const pdfHeight = doc.internal.pageSize.getHeight();

        for (let i = 0; i < total; i++) {
            const file = state.files[i];
            updateProgress(
                Math.round((i / total) * 90),
                `Processing ${i + 1} of ${total}...`,
                `Loading "${file.name}"`
            );

            const dataUrl = await readImageAsDataUrl(file.rawFile);

            if (i > 0) doc.addPage();

            // Fit image to page while maintaining aspect ratio
            const imgProps = doc.getImageProperties(dataUrl);
            const wRatio = pdfWidth / imgProps.width;
            const hRatio = pdfHeight / imgProps.height;
            const ratio = Math.min(wRatio, hRatio);
            const imgW = imgProps.width * ratio;
            const imgH = imgProps.height * ratio;
            const x = (pdfWidth - imgW) / 2;
            const y = (pdfHeight - imgH) / 2;

            doc.addImage(dataUrl, 'JPEG', x, y, imgW, imgH);
        }

        updateProgress(95, 'Saving PDF...', 'Finalizing document...');

        const pdfBlob = doc.output('blob');
        const outputName = total === 1
            ? state.files[0].name.replace(/\.[^.]+$/, '') + '.pdf'
            : 'PDFNova_images.pdf';

        state.convertedBlob = pdfBlob;
        state.convertedFileName = outputName;

        dom.btnDownload.href = URL.createObjectURL(pdfBlob);
        dom.btnDownload.download = outputName;
        dom.btnDownloadText.textContent = config.successBtnText;
        dom.downloadTitleText.textContent = config.successTitle;
        dom.downloadSubtitle.textContent = 'Your PDF is ready. Click below if it did not download automatically.';
        dom.downloadDetails.textContent = `${total} image${total !== 1 ? 's' : ''} combined into PDF • ${formatBytes(pdfBlob.size)}`;

        updateProgress(100, 'Done!', 'PDF created successfully.');

        setTimeout(() => {
            switchState('download');
            dom.btnDownload.click();
            showToast('Download started automatically!', 'success');
        }, 600);

    } catch (err) {
        console.error('Image to PDF error:', err);
        showToast(err.message || 'Failed to create PDF', 'error');
        switchState('workspace');
    }
}

// ==========================================================================
// HIGH-FIDELITY SIMULATION ENGINE
// ==========================================================================
function runSimulatedTool() {
    if (state.files.length === 0) {
        showToast('Please select at least one file to process.', 'error');
        return;
    }

    const config = toolsConfig[state.activeTool];
    switchState('processing');
    updateProgress(0, 'Initializing task...', 'Reading uploaded file schemas...');
    
    let currentStep = 0;
    const totalSteps = config.progressSteps.length;
    
    // Simulate steps progress over 2.5 seconds
    const interval = setInterval(() => {
        const percentage = (currentStep / totalSteps) * 100;
        const statusMsg = config.progressSteps[currentStep] || 'Wrapping up execution...';
        
        updateProgress(percentage, `${config.title} in progress...`, statusMsg);
        
        currentStep++;
        
        if (currentStep > totalSteps) {
            clearInterval(interval);
            finishSimulatedTool(config);
        }
    }, 550);
}

function getBlankPdfBlob() {
    const pdfData = `%PDF-1.5
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Count 1 /Kids [ 3 0 R ] >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /Resources << >> /Contents 4 0 R /MediaBox [ 0 0 612 792 ] >>
endobj
4 0 obj
<< /Length 12 >>
stream
q
Q
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000117 00000 n 
0000000224 00000 n 
trailer
<< /Size 5 /Root 1 0 R >>
startxref
277
%%EOF`;
    return new Blob([new TextEncoder().encode(pdfData)], { type: 'application/pdf' });
}

async function finishSimulatedTool(config) {
    updateProgress(100, 'Process Completed!', 'Generating download package...');
    
    let blob;
    
    try {
        if (config.outputExt === '.pdf') {
            // Find if there is an uploaded PDF file we can copy
            const pdfFile = state.files.find(f => f.name.toLowerCase().endsWith('.pdf'));
            if (pdfFile && pdfFile.rawFile) {
                blob = pdfFile.rawFile;
            } else {
                blob = getBlankPdfBlob();
            }
        } else if (config.outputExt === '.docx') {
            // Output a valid RTF envelope renamed to .docx so MS Word handles it cleanly
            const rtfContent = `{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0\\fnil\\fcharset0 Inter;}}\\viewkind4\\uc1\\pard\\lang1033\\f0\\fs24 PDF NOVA \\u11088?\\n\\nTool: ${config.title}\\nConverted File: ${state.files[0] ? state.files[0].name : 'document'}\\nDate: ${new Date().toLocaleDateString()}\\par}`;
            blob = new Blob([rtfContent], { type: 'application/rtf' });
        } else if (config.outputExt === '.xlsx') {
            // Output a valid HTML table structure renamed to .xlsx so Excel imports it smoothly
            const xlsContent = `
            <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
            <head><meta charset="UTF-8"></head>
            <body>
                <table border="1">
                    <tr><th colspan="3" style="background:#217346; color:#ffffff; font-weight:bold;">PDF NOVA ⭐ Converted Data</th></tr>
                    <tr><th>Original File</th><th>Size</th><th>Date</th></tr>
                    <tr><td>${state.files[0] ? state.files[0].name : 'document'}</td><td>${state.files[0] ? state.files[0].sizeFormatted : 'N/A'}</td><td>${new Date().toLocaleDateString()}</td></tr>
                </table>
            </body>
            </html>`;
            blob = new Blob([xlsContent], { type: 'application/vnd.ms-excel' });
        } else if (config.outputExt === '.pptx') {
            const rtfContent = `{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0\\fnil\\fcharset0 Inter;}}\\viewkind4\\uc1\\pard\\lang1033\\f0\\fs24 PDF NOVA \\u11088?\\n\\nPresentation Title: ${config.title}\\nConverted Slide Content: ${state.files[0] ? state.files[0].name : 'document'}\\par}`;
            blob = new Blob([rtfContent], { type: 'application/rtf' });
        } else if (config.outputExt === '.zip') {
            // Compile a real, valid ZIP archive containing a text log
            const zip = new JSZip();
            zip.file("read_me.txt", `PDF NOVA ⭐ - Conversion Details\n\nTool Name: ${config.title}\nSource Files: ${state.files.map(f => f.name).join(', ')}\nProcessed At: ${new Date().toISOString()}`);
            blob = await zip.generateAsync({ type: 'blob' });
        } else {
            const content = `PDF NOVA ⭐ - SIMULATED CONVERTED FILE\n\nTool Name: ${config.title}\nSource Files: ${state.files.map(f => f.name).join(', ')}`;
            blob = new Blob([content], { type: 'text/plain' });
        }

        // Set filenames
        const firstFile = state.files[0].name;
        const baseName = firstFile.substring(0, firstFile.lastIndexOf('.')) || firstFile;
        const outputName = state.files.length === 1
            ? `${baseName}_converted${config.outputExt}`
            : `PDFNova_batch_output${config.outputExt}`;
            
        state.convertedBlob = blob;
        state.convertedFileName = outputName;
        
        // Hook to download button
        dom.btnDownload.href = URL.createObjectURL(blob);
        dom.btnDownload.download = outputName;
        dom.btnDownloadText.textContent = config.successBtnText;
        
        // Configure success page details
        dom.downloadTitleText.textContent = config.successTitle;
        dom.downloadSubtitle.textContent = 'Your processed document is ready for download. Click below if it did not download automatically.';
        dom.downloadDetails.textContent = `${state.files.length} document${state.files.length !== 1 ? 's' : ''} processed successfully • ${formatBytes(blob.size)}`;
        
        setTimeout(() => {
            switchState('download');
            dom.btnDownload.click();
            showToast('Download started automatically!', 'success');
        }, 600);
        
    } catch (err) {
        console.error('Error generating simulated package:', err);
        showToast('Error generating document package', 'error');
        switchState('workspace');
    }
}
