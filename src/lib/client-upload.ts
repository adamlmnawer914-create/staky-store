export interface ClientUploadedFile {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  dataUrl: string;
}

const IMAGE_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
]);

const RASTER_ONLY_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
]);

const DOC_AND_IMAGE_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/pdf",
]);

export type UploadPreset = "logo" | "raster_image" | "reference_file";

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("تعذر قراءة الملف المحدد."));
    reader.readAsDataURL(file);
  });
}

/**
 * Optimizes large raster photos in-browser to crisp WebP (max 1280px) so multi-image uploads
 * complete rapidly even on slow mobile connections while preserving sharp detail and alpha.
 */
async function optimizeRasterImage(file: File, maxDim = 1280): Promise<{ dataUrl: string; mimeType: string; size: number }> {
  const rawDataUrl = await readFileAsDataUrl(file);
  if (typeof window === "undefined" || file.size <= 140 * 1024) {
    return { dataUrl: rawDataUrl, mimeType: file.type, size: file.size };
  }

  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      try {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve({ dataUrl: rawDataUrl, mimeType: file.type, size: file.size });
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const webpUrl = canvas.toDataURL("image/webp", 0.84);
        if (webpUrl.startsWith("data:image/webp;base64,")) {
          const base64Len = webpUrl.length - "data:image/webp;base64,".length;
          const approxBytes = Math.ceil((base64Len * 3) / 4);
          if (approxBytes < file.size) {
            const baseName = file.name.replace(/\.[^.]+$/, "");
            resolve({
              dataUrl: webpUrl,
              mimeType: "image/webp",
              size: approxBytes,
            });
            void baseName;
            return;
          }
        }
        resolve({ dataUrl: rawDataUrl, mimeType: file.type, size: file.size });
      } catch {
        resolve({ dataUrl: rawDataUrl, mimeType: file.type, size: file.size });
      }
    };
    img.onerror = () => resolve({ dataUrl: rawDataUrl, mimeType: file.type, size: file.size });
    img.src = rawDataUrl;
  });
}

export async function processClientUpload(
  file: File,
  preset: UploadPreset,
  lang: "ar" | "en" = "ar"
): Promise<{ item?: ClientUploadedFile; error?: string }> {
  const allowed =
    preset === "logo"
      ? IMAGE_MIMES
      : preset === "raster_image"
        ? RASTER_ONLY_MIMES
        : DOC_AND_IMAGE_MIMES;

  const maxRawBytes = preset === "reference_file" ? 8 * 1024 * 1024 : 5 * 1024 * 1024;
  const maxMb = Math.round(maxRawBytes / (1024 * 1024));

  if (!allowed.has(file.type)) {
    const formats =
      preset === "logo"
        ? "PNG, JPG, WebP, SVG"
        : preset === "raster_image"
          ? "PNG, JPG, WebP"
          : "PNG, JPG, WebP, PDF";
    return {
      error:
        lang === "ar"
          ? `صيغة الملف (${file.name}) غير مدعومة. الصيغ المسموحة: ${formats}`
          : `Unsupported format (${file.name}). Allowed: ${formats}`,
    };
  }

  if (file.size <= 0 || file.size > maxRawBytes) {
    return {
      error:
        lang === "ar"
          ? `حجم الملف (${file.name}) يتجاوز الحد الأقصى المسموح (${maxMb}MB).`
          : `File (${file.name}) exceeds the ${maxMb}MB limit.`,
    };
  }

  try {
    if (RASTER_ONLY_MIMES.has(file.type)) {
      const opt = await optimizeRasterImage(file, preset === "logo" ? 800 : 1280);
      const finalName =
        opt.mimeType === "image/webp" && !file.name.toLowerCase().endsWith(".webp")
          ? `${file.name.replace(/\.[^.]+$/, "")}.webp`
          : file.name;
      return {
        item: {
          id: `upl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: finalName,
          mimeType: opt.mimeType,
          size: opt.size,
          dataUrl: opt.dataUrl,
        },
      };
    }

    const dataUrl = await readFileAsDataUrl(file);
    if (file.type === "image/svg+xml") {
      const text = await file.text();
      if (!/<svg[\s>]/i.test(text) || /<script[\s>]|on\w+\s*=|javascript:/i.test(text)) {
        return {
          error:
            lang === "ar"
              ? "ملف الشعار SVG غير صالح أو يحتوي على نصوص برمجية غير مسموحة."
              : "Invalid or unsafe SVG logo file.",
        };
      }
    }

    return {
      item: {
        id: `upl-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        mimeType: file.type,
        size: file.size,
        dataUrl,
      },
    };
  } catch {
    return {
      error:
        lang === "ar"
          ? `تعذر معالجة الملف (${file.name}). يرجى تجربة ملف آخر.`
          : `Failed to process (${file.name}). Please try another file.`,
    };
  }
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
