/**
 * @fileOverview A module for managing placeholder image data.
 * This file exports the placeholder image data loaded from a JSON file.
 *
 * @module lib/placeholder-images
 */
import data from './placeholder-images.json';

/**
 * @typedef {object} ImagePlaceholder
 * @property {string} id - A unique identifier for the image.
 * @property {string} description - A description of the image content.
 * @property {string} imageUrl - The URL of the placeholder image.
 * @property {string} imageHint - A hint for AI image generation or search.
 */
export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

/**
 * An array of placeholder image objects.
 * @type {ImagePlaceholder[]}
 */
export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
