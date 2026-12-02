import { createStorage } from "src/common/utils/storage.util";

export interface FileConfig {
  path: string;
  allowedMimeTypes: string[];
  maxSizeInBytes: number;
  /**
   * When set, the stored file's extension comes from the validated MIME type
   * instead of the client's original filename (which may be anything, e.g. .html).
   */
  extensionByMimeType?: Record<string, string>;
}

export interface ValidationConfig {
  course: FileConfig;
  module: FileConfig;
  lesson: FileConfig;
  lessonMedia: FileConfig;
  lessonVideo: FileConfig;
  lessonImage: FileConfig;
  lessonAssociatedMedia: FileConfig;
}

export const validationConfig: ValidationConfig = {
  course: {
    path: '/uploads/courses',
    allowedMimeTypes: ['image/jpeg', 'image/png'],
    maxSizeInBytes: 1 * 1024 * 1024, // 1MB
  },
  module: {
    path: '/uploads/modules',
    allowedMimeTypes: ['image/jpeg', 'image/png'],
    maxSizeInBytes: 1 * 1024 * 1024, // 1MB
  },
  lesson: {
    path: '/uploads/lessons',
    allowedMimeTypes: ['image/jpeg', 'image/png'],
    maxSizeInBytes: 1 * 1024 * 1024, // 1MB
  },
  lessonMedia: {
    path: '/uploads/lessons/media',
    allowedMimeTypes: ['application/pdf'],
    maxSizeInBytes: 10 * 1024 * 1024, // 1MB
  },
  lessonVideo: {
    path: '/uploads/lessons/videos',
    allowedMimeTypes: ['video/mp4', 'video/webm'],
    maxSizeInBytes: 500 * 1024 * 1024, // 500MB
  },
  // Image block lessons (format: image) - PROJECT SPECIFIC - SWADHAAR
  lessonImage: {
    path: '/uploads/lessons/images',
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    maxSizeInBytes: 10 * 1024 * 1024, // 10MB
    extensionByMimeType: {
      'image/jpeg': '.jpg',
      'image/png': '.png',
      'image/webp': '.webp',
      'image/gif': '.gif',
    },
  },
  lessonAssociatedMedia: {
    path: '/uploads/lessons/associated-media',
    allowedMimeTypes: ['application/pdf'],
    maxSizeInBytes: 1 * 1024 * 1024, // 1MB
  },
};

/**
 * Pre-configured storage configurations
 */
export const uploadConfigs = {
  courses: createStorage('course'),
  modules: createStorage('module'),
  lessons: createStorage('lesson'),
  media: createStorage('lessonMedia'),
  video: createStorage('lessonVideo'),
  image: createStorage('lessonImage'),
  associatedMedia: createStorage('lessonAssociatedMedia'),
}; 