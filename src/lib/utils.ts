/**
 * @fileOverview Utility functions for the application.
 * This file contains helper functions, currently for merging CSS classes.
 *
 * @module lib/utils
 */

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Combines and merges Tailwind CSS classes.
 * It uses `clsx` to handle conditional classes and `tailwind-merge` to resolve conflicts.
 * @param {...ClassValue} inputs - A list of class values (strings, objects, arrays).
 * @returns {string} The merged and optimized class string.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
