# Receipt Management System

A frontend mockup for a system that allows users to login, upload receipts, extract information, and handle vendor mappings. The system also provides functionality to rename files in Dropbox based on extracted receipt data.

## Features

- **Simple Login**: Users can log in with just a username
- **Receipt Upload**: Upload receipt images or PDFs
- **Information Extraction**: Extract key information from receipts:
  - Job Number
  - Vendor Name
  - Amount
  - Date
- **Vendor Mapping**: Manage vendor categories
  - Add new vendor mappings
  - Edit existing mappings
  - Delete mappings
  - Search functionality
- **File Renaming**: Rename files in Dropbox based on extracted receipt data
  - Format: JobNumber-VendorName-$Amount.pdf
  - Batch rename functionality

## Project Structure

```
receipt-management-system/
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── FileRenaming.jsx
│   │   ├── Login.jsx
│   │   ├── UploadReceipt.jsx
│   │   └── VendorMapping.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Tech Stack

- **React**: Frontend library
- **React Router**: Navigation and routing
- **React Dropzone**: File upload functionality
- **React Icons**: Icon library
- **Tailwind CSS**: Styling
- **Vite**: Build tool

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Build for production:
   ```
   npm run build
   ```

## Usage Flow

1. **Login**: Enter a username to access the system
2. **Dashboard**: View recent activities and access main features
3. **Upload Receipt**: Upload a receipt to extract information
4. **Vendor Mapping**: Manage vendor categories
   - If a vendor mapping exists, it will be automatically applied
   - If no mapping exists, you'll be prompted to create one
5. **File Renaming**: Rename files in Dropbox based on extracted data

## Notes

- This is a frontend mockup only, with no actual backend integration
- File operations are simulated and do not actually interact with Dropbox
- Receipt information extraction is mocked with sample data
