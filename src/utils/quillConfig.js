// Quill color configuration modules and formats

// Quill modules for Rich Text Editor (LTR - English)
export const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "unordered" }],
    ["link", "image"],
    ["clean"],
    // Text color and background color pickers
    [{ color: [] }, { background: [] }],
  ],
};

// Quill formats for English/LTR
export const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "link",
  "image",
  "color",
  "background",
];

// RTL Quill modules for Arabic text
export const rtlModules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "unordered" }],
    ["link", "image"],
    ["clean"],
    // Text color and background color pickers
    [{ color: [] }, { background: [] }],
  ],
};

// RTL Quill formats
export const rtlFormats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "link",
  "image",
  "color",
  "background",
];