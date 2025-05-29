// import { v4 as uuidv4 } from "uuid";

// export const mockSERPData: Record<string, SERPData> = {
//   "content marketing": {
//     intentType: "TOFU",
//     questions: [
//       "What is content marketing?",
//       "How to create a content marketing strategy?",
//       "What are content marketing examples?",
//       "How to measure content marketing ROI?",
//     ],
//     entities: [
//       "Content strategy",
//       "Blogging",
//       "SEO",
//       "Social media",
//       "ROI",
//       "Lead generation",
//     ],
//     contentType: "guide",
//     searchVolume: 22000,
//     difficulty: 76,
//   },
//   "best project management software": {
//     intentType: "MOFU",
//     questions: [
//       "What is the best project management software?",
//       "How to choose project management software?",
//       "Which project management software is free?",
//       "Asana vs Monday vs ClickUp: which is better?",
//     ],
//     entities: [
//       "Asana",
//       "Monday.com",
//       "ClickUp",
//       "Trello",
//       "Jira",
//       "Pricing",
//       "Features",
//       "Comparison",
//     ],
//     contentType: "comparison",
//     searchVolume: 18500,
//     difficulty: 82,
//   },
//   "hire seo consultant": {
//     intentType: "BOFU",
//     questions: [
//       "How much does an SEO consultant cost?",
//       "What to look for in an SEO consultant?",
//       "When should I hire an SEO consultant?",
//       "Are SEO consultants worth it?",
//     ],
//     entities: [
//       "SEO services",
//       "Pricing",
//       "ROI",
//       "Strategy",
//       "Technical SEO",
//       "Content",
//       "Link building",
//     ],
//     contentType: "landing",
//     searchVolume: 5400,
//     difficulty: 65,
//   },
//   "vegan pasta recipe": {
//     intentType: "TOFU",
//     questions: [
//       "How to make vegan pasta sauce?",
//       "What are the best vegan pasta ingredients?",
//       "Is all pasta vegan?",
//       "Vegan pasta recipes for beginners",
//     ],
//     entities: [
//       "Vegan",
//       "Pasta",
//       "Recipe",
//       "Italian",
//       "Plant-based",
//       "Nutritional yeast",
//       "Cashew cream",
//     ],
//     contentType: "recipe",
//     searchVolume: 12000,
//     difficulty: 45,
//   },
// };

// export const mockAssets: Asset[] = [
//   {
//     id: uuidv4(),
//     type: "image",
//     url: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg",
//     altText: "Person typing on laptop with content marketing statistics",
//     width: 1200,
//     height: 800,
//     validated: true,
//   },
//   {
//     id: uuidv4(),
//     type: "image",
//     url: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg",
//     altText: "Team collaborating on content marketing strategy",
//     width: 1600,
//     height: 900,
//     validated: true,
//   },
//   {
//     id: uuidv4(),
//     type: "image",
//     url: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg",
//     altText: "Project management software dashboard on screen",
//     width: 1200,
//     height: 800,
//     validated: true,
//   },
//   {
//     id: uuidv4(),
//     type: "image",
//     url: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg",
//     altText: "Delicious vegan pasta dish with vegetables",
//     width: 1200,
//     height: 800,
//     validated: true,
//   },
// ];

// // Map of intent types to descriptive texts
// export const intentDescriptions: Record<IntentType, string> = {
//   TOFU: "Top of Funnel - Awareness stage content for users discovering a topic",
//   MOFU: "Middle of Funnel - Consideration stage content for comparing solutions",
//   BOFU: "Bottom of Funnel - Decision stage content for converting users",
// };

// // Map of content types to descriptions
// export const contentTypeDescriptions: Record<ContentType, string> = {
//   blog: "Informational article covering a specific topic",
//   guide: "Comprehensive resource covering a topic in depth",
//   comparison: "Side-by-side comparison of multiple options",
//   review: "Detailed evaluation of a product or service",
//   recipe: "Step-by-step instructions for preparing food",
//   landing: "Conversion-focused page for a product or service",
//   faq: "Collection of frequently asked questions and answers",
// };

// export const defaultTemplates: ContentTemplate[] = [
//   {
//     type: "blog",
//     name: "Blog Post",
//     description: "Informational content targeting top of funnel users",
//     defaultBlocks: [
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Your Blog Post Title",
//         level: 1,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content:
//           "Introduction paragraph that hooks the reader and explains what they will learn.",
//       },
//       { id: uuidv4(), type: "heading", content: "First Main Point", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content:
//           "Detailed explanation of your first main point with supporting evidence.",
//       },
//       { id: uuidv4(), type: "image", content: "", assetId: "" },
//       { id: uuidv4(), type: "heading", content: "Second Main Point", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Explanation of your second main point with examples.",
//       },
//       { id: uuidv4(), type: "heading", content: "Third Main Point", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Information about your third point with actionable tips.",
//       },
//       { id: uuidv4(), type: "heading", content: "Conclusion", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Summary of the key points and final thoughts.",
//       },
//       {
//         id: uuidv4(),
//         type: "cta",
//         content: "Ready to take the next step? Contact us today!",
//       },
//     ],
//   },
//   {
//     type: "guide",
//     name: "Comprehensive Guide",
//     description: "In-depth educational content for middle of funnel users",
//     defaultBlocks: [
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Ultimate Guide: Your Topic",
//         level: 1,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content:
//           "Introduction explaining the importance of this topic and what readers will learn.",
//       },
//       { id: uuidv4(), type: "heading", content: "Table of Contents", level: 2 },
//       {
//         id: uuidv4(),
//         type: "list",
//         content: "Table of contents",
//         items: [
//           "Section 1",
//           "Section 2",
//           "Section 3",
//           "Section 4",
//           "Conclusion",
//         ],
//       },
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Section 1: Understanding the Basics",
//         level: 2,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Detailed explanation of the fundamentals of this topic.",
//       },
//       { id: uuidv4(), type: "image", content: "", assetId: "" },
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Section 2: Step-by-Step Process",
//         level: 2,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Walkthrough of the process with detailed steps.",
//       },
//       {
//         id: uuidv4(),
//         type: "list",
//         content: "Process steps",
//         items: ["Step 1", "Step 2", "Step 3"],
//       },
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Section 3: Advanced Techniques",
//         level: 2,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Information on advanced approaches and techniques.",
//       },
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Section 4: Case Studies",
//         level: 2,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Real-world examples and case studies.",
//       },
//       { id: uuidv4(), type: "heading", content: "Conclusion", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Summary of key takeaways and next steps.",
//       },
//       {
//         id: uuidv4(),
//         type: "cta",
//         content: "Download our complete resource on this topic!",
//       },
//     ],
//   },
//   {
//     type: "comparison",
//     name: "Comparison Article",
//     description:
//       "Compare products/services for middle of funnel decision making",
//     defaultBlocks: [
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Product A vs Product B: Complete Comparison",
//         level: 1,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content:
//           "Introduction to both products and why people need to compare them.",
//       },
//       { id: uuidv4(), type: "heading", content: "Quick Verdict", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Summary of which product is better for which use case.",
//       },
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Feature Comparison",
//         level: 2,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Detailed comparison of the main features.",
//       },
//       { id: uuidv4(), type: "heading", content: "Pricing", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Breakdown of pricing plans and value.",
//       },
//       { id: uuidv4(), type: "image", content: "", assetId: "" },
//       { id: uuidv4(), type: "heading", content: "Use Cases", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Which product is better for specific scenarios.",
//       },
//       { id: uuidv4(), type: "heading", content: "Pros and Cons", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "List of advantages and disadvantages of each product.",
//       },
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Final Recommendation",
//         level: 2,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Final verdict and recommendations for different user types.",
//       },
//       {
//         id: uuidv4(),
//         type: "cta",
//         content: "Try our recommended product today!",
//       },
//     ],
//   },
//   {
//     type: "landing",
//     name: "Service Landing Page",
//     description: "Conversion-focused page for bottom of funnel users",
//     defaultBlocks: [
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Your Service: The Solution You Need",
//         level: 1,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Compelling introduction to the service and its main benefit.",
//       },
//       {
//         id: uuidv4(),
//         type: "cta",
//         content: "Get Started Today | Free Consultation",
//       },
//       { id: uuidv4(), type: "heading", content: "How It Works", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Simple explanation of the service process.",
//       },
//       { id: uuidv4(), type: "image", content: "", assetId: "" },
//       { id: uuidv4(), type: "heading", content: "Benefits", level: 2 },
//       {
//         id: uuidv4(),
//         type: "list",
//         content: "Key benefits",
//         items: ["Benefit 1", "Benefit 2", "Benefit 3", "Benefit 4"],
//       },
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "What Our Customers Say",
//         level: 2,
//       },
//       {
//         id: uuidv4(),
//         type: "quote",
//         content:
//           '"This service completely transformed our business. Highly recommended!" - Customer Name',
//       },
//       { id: uuidv4(), type: "heading", content: "Pricing Plans", level: 2 },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Information about pricing options and packages.",
//       },
//       {
//         id: uuidv4(),
//         type: "heading",
//         content: "Frequently Asked Questions",
//         level: 2,
//       },
//       {
//         id: uuidv4(),
//         type: "paragraph",
//         content: "Answers to common questions about the service.",
//       },
//       {
//         id: uuidv4(),
//         type: "cta",
//         content: "Ready to Get Started? Contact Us Now!",
//       },
//     ],
//   },
// ];
