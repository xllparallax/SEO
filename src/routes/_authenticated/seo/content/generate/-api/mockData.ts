// Mock data for content structures
export const mockContentStructures = [
  {
    id: "str1",
    key: "blog_standard",
    name: "Standard Blog Post",
    description:
      "A classic blog post structure with introduction, body sections, and conclusion",
    contentType: "blog_post",
    definition: {
      sections: [
        { id: "title", type: "h1", content: "Main Title" },
        { id: "intro", type: "paragraph", content: "Introduction paragraph" },
        { id: "section1", type: "h2", content: "First Section" },
        {
          id: "section1_content",
          type: "paragraph",
          content: "First section content",
        },
        { id: "section2", type: "h2", content: "Second Section" },
        {
          id: "section2_content",
          type: "paragraph",
          content: "Second section content",
        },
        { id: "conclusion", type: "h2", content: "Conclusion" },
        {
          id: "conclusion_content",
          type: "paragraph",
          content: "Conclusion paragraph",
        },
        { id: "cta", type: "cta", content: "Call to action text" },
      ],
    },
  },
  {
    id: "str2",
    key: "blog_listicle",
    name: "Listicle Format",
    description: 'Perfect for "Top 10" style articles and numbered lists',
    contentType: "blog_post",
    definition: {
      sections: [
        { id: "title", type: "h1", content: "Main Title" },
        { id: "intro", type: "paragraph", content: "Introduction paragraph" },
        { id: "list_intro", type: "h2", content: "List Introduction" },
        {
          id: "main_list",
          type: "list",
          content: ["Item 1", "Item 2", "Item 3"],
        },
        {
          id: "conclusion",
          type: "paragraph",
          content: "Conclusion paragraph",
        },
        { id: "cta", type: "cta", content: "Call to action text" },
      ],
    },
  },
  {
    id: "str3",
    key: "blog_howto",
    name: "How-To Guide",
    description: "Step-by-step tutorial format with clear instructions",
    contentType: "blog_post",
    definition: {
      sections: [
        { id: "title", type: "h1", content: "How to..." },
        { id: "intro", type: "paragraph", content: "Introduction paragraph" },
        { id: "prerequisites", type: "h2", content: "Prerequisites" },
        {
          id: "prerequisites_list",
          type: "list",
          content: ["Requirement 1", "Requirement 2"],
        },
        { id: "steps_intro", type: "h2", content: "Steps to Follow" },
        { id: "steps", type: "list", content: ["Step 1", "Step 2", "Step 3"] },
        { id: "tips", type: "h2", content: "Tips and Tricks" },
        {
          id: "tips_content",
          type: "paragraph",
          content: "Additional tips content",
        },
        {
          id: "conclusion",
          type: "paragraph",
          content: "Conclusion paragraph",
        },
      ],
    },
  },
];

// Mock data for asset requirements
export const mockAssetRequirements = [
  {
    sectionId: "intro",
    assetType: "image",
    count: 1,
    required: true,
  },
  {
    sectionId: "section1_content",
    assetType: "image",
    count: 2,
    required: false,
  },
  {
    sectionId: "conclusion",
    assetType: "image",
    count: 1,
    required: false,
  },
];

// Mock AI analysis responses
export const mockKeywordAnalysis = (keyword: string) => ({
  intent: "informational",
  threeCs: {
    competitors: ["competitor1.com", "competitor2.com", "competitor3.com"],
    customers: [
      "Digital marketers",
      "Content creators",
      "Small business owners",
    ],
    company: ["Industry expert", "Trusted resource", "Educational platform"],
  },
  keywordDifficulty: 45,
  searchVolume: 2500,
  relatedKeywords: [
    keyword + " examples",
    keyword + " tips",
    "best " + keyword,
    "how to " + keyword,
  ],
});
