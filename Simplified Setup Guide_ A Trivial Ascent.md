# **Simplified Setup Guide: A Trivial Ascent (Apps Script QR Codes)** 

This guide combines steps from previous setup files and focuses on verifying core functions step-by-step before adding complexity. This version uses Google Apps Script to generate QR codes instead of a direct formula. The script has been enhanced to use a backup QR code generation service if the primary one is unavailable. 

# **Phase 1: Initial Google Drive & Sheet Setup** 

1. **Create Master Folder:** In Google Drive, create a new folder named "A Trivial Ascent Master". (You can create subfolders for Docs later if desired). 

2. **Create Master Sheet:** Inside the master folder, create a new Google Sheet. Name it "ATA-MasterSheet". 

# **Phase 2: Set Up Your** **_First_ Category Sheet** 

_(Focus on getting one category working perfectly before adding others)_ 

1. **Create Tab:** Rename the first sheet tab to your first category name (e.g., "Really Fake News"). 

2. **Add Core Column Headers:** In row 1, add these headers: 

   - A1: ID 

   - B1: Question Doc URL 

   - C1: Short Answer 

   - D1: QR Code (This column will be populated by the script) 

   - E1: Difficulty 

   - F1: Status 

3. **ID Formula:** In cell A2, enter the formula for this category. Example for "Really Fake News": =CONCATENATE("RFN-", ROW()-1) 

4. **Drag ID Formula Down:** Select cell A2, then drag the small blue square (fill handle) at the bottom right corner down a few rows to copy the formula. 

# **Phase 3: Add the QR Code Generator Script** 

1. **Open Script Editor:** In your Google Sheet, go to the menu: Extensions > Apps Script. This will open a new browser tab with the script editor. 

2. **Clear Existing Code:** Delete any placeholder code (like function myFunction() { ... }) in the editor. 

3. **Paste Script Code:** Copy the entire script code below and paste it into the script editor. /** * Configuration: Set the column numbers for URL and QR Code. 

   - Column A = 1, B = 2, C = 3, D = 4, etc. 

   - */ 

const URL_COLUMN = 2; // Column B contains the URL const QR_CODE_COLUMN = 4; // Column D is where the QR code image will be placed const HEADER_ROWS = 1; // Number of header rows to skip 

/** 

* Creates a custom menu in the Google Sheet UI to run the QR code generator. */ 

function onOpen() { 

SpreadsheetApp.getUi() .createMenu('QR Code Tools') .addItem('Generate/Update QR Codes for This Sheet', 'generateQRCodesForActiveSheet') .addToUi(); } 

/** 

* Generates QR codes for all rows with URLs in the active sheet. 

- It fetches the URL from URL_COLUMN and inserts the QR code image into QR_CODE_COLUMN. * Tries a primary API and falls back to a secondary API if the first fails. 

*/ 

function generateQRCodesForActiveSheet() { const sheet = SpreadsheetApp.getActiveSheet(); const range = sheet.getDataRange(); const values = range.getValues(); const ui = SpreadsheetApp.getUi(); 

// Start processing below the header rows 

for (let i = HEADER_ROWS; i < values.length; i++) { 

const urlValue = values[i][URL_COLUMN - 1]; // Adjust index for 0-based array const qrCell = sheet.getRange(i + 1, QR_CODE_COLUMN); // Get the cell for the QR code 

// Clear existing QR code and reset row height first qrCell.clearContent(); 

// sheet.setRowHeight(i + 1, sheet.getDefaultRowHeight()); // Optional: reset row height 

if (urlValue && typeof urlValue === 'string' && urlValue.trim() !== '') { const encodedUrl = encodeURIComponent(urlValue.trim()); let qrCodeServiceUrlToUseInFormula; 

let attemptSuccess = false; 

// --- Try Primary QR Code API: api.qrserver.com --- 

const primaryQrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=$ {encodedUrl}`; Logger.log(`Row ${i + 1}: Attempting Primary API: ${primaryQrApiUrl}`); try { 

const response = UrlFetchApp.fetch(primaryQrApiUrl, { muteHttpExceptions: true, validateHttpsCertificates: true }); 

if (response.getResponseCode() === 200 && 

response.getBlob().getContentType().startsWith("image/")) { qrCodeServiceUrlToUseInFormula = primaryQrApiUrl; attemptSuccess = true; Logger.log(`Row ${i + 1}: Primary API success for URL: ${urlValue}`); } else { Logger.log(`Row ${i + 1}: Primary API failed. Status: ${response.getResponseCode()}, ContentType: ${response.getBlob().getContentType()}. URL: ${urlValue}`); } } catch (e) { Logger.log(`Row ${i + 1}: Error fetching from Primary API for URL: ${urlValue}. Error: $ {e.message}`); } 

// --- If Primary API failed, try Secondary QR Code API: chart.googleapis.com --if (!attemptSuccess) { const secondaryQrApiUrl = `https://chart.googleapis.com/chart?chs=150x150&cht=qr&chl=$ {encodedUrl}`; Logger.log(`Row ${i + 1}: Attempting Secondary API: ${secondaryQrApiUrl}`); try { const response = UrlFetchApp.fetch(secondaryQrApiUrl, { muteHttpExceptions: true, validateHttpsCertificates: true }); if (response.getResponseCode() === 200 && response.getBlob().getContentType().startsWith("image/")) { qrCodeServiceUrlToUseInFormula = secondaryQrApiUrl; attemptSuccess = true; Logger.log(`Row ${i + 1}: Secondary API success for URL: ${urlValue}`); } else { 

Logger.log(`Row ${i + 1}: Secondary API failed. Status: ${response.getResponseCode()}, ContentType: ${response.getBlob().getContentType()}. URL: ${urlValue}`); } } catch (e) { Logger.log(`Row ${i + 1}: Error fetching from Secondary API for URL: ${urlValue}. Error: $ {e.message}`); } } 

// --- Set formula if any API was successful --if (qrCodeServiceUrlToUseInFormula) { try { qrCell.setFormula(`=IMAGE("${qrCodeServiceUrlToUseInFormula}", 4, 150, 150)`); sheet.setRowHeight(i + 1, 150); // Set row height to fit image } catch (e_formula) { 

Logger.log(`Row ${i + 1}: Error setting IMAGE formula for URL: ${urlValue}. Error: $ {e_formula.message}`); 

qrCell.setValue("Error setting formula"); } 

} else { Logger.log(`Row ${i + 1}: Both QR APIs failed for URL: ${urlValue}.`); qrCell.setValue("QR Gen Failed (Both APIs)"); } 

} else { 

// If URL is blank or not a string, ensure QR cell is also blank if (urlValue !== undefined && urlValue !== null && urlValue !== "") { // Log if there's some non- 

string content 

Logger.log(`Row ${i+1}: URL_COLUMN contains non-string or unexpected data: ${urlValue}`); } 

// qrCell.clearContent() was already called at the start of the loop iteration. } 

Utilities.sleep(200); // Pause to be respectful to APIs and avoid rate limits 

} 

ui.alert('QR Code Generation Complete', 'Finished processing all rows for this sheet. Check logs for any errors (Extensions > Apps Script > Executions).', ui.ButtonSet.OK); } 

4. **Save Script:** Click the floppy disk icon (Save project). Give the script a name when prompted (e.g., "QR Code Generator"). 

5. **Grant Permissions:** You might need to refresh your Google Sheet. The first time you try to run the script (either directly from the editor or via the custom menu), Google will ask for authorization. 

   - A dialog box "Authorization Required" will appear. Click "Continue". 

   - Choose your Google account. 

   - You might see a screen saying "Google hasn’t verified this app". Click "Advanced", then click "Go to [Your Script Name] (unsafe)". 

   - Review the permissions the script needs (accessing external services like the QR API, modifying your spreadsheet) and click "Allow". 

# **Phase 4: Create and Link Your** **_First_ Question Doc** 

1. **Create Doc:** Create a new Google Doc for your first question. Add the question/answer content. 

2. **Set Sharing:** Click the "Share" button in the Doc. Change the access from "Restricted" to **"Anyone with the link"** can **"View"** . This is essential. 

3. **Copy URL:** Copy the complete URL from the browser's address bar for this Doc. 

4. **Paste URL Cleanly:** Go back to your Sheet. Select cell B2. Paste the URL. **Critically important:** Ensure there are NO extra spaces before https:// or after the end of the link. 

# **Phase 5: Generate & Verify!** 

1. **Run Script:** Refresh your Google Sheet page (if you haven't already). A new menu item "QR Code Tools" should appear. Click QR Code Tools > Generate/Update QR Codes for This Sheet. 

2. **Check QR Code Cell (D2):** The script will run. After it finishes (you'll see a confirmation pop-up), check cell D2. Does the QR code image appear? (It might take a second to load). The script automatically sets the row height. If it says "QR Gen Failed (Both APIs)", check the script logs (Extensions > Apps Script > Executions) for details. 

3. **Scan QR Code:** Use your phone to scan the QR code directly from your screen. Does it open the correct Google Doc? 

4. **Troubleshoot (If Needed):** 

   - Did you grant permissions correctly? Try running again. 

   - Is the URL in B2 correct and without extra spaces? 

   - Are the Doc sharing settings correct ("Anyone with link can view")? 

   - Check the script logs (Extensions > Apps Script > Executions) for any errors, especially if QR codes are not generating or show an error message. 

# **Phase 6: Add Enhancements** 

1. **Data Validation:** Set up dropdown lists for Difficulty (Column E) and Status (Column F). 

   - Select column E > Data > Data validation > Add rule > Criteria: Dropdown > Add options: Easy, Medium, Hard. 

   - Select column F > Data > Data validation > Add rule > Criteria: Dropdown > Add options: Active, Review, Retired. 

2. **Add Other Columns:** Add category-specific columns if needed (e.g., Release Year, Media Type for RFN). Fill in the Short Answer in C2. 

3. **Updating QR Codes:** If you change a URL in column B, simply run the script again (QR Code Tools > Generate/Update QR Codes for This Sheet) to update the corresponding QR code in column D. 

# **Phase 7: Expand to Other Categories & Dashboard** 

1. **Repeat:** Once your first category sheet is working perfectly: 

   - Duplicate the tab (Right-click tab name > Duplicate) or manually set up the next category sheet, adjusting the ID formula prefix (e.g., "WTS-" for What The Spell). 

   - Add URLs to column B on the new sheet. 

   - Navigate to the new sheet tab. 

   - Run the script again (QR Code Tools > Generate/Update QR Codes for This Sheet) to generate QR codes _for that specific sheet_ . 

   - Repeat the testing process (Phase 5) for the first entry on each new sheet. 

2. **Set Up Dashboard (Last):** 

   - Create a "Dashboard" tab. 

   - Add headers like Category, Total Questions, Active Questions. 

   - Use simple formulas referencing the other tabs _within the same sheet file_ . Examples for "Really Fake News": 

      - Total Questions: =COUNTA('Really Fake News'!A2:A) (Counts non-empty ID cells) 

      - Active Questions: =COUNTIFS('Really Fake News'!F:F, "Active") 

      - _(Avoid IMPORTRANGE unless your category sheets MUST be in separate files, as it adds_ 

_complexity)_ . 

# **Phase 8: Managing Printable QR Codes** 

This phase is for preparing and managing a physical set of QR codes for your activity. 

1. **Create "Printable QR Codes" Tab:** 

   - In your "ATA-Master-Sheet", create a new sheet tab. 

   - Name it something clear, like "Printable QR Codes" or "QR Inventory". 

2. **Set Up Columns:** 

   - In Row 1, add headers like: 

      - A1: ID 

      - B1: QR Code Image 

      - C1: Category (Optional, but helpful if you have multiple categories) 

      - D1: Status (Optional, e.g., "Printed", "Used") 

3. **Populate the Printable Sheet:** 

   - **Navigate to a Category Sheet** (e.g., "Really Fake News") where QR codes have been generated by the script (in Column D). 

   - **Select Data:** For each QR code you want to print, select the cell containing its ID (e.g., A2) and the cell containing the QR Code image (e.g., D2). You can select multiple pairs. 

   - **Copy:** Copy the selected cells (Ctrl+C or Cmd+C). 

   - **Paste into "Printable QR Codes" Sheet:** 

      - Go to your "Printable QR Codes" sheet. 

      - Select the starting cell where you want to paste the ID (e.g., A2). 

      - Paste the data (Ctrl+V or Cmd+V). The ID and the QR Code (which is an =IMAGE(...) formula) should paste correctly. 

      - If you're including the Category, manually enter it or copy/paste it from the category sheet. 

4. **Format for Printing:** 

   - Adjust column widths and row heights on the "Printable QR Codes" sheet to make the QR codes a good size for printing and scanning. 

   - You might want to add borders or arrange them in a grid for easy cutting. 

5. **Print and Use:** 

   - Print the "Printable QR Codes" sheet. 

   - As QR codes are used in your activity, you can physically cross them off your printed list or update the optional "Status" column in your sheet. 

6. **Refreshing and Adding New Codes:** 

   - When you add new questions/URLs to your category sheets and generate new QR codes using the script: 

      - Repeat step 3 to copy the new IDs and QR Code images to your "Printable QR Codes" sheet. 

      - ■ You can then print an updated list or just the new additions. 

   - This method allows you to have a "master inventory" of printable codes and easily track which ones are in play. 

# **Key Reminders:** 

- **Clean URLs:** Always paste URLs into column B without leading/trailing spaces. 

- **Doc Sharing:** Docs MUST be shared "Anyone with link can view". 

- **Run Script:** Use the QR Code Tools menu to generate or update QR codes for the currently active sheet after adding/changing URLs. 

- **Permissions:** You only need to authorize the script once. 

- **Check Logs:** If QR codes aren't generating as expected, check the script execution logs (Extensions > Apps Script > Executions) for error messages from the QR code APIs. 

- **Printable Sheet is a Snapshot:** The "Printable QR Codes" sheet is best used as a snapshot for printing. Your category sheets remain the primary source for generating and managing the QR codes themselves. 

