
import type { CreatePostInput } from "@/types/post";

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validatePost(
  input: CreatePostInput,
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.title.trim()) {
    errors.title = "Title is required";
  } else if (input.title.trim().length < 5) {
    errors.title = "Title must be at least 5 characters";
  }

  if (!input.description.trim()) {
    errors.description = "Description is required";
  }

  if (input.type !== "LOST" && input.type !== "FOUND") {
    errors.type = "Invalid post type";
  }

  if (!input.category.trim()) {
    errors.category = "Category is required";
  }

  if (!input.location.trim()) {
    errors.location = "Location is required";
  }

  if (!input.incidentDate.trim()) {
    errors.incidentDate = "Incident date is required";
  } else if (Number.isNaN(Date.parse(input.incidentDate))) {
    errors.incidentDate = "Invalid incident date";
  }

  if (!input.contactName.trim()) {
    errors.contactName = "Contact name is required";
  }

  if (!input.contactInfo.trim()) {
    errors.contactInfo = "Contact information is required";
  }

  if (input.imageUrl?.trim()) {
    try {
      const url = new URL(input.imageUrl);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.imageUrl = "Invalid image URL";
      }
    } catch {
      errors.imageUrl = "Invalid image URL";
    }
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
