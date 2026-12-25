import { AuthorProfile, BookPart } from './types';
import { PART_1_UNDERSTANDING } from './parts/part1Understanding';
import { PART_2_TRAINING } from './parts/part2Training';
import { PART_3_HEALTH } from './parts/part3Health';
import { PART_4_NUTRITION } from './parts/part4Nutrition';
import { PART_5_GROOMING } from './parts/part5Grooming';
import { PART_6_LIFECYCLE } from './parts/part6Lifecycle';
import { BREED_PROFILES, PART_7_BREEDS } from './parts/part7Breeds';
import { PART_8_BEHAVIOR } from './parts/part8Behavior';
import { PART_9_SPORTS } from './parts/part9Sports';
import { PART_10_BUSINESS } from './parts/part10Business';
import { PART_11_CASE_STUDIES } from './parts/part11CaseStudies';
import { FAQ_ITEMS, GLOSSARY_TERMS, PART_12_RESOURCES, RESOURCE_TEMPLATES } from './parts/part12Resources';
import { REFERENCES } from './references';

export const BOOK_TITLE = 'The Complete Dog Mastery Guide';
export const BOOK_SUBTITLE =
  'A-Z Guide to Dog Training, Health, Nutrition, Grooming, Behavior, Breeds & Building a Successful Dog Business';
export const PDF_FILENAME = 'The_Complete_Dog_Mastery_Guide_Premium_Edition.pdf';
export const SUPERPROFILE_CHECKOUT_URL = 'https://superprofile.bio/vp/Complete-Dog-Mastery-Guide?checkout=true';

export const DEFAULT_AUTHOR_PROFILE: AuthorProfile = {
  name: 'DogsHub India',
  credentials: 'Humane Dog Training · Preventive Care · Indian & Global Breeds',
  bio: 'Prepared by DogsHub India to make science-backed, reward-based dog training, preventive veterinary care, and balanced nutrition clear and accessible for families across India and worldwide. You can update these author details anytime from the Author panel before exporting.',
  dedication:
    'For every loyal dog who teaches us patience, stillness, and unconditional presence—and for every thoughtful guardian committed to learning a kinder, wiser way to care for them.',
  publisherName: 'DogsHub India Publishing',
  website: 'https://dogshubindia.github.io/Dogtraining/',
  email: 'dogshub05@gmail.com',
  editionLabel: 'Premium Illustrated International Edition',
  copyrightYear: '2026',
  city: 'India · International Digital Edition',
};

export const BOOK_PARTS: BookPart[] = [
  PART_1_UNDERSTANDING,
  PART_2_TRAINING,
  PART_3_HEALTH,
  PART_4_NUTRITION,
  PART_5_GROOMING,
  PART_6_LIFECYCLE,
  PART_7_BREEDS,
  PART_8_BEHAVIOR,
  PART_9_SPORTS,
  PART_10_BUSINESS,
  PART_11_CASE_STUDIES,
  PART_12_RESOURCES,
];

export const ALL_CHAPTERS = BOOK_PARTS.flatMap((part) => part.chapters);

export { BREED_PROFILES, RESOURCE_TEMPLATES, GLOSSARY_TERMS, FAQ_ITEMS, REFERENCES };
