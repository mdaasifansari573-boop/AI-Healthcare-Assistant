
// =====================================================
// Image Review Demo
// Allows users to select and preview a medical image
// locally in their browser.
//
// Note: This page does not perform medical AI analysis
// or upload images to a server.
// =====================================================

// Import React hooks
import {
  useRef,
  useState,
  useEffect,
} from "react";

// Import icons from Lucide React
import {
  FileImage,
  Upload,
  X,
  FileCheck2,
} from "lucide-react";

// Import reusable UI components
import {
  PageHeading,
  Panel,
  Badge,
} from "../components/UI.jsx";


// =====================================================
// Main ImageReview Component
// =====================================================

export default function ImageReview() {

  // ---------------------------------------------------
  // 1. State and References
  // ---------------------------------------------------

  // Reference to the hidden file input
  const input = useRef(null);

  // Stores the selected image's temporary browser URL
  const [url, setUrl] = useState("");

  // Stores the selected image filename
  const [name, setName] = useState("");

  // Controls the demo completion message
  const [status, setStatus] = useState(false);

  // Stores file validation errors
  const [error, setError] = useState("");


  // ---------------------------------------------------
  // 2. Clean Up Temporary Image URL
  // ---------------------------------------------------

  // Release the previous object URL when the image changes
  // or when the component is removed from the page.
  useEffect(() => {
    return () => {
      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [url]);


  // ---------------------------------------------------
  // 3. Handle Image Selection
  // ---------------------------------------------------

  function choose(file) {

    // Stop if no file was selected
    if (!file) return;

    // Clear previous validation errors
    setError("");

    // Validate the selected file type
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setError("Please choose a PNG, JPG, or WEBP image.");
      return;
    }

    // Create a temporary browser URL for the image
    setUrl((oldUrl) => {
      if (oldUrl) {
        URL.revokeObjectURL(oldUrl);
      }

      return URL.createObjectURL(file);
    });

    // Store the selected image filename
    setName(file.name);

    // Reset the demo status
    setStatus(false);
  }


  // ---------------------------------------------------
  // 4. Remove Selected Image
  // ---------------------------------------------------

  function remove() {

    // Clear the selected image
    setUrl("");

    // Clear the filename
    setName("");

    // Reset the demo status
    setStatus(false);

    // Reset the file input so the same file can be selected again
    if (input.current) {
      input.current.value = "";
    }

    // Clear any existing error
    setError("");
  }


  // ===================================================
  // 5. Main User Interface
  // ===================================================

  return (
    <div>

      {/* Page heading and description */}
      <PageHeading
        eyebrow="Local file preview"
        title="Image review demo"
        description="Upload an image to preview it in your browser. No server upload or medical image analysis occurs."
      />


      {/* Main image review panel */}
      <Panel className="p-5 sm:p-7">

        {/* ---------------------------------------------
            6. Hidden File Input
        --------------------------------------------- */}

        <input
          ref={input}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => choose(e.target.files?.[0])}
        />


        {/* ---------------------------------------------
            7. Image Upload Section
        --------------------------------------------- */}

        {!url ? (

          // Display upload area when no image is selected
          <button
            onClick={() => input.current?.click()}
            className="flex min-h-64 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 p-6 text-center transition hover:border-indigo-400 hover:bg-indigo-50"
          >

            {/* Upload icon */}
            <div className="rounded-2xl bg-white p-4 text-indigo-600 shadow-sm">
              <Upload size={27} />
            </div>

            {/* Upload instructions */}
            <p className="mt-4 text-sm font-bold text-slate-800">
              Choose an image to preview
            </p>

            <p className="mt-1 text-xs text-slate-500">
              PNG, JPG, or WEBP
            </p>

          </button>

        ) : (

          // Display image preview and details after selection
          <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">


            {/* =========================================
                8. Image Preview Section
            ========================================= */}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">

              {/* Display selected image */}
              <img
                src={url}
                alt="Selected local preview"
                className="max-h-[480px] w-full rounded-xl object-contain"
              />


              {/* Image filename and remove button */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">

                {/* Selected filename */}
                <span className="max-w-[70%] truncate text-xs text-slate-500">
                  {name}
                </span>

                {/* Remove selected image */}
                <button
                  onClick={remove}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  <X size={14} />
                  Remove
                </button>

              </div>

            </div>


            {/* =========================================
                9. Image Information Section
            ========================================= */}

            <div className="rounded-2xl border border-slate-200 p-5">

              {/* Preview information heading */}
              <div className="flex items-center gap-3">

                {/* File icon */}
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <FileImage size={21} />
                </div>

                {/* Section title */}
                <div>
                  <h2 className="font-bold text-slate-900">
                    Preview details
                  </h2>

                  <p className="text-xs text-slate-500">
                    Local browser session
                  </p>
                </div>

              </div>


              {/* Image loading status */}
              <div className="mt-4">
                <Badge tone="blue">
                  Image loaded
                </Badge>
              </div>


              {/* Image preview explanation */}
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Your selected file is displayed for interface testing
                only. The frontend does not determine whether an image
                is normal or abnormal.
              </p>


              {/* ---------------------------------------
                  10. Demo Status Button
              --------------------------------------- */}

              <button
                onClick={() => setStatus(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700"
              >
                <FileCheck2 size={17} />
                Show demo status
              </button>


              {/* Display completion message */}
              {status && (
                <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600">
                  Preview complete. No model inference was run.
                  Have medical images reviewed by a qualified professional.
                </p>
              )}

            </div>

          </div>

        )}


        {/* ---------------------------------------------
            11. File Validation Error
        --------------------------------------------- */}

        {error && (
          <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

      </Panel>

    </div>
  );
}
