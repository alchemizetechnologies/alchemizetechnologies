import React, { useState } from "react";
import { Link } from "react-router-dom";

/* ================= AI TOOLS ================= */

const aiTools = [
  {
    icon: "✎",
    title: "AI Text Generator",
    description:
      "Create engaging social media posts, marketing messages and promotional content.",
  },
  {
    icon: "▧",
    title: "AI Image Generator",
    description:
      "Transform simple text prompts into stunning images and branded creatives.",
  },
  {
    icon: "▶",
    title: "AI Video Generator",
    description:
      "Create promotional videos, product showcases and short-form content.",
  },
  {
    icon: "▣",
    title: "AI Reel Creator",
    description:
      "Generate creative reel concepts, scripts and engaging short videos.",
  },
  {
    icon: "✦",
    title: "AI Caption Writer",
    description:
      "Write engaging captions tailored to your brand and social platforms.",
  },
  {
    icon: "#",
    title: "AI Hashtag Generator",
    description:
      "Discover relevant hashtags for your content and target audience.",
  },
  {
    icon: "▤",
    title: "AI Story Creator",
    description:
      "Create visually engaging Facebook and Instagram stories.",
  },
  {
    icon: "◈",
    title: "AI Ad Content",
    description:
      "Generate advertising headlines, descriptions and promotional copy.",
  },
  {
    icon: "☼",
    title: "AI Content Ideas",
    description:
      "Discover fresh marketing and social media content ideas.",
  },
  {
    icon: "◎",
    title: "Multilingual Content",
    description:
      "Create content in multiple languages for different audiences.",
  },
  {
    icon: "◉",
    title: "Brand Voice",
    description:
      "Maintain a consistent brand identity, personality and writing style.",
  },
  {
    icon: "↻",
    title: "Content Improvement",
    description:
      "Rewrite, expand, shorten and improve your existing content.",
  },
];

/* ================= CONTENT TEMPLATES ================= */

const templates = [
  {
    title: "Sales & Offers",
    headline: "BIG SALE",
    subtitle: "UP TO 50% OFF",
    category: "Promotional",
    theme: "sale",
    symbol: "%",
  },
  {
    title: "Product Launch",
    headline: "Something New",
    subtitle: "Discover our latest collection",
    category: "Product",
    theme: "product",
    symbol: "✦",
  },
  {
    title: "Festive Greetings",
    headline: "Celebrate Together",
    subtitle: "Make every moment special",
    category: "Festival",
    theme: "festival",
    symbol: "✺",
  },
  {
    title: "Motivational Posts",
    headline: "Dream. Create. Inspire.",
    subtitle: "Your journey starts today",
    category: "Lifestyle",
    theme: "motivation",
    symbol: "❋",
  },
  {
    title: "Educational Content",
    headline: "5 Tips for Success",
    subtitle: "Learn something new today",
    category: "Education",
    theme: "education",
    symbol: "05",
  },
  {
    title: "Customer Testimonials",
    headline: "Loved by Customers",
    subtitle: "★★★★★",
    category: "Testimonial",
    theme: "testimonial",
    symbol: "❝",
  },
];

/* ================= WORKFLOW ================= */

const workflow = [
  {
    title: "Choose Content Type",
    description: "Select text, image, video, reel or story.",
  },
  {
    title: "Describe Your Idea",
    description: "Enter your prompt or campaign objective.",
  },
  {
    title: "Customize Preferences",
    description: "Choose platform, language, tone and style.",
  },
  {
    title: "Generate with AI",
    description: "Transform your idea into creative content.",
  },
  {
    title: "Review & Edit",
    description: "Review and refine your content before approval.",
  },
  {
    title: "Save to Library",
    description: "Organize your content for future campaigns.",
  },
  {
    title: "Schedule or Publish",
    description: "Publish approved content to connected accounts.",
  },
];

/* ================= FAQ ================= */

const faqs = [
  {
    question: "What is AI Content Studio?",
    answer:
      "AI Content Studio is an intelligent creative workspace designed to help businesses create, manage and organize social media content using AI-powered tools.",
  },
  {
    question: "Can I generate images and videos using AI?",
    answer:
      "Image and video generation are planned capabilities. Live generation will be available once the required AI models and services are integrated.",
  },
  {
    question: "Can I upload my own content?",
    answer:
      "The workspace supports a workflow for uploading your own images, videos and media assets, alongside creating manually written content.",
  },
  {
    question: "Can I edit AI-generated content?",
    answer:
      "The proposed content editor will allow you to review, customize and refine generated content before publishing.",
  },
  {
    question: "Can I publish directly to Facebook and Instagram?",
    answer:
      "Supported content can be published through eligible social media accounts after connecting and authorizing them.",
  },
  {
    question: "Is AI content generation unlimited?",
    answer:
      "AI usage limits will depend on your subscription plan and allocated AI credits.",
  },
  {
    question: "Can I schedule AI-generated posts?",
    answer:
      "Approved content can be sent to the scheduling workflow for supported social platforms.",
  },
  {
    question: "Can I use AI Content Studio without logging in?",
    answer:
      "You can explore this overview and sample previews without logging in. Live generation and personal content management require authentication.",
  },
];

/* ================= DEMO CONTENT ================= */

const sampleContent = {
  Text: {
    title: "Give your brand a fresh start ✨",
    description:
      "Discover a smarter way to express your creativity. Create meaningful connections, inspire your audience and make every moment count.",
    hashtags: "#CreateWithAI #BrandGrowth #SocialMedia",
  },
  Image: {
    title: "Discover Something Beautiful",
    description: "A sample promotional creative",
    hashtags: "#CreativeDesign #BrandVisuals",
  },
  Video: {
    title: "Your Brand. Your Story.",
    description:
      "Scene 1: Introduce the product. Scene 2: Highlight its benefits. Scene 3: End with a strong call to action.",
    hashtags: "#VideoMarketing #BrandStory",
  },
  Reel: {
    title: "3 Reasons You'll Love This",
    description:
      "Opening hook: Discover something new. Showcase three benefits, then invite viewers to explore your collection.",
    hashtags: "#Reels #DiscoverMore",
  },
  Story: {
    title: "Something Exciting Is Coming!",
    description: "Stay tuned for our latest announcement.",
    hashtags: "#ComingSoon #StayTuned",
  },
  Caption: {
    title: "Make every moment meaningful.",
    description:
      "A little creativity can make a big difference. Discover what's possible today!",
    hashtags: "#Inspiration #CreateEveryday",
  },
  Hashtags: {
    title: "Suggested Hashtags",
    description: "Sample hashtags for a general marketing campaign.",
    hashtags:
      "#DigitalMarketing #SocialMedia #ContentCreator #BusinessGrowth #BrandAwareness",
  },
};

/* ================= PLATFORM ICON ================= */

function PlatformIcon({ platform }) {
  if (platform === "Facebook") {
    return (
      <span className="aics-platform-icon aics-facebook">
        f
      </span>
    );
  }

  return (
    <span className="aics-platform-icon aics-instagram">
      <svg
        width="23"
        height="23"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

/* ================= MAIN COMPONENT ================= */

export default function AIContentStudio() {
  const [contentType, setContentType] = useState("Text");
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("Professional");
  const [language, setLanguage] = useState("English");
  const [format, setFormat] = useState("Square (1:1)");
  const [preview, setPreview] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  const contentTypes = [
    "Text",
    "Image",
    "Video",
    "Reel",
    "Story",
    "Caption",
    "Hashtags",
  ];

  const generatePreview = () => {
    if (!prompt.trim()) return;

    setPreview({
      ...sampleContent[contentType],
      contentType,
      platform,
      tone,
      language,
      format,
      prompt,
    });
  };

  const selectTemplate = (template) => {
    setContentType("Image");
    setPrompt(
      `Create a ${template.title.toLowerCase()} creative for my brand.`
    );
    setPreview(null);

    document
      .getElementById("aics-studio")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const resetStudio = () => {
    setPrompt("");
    setPreview(null);
    setContentType("Text");
    setPlatform("Instagram");
    setTone("Professional");
    setLanguage("English");
    setFormat("Square (1:1)");
  };

  return (
    <main className="aics-page">

      {/* ================= HERO SECTION ================= */}

      <section className="aics-hero">
        <div className="aics-container aics-hero-grid">

          <div className="aics-hero-content">
            <div className="aics-eyebrow">
              ✦ YOUR AI-POWERED CREATIVE WORKSPACE
            </div>

            <h1>
              Turn Your Ideas Into
              <span> Extraordinary Content </span>
              With AI
            </h1>

            <p>
              Create engaging captions, stunning images, professional
              videos and social media content from one intelligent
              creative workspace.
            </p>

            <div className="aics-actions">
              <Link to="/signup" className="aics-btn aics-btn-primary">
                Start Creating with AI →
              </Link>

              <a
                href="#aics-studio"
                className="aics-btn aics-btn-outline"
              >
                Explore Studio
              </a>
            </div>

            <div className="aics-platforms">
              <span>Designed for</span>

              <div className="aics-platform">
                <PlatformIcon platform="Facebook" />
                Facebook
              </div>

              <div className="aics-platform">
                <PlatformIcon platform="Instagram" />
                Instagram
              </div>
            </div>
          </div>

          <div className="aics-hero-visual">

            <div className="aics-floating-label">
              ✦ Powered by Creativity
            </div>

            <div className="aics-hero-window">

              <div className="aics-window-header">
                <div className="aics-window-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <strong>AI Creative Studio</strong>
                <span className="aics-tag">Preview</span>
              </div>

              <div className="aics-window-body">

                <div className="aics-mini-prompt">
                  <span>✦</span>
                  Create a beautiful campaign for my brand...
                </div>

                <div className="aics-hero-gallery">

                  <div className="aics-art aics-art-product">
                    <small>BEAUTY COLLECTION</small>
                    <div className="aics-product-bottle">
                      <span>GLOW</span>
                    </div>
                    <strong>Glow Naturally</strong>
                    <small>AI IMAGE CONCEPT</small>
                  </div>

                  <div className="aics-art aics-art-video">
                    <span className="aics-play">▶</span>
                    <strong>Tell Your Story</strong>
                    <small>VIDEO CONCEPT</small>
                  </div>

                  <div className="aics-art aics-art-text">
                    <span>✦</span>
                    <strong>Great ideas start here.</strong>
                    <div className="aics-text-line" />
                    <div className="aics-text-line short" />
                    <div className="aics-text-line" />
                    <small>AI CAPTION</small>
                  </div>

                </div>

                <div className="aics-window-bottom">
                  <span>✓ Sample content preview</span>
                  <span>Text · Image · Video</span>
                </div>
              </div>
            </div>

            <div className="aics-floating-bottom">
              <span>✦</span>
              <div>
                <strong>From idea to inspiration</strong>
                <small>One creative workspace</small>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= INTRO STRIP ================= */}

      <section className="aics-intro-strip">
        <div className="aics-container aics-intro-grid">
          <div>
            <strong>12+</strong>
            <span>Proposed AI Tools</span>
          </div>
          <div>
            <strong>2</strong>
            <span>Social Platforms</span>
          </div>
          <div>
            <strong>7</strong>
            <span>Creative Content Types</span>
          </div>
          <div>
            <strong>1</strong>
            <span>Unified Workspace</span>
          </div>
        </div>
      </section>

      {/* ================= AI TOOLS ================= */}

      <section className="aics-section" id="aics-features">
        <div className="aics-container">

          <div className="aics-section-heading">
            <span className="aics-eyebrow">AI CREATIVE TOOLS</span>
            <h2>Everything You Can Create With AI</h2>
            <p>
              Explore a complete suite of intelligent tools designed
              to simplify social media content creation.
            </p>
            <span className="aics-planned">
              Planned AI capabilities
            </span>
          </div>

          <div className="aics-tools-grid">
            {aiTools.map((tool, index) => (
              <article className="aics-tool-card" key={tool.title}>
                <div
                  className={`aics-tool-icon aics-color-${index % 4}`}
                >
                  {tool.icon}
                </div>

                <h3>{tool.title}</h3>
                <p>{tool.description}</p>

                <a href="#aics-studio" className="aics-text-link">
                  Explore preview →
                </a>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ================= INTERACTIVE AI STUDIO ================= */}

      <section
        className="aics-section aics-soft-section"
        id="aics-studio"
      >
        <div className="aics-container">

          <div className="aics-section-heading">
            <span className="aics-eyebrow">INTERACTIVE EXPERIENCE</span>
            <h2>Experience Your AI Creative Workspace</h2>
            <p>
              Explore how your ideas can become creative content
              through an illustrative studio demo.
            </p>
          </div>

          <div className="aics-studio">

            <div className="aics-studio-header">
              <div className="aics-studio-brand">
                <div className="aics-studio-logo">✦</div>
                <div>
                  <h3>AI Creative Studio</h3>
                  <p>Create something amazing today</p>
                </div>
              </div>

              <span className="aics-tag">Interactive Demo</span>
            </div>

            <div className="aics-studio-grid">

              {/* Studio controls */}

              <div className="aics-studio-controls">

                <h4>Choose Content Type</h4>

                <div className="aics-type-tabs">
                  {contentTypes.map((type) => (
                    <button
                      type="button"
                      key={type}
                      className={
                        contentType === type
                          ? "aics-tab active"
                          : "aics-tab"
                      }
                      aria-pressed={contentType === type}
                      onClick={() => {
                        setContentType(type);
                        setPreview(null);
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <label htmlFor="aics-prompt">
                  What would you like to create?
                </label>

                <textarea
                  id="aics-prompt"
                  value={prompt}
                  maxLength={1000}
                  placeholder="Example: Create an Instagram post promoting our new product collection..."
                  onChange={(event) => {
                    setPrompt(event.target.value);
                    setPreview(null);
                  }}
                />

                <div className="aics-prompt-footer">
                  <button
                    type="button"
                    className="aics-text-button"
                    onClick={() => {
                      setPrompt(
                        "Create a promotional campaign for my new skincare collection."
                      );
                      setPreview(null);
                    }}
                  >
                    ✦ Use example prompt
                  </button>

                  <span>{prompt.length}/1000</span>
                </div>

                <div className="aics-form-grid">

                  <div>
                    <label htmlFor="aics-platform">Platform</label>

                    <select
                      id="aics-platform"
                      value={platform}
                      onChange={(event) => {
                        setPlatform(event.target.value);
                        setPreview(null);
                      }}
                    >
                      <option>Instagram</option>
                      <option>Facebook</option>
                      <option>Both Platforms</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="aics-tone">Content Tone</label>

                    <select
                      id="aics-tone"
                      value={tone}
                      onChange={(event) => {
                        setTone(event.target.value);
                        setPreview(null);
                      }}
                    >
                      <option>Professional</option>
                      <option>Friendly</option>
                      <option>Creative</option>
                      <option>Funny</option>
                      <option>Promotional</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="aics-language">Language</label>

                    <select
                      id="aics-language"
                      value={language}
                      onChange={(event) => {
                        setLanguage(event.target.value);
                        setPreview(null);
                      }}
                    >
                      <option>English</option>
                      <option>Hindi</option>
                      <option>German</option>
                      <option>French</option>
                      <option>Spanish</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="aics-format">Content Format</label>

                    <select
                      id="aics-format"
                      value={format}
                      onChange={(event) => {
                        setFormat(event.target.value);
                        setPreview(null);
                      }}
                    >
                      <option>Square (1:1)</option>
                      <option>Portrait (4:5)</option>
                      <option>Vertical (9:16)</option>
                      <option>Landscape (16:9)</option>
                    </select>
                  </div>

                </div>

                <button
                  type="button"
                  className="aics-btn aics-btn-primary aics-full-btn"
                  disabled={!prompt.trim()}
                  onClick={generatePreview}
                >
                  ✦ Preview AI {contentType}
                </button>

                <p className="aics-demo-note">
                  Public demo only. No AI credits are consumed.
                </p>
              </div>

              {/* Studio preview */}

              <div className="aics-studio-preview">

                <div className="aics-preview-header">
                  <h4>Content Preview</h4>
                  <span className="aics-tag">{contentType}</span>
                </div>

                <div className="aics-preview-area" aria-live="polite">

                  {!preview ? (
                    <div className="aics-empty-preview">
                      <div className="aics-empty-icon">✦</div>
                      <h3>Your creativity starts here</h3>
                      <p>
                        Select a content type and enter your idea
                        to explore a sample preview.
                      </p>
                    </div>
                  ) : (
                    <div className="aics-generated-content">

                      <div className="aics-generated-top">
                        <span className="aics-success">
                          ✓ Sample preview ready
                        </span>
                        <span>{preview.platform}</span>
                      </div>

                      {["Image", "Video", "Reel", "Story"].includes(
                        preview.contentType
                      ) && (
                        <div
                          className={`aics-generated-art ${
                            preview.contentType === "Story" ||
                            preview.format === "Vertical (9:16)"
                              ? "vertical"
                              : ""
                          }`}
                        >
                          {["Video", "Reel"].includes(
                            preview.contentType
                          ) ? (
                            <span className="aics-play">▶</span>
                          ) : (
                            <span className="aics-art-symbol">✦</span>
                          )}

                          <strong>{preview.title}</strong>
                          <small>ILLUSTRATIVE CREATIVE</small>
                        </div>
                      )}

                      <h3>{preview.title}</h3>
                      <p>{preview.description}</p>

                      <p className="aics-hashtags">
                        {preview.hashtags}
                      </p>

                      <div className="aics-preview-meta">
                        <span>Selected tone: {preview.tone}</span>
                        <span>Selected language: {preview.language}</span>
                        <span>Selected format: {preview.format}</span>
                      </div>

                      <p className="aics-demo-note">
                        This is a predefined sample in English, not
                        live AI output generated from your prompt.
                      </p>

                    </div>
                  )}

                </div>

                <div className="aics-preview-actions">

                  <button
                    type="button"
                    className="aics-btn aics-btn-outline"
                    onClick={resetStudio}
                  >
                    ↻ Reset
                  </button>

                  <Link
                    to="/signup"
                    className="aics-btn aics-btn-primary"
                  >
                    Get Started
                  </Link>

                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= IMAGE GENERATION ================= */}

      <section className="aics-section">
        <div className="aics-container aics-split-grid">

          <div className="aics-feature-content">
            <span className="aics-eyebrow">AI IMAGE GENERATION</span>

            <h2>Bring Your Imagination to Life</h2>

            <p>
              Turn simple ideas into visually appealing marketing
              creatives, branded images and social media visuals.
            </p>

            <ul className="aics-check-list">
              <li>Product photography concepts</li>
              <li>Social media marketing creatives</li>
              <li>Promotional advertisements</li>
              <li>Custom brand visuals</li>
              <li>Different image styles and aspect ratios</li>
              <li>Brand colors and creative preferences</li>
            </ul>

            <a
              href="#aics-studio"
              className="aics-btn aics-btn-primary"
              onClick={() => {
                setContentType("Image");
                setPreview(null);
              }}
            >
              Explore Image Studio →
            </a>
          </div>

          <div className="aics-image-showcase">

            <div className="aics-art aics-art-product">
              <small>PREMIUM COLLECTION</small>
              <div className="aics-product-bottle">
                <span>GLOW</span>
              </div>
              <strong>Product Photography</strong>
            </div>

            <div className="aics-art aics-art-sale">
              <span>LIMITED TIME</span>
              <strong>SALE</strong>
              <h3>50% OFF</h3>
              <small>Marketing Creatives</small>
            </div>

            <div className="aics-art aics-art-lifestyle">
              <span>✺</span>
              <strong>Enjoy the Little Things</strong>
              <small>Lifestyle Content</small>
            </div>

            <div className="aics-art aics-art-brand">
              <span>✦</span>
              <strong>Make Your Brand Shine</strong>
              <small>Brand Visuals</small>
            </div>

          </div>

        </div>
      </section>

      {/* ================= VIDEO & REELS ================= */}

      <section className="aics-section aics-soft-section">
        <div className="aics-container">

          <div className="aics-section-heading">
            <span className="aics-eyebrow">AI VIDEO & REELS</span>
            <h2>Create Videos That Capture Attention</h2>
            <p>
              Explore video concepts for product promotions,
              brand storytelling and social media campaigns.
            </p>
          </div>

          <div className="aics-video-grid">

            {[
              {
                title: "Product Reels",
                subtitle: "Showcase your products",
                theme: "purple",
              },
              {
                title: "Brand Videos",
                subtitle: "Tell your brand story",
                theme: "blue",
              },
              {
                title: "Promotional Videos",
                subtitle: "Promote your campaigns",
                theme: "pink",
              },
            ].map((video) => (
              <article className="aics-video-card" key={video.title}>
                <div
                  className={`aics-video-cover ${video.theme}`}
                >
                  <span className="aics-video-label">
                    CONCEPT PREVIEW
                  </span>

                  <span className="aics-play">▶</span>

                  <div>
                    <h3>{video.title}</h3>
                    <p>{video.subtitle}</p>
                  </div>
                </div>
              </article>
            ))}

          </div>

          <div className="aics-video-features">
            {[
              "AI Script Writing",
              "AI Voiceover",
              "Background Music",
              "Automatic Subtitles",
              "Duration Selection",
              "Video Templates",
            ].map((item) => (
              <span key={item}>✓ {item}</span>
            ))}
          </div>

          <p className="aics-center-note">
            Planned capabilities. Video cards are design concepts,
            not playable videos.
          </p>

        </div>
      </section>

      {/* ================= OWN CONTENT + AI CONTENT ================= */}

      <section className="aics-section">
        <div className="aics-container">

          <div className="aics-section-heading">
            <span className="aics-eyebrow">CREATE YOUR WAY</span>
            <h2>Your Content. Your Creativity. Your Choice.</h2>
            <p>
              Bring your existing content or explore new ideas
              using AI-powered tools.
            </p>
          </div>

          <div className="aics-choice-grid">

            <article className="aics-choice-card">

              <div className="aics-tool-icon aics-color-1">↑</div>

              <h3>Upload Your Own Content</h3>
              <p>
                Manage your existing images, videos and
                marketing assets.
              </p>

              <div className="aics-upload-preview">
                <span>↑</span>
                <strong>Drag & Drop Your Content</strong>
                <small>Images · Videos · Media files</small>
                <Link to="/signup">Sign up to manage files</Link>
              </div>

              <ul className="aics-check-list">
                <li>Upload existing images</li>
                <li>Upload videos and reels</li>
                <li>Write your own captions</li>
                <li>Enhance content with AI when available</li>
                <li>Save files to the media library</li>
              </ul>

            </article>

            <article className="aics-choice-card">

              <div className="aics-tool-icon aics-color-0">✦</div>

              <h3>Generate Content With AI</h3>
              <p>
                Transform your ideas into original and
                engaging social media content.
              </p>

              <div className="aics-ai-upload">
                <span>✦</span>
                <strong>Describe Your Idea</strong>
                <small>Turn imagination into creativity</small>
                <a href="#aics-studio">Explore AI demo →</a>
              </div>

              <ul className="aics-check-list">
                <li>Generate captions and posts</li>
                <li>Create AI image concepts</li>
                <li>Create video and reel concepts</li>
                <li>Generate marketing ideas</li>
                <li>Customize your brand voice</li>
              </ul>

            </article>

          </div>
        </div>
      </section>

      {/* ================= TEMPLATES ================= */}

      <section className="aics-section aics-soft-section">
        <div className="aics-container">

          <div className="aics-section-heading">
            <span className="aics-eyebrow">CREATIVE INSPIRATION</span>
            <h2>Start With Beautiful Content Templates</h2>
            <p>
              Explore sample creative designs for different
              industries and marketing objectives.
            </p>
          </div>

          <div className="aics-template-grid">
            {templates.map((template) => (
              <article
                className="aics-template-card"
                key={template.title}
              >
                <div
                  className={`aics-template-art ${template.theme}`}
                >
                  <span className="aics-template-category">
                    {template.category}
                  </span>

                  <span className="aics-template-symbol">
                    {template.symbol}
                  </span>

                  <h3>{template.headline}</h3>
                  <p>{template.subtitle}</p>
                </div>

                <div className="aics-template-info">
                  <h3>{template.title}</h3>

                  <button
                    type="button"
                    onClick={() => selectTemplate(template)}
                  >
                    Try prompt →
                  </button>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ================= CONTENT LIBRARY ================= */}

      <section className="aics-section">
        <div className="aics-container aics-split-grid">

          <div className="aics-feature-content">
            <span className="aics-eyebrow">CONTENT MANAGEMENT</span>
            <h2>All Your Creative Assets in One Place</h2>

            <p>
              Organize uploaded content, AI-generated assets,
              captions and campaign creatives in a centralized
              content library.
            </p>

            <ul className="aics-check-list">
              <li>Store images, videos and text content</li>
              <li>Organize content by type and campaign</li>
              <li>Find and reuse creative assets</li>
              <li>Manage uploaded and AI-generated content</li>
              <li>Prepare content for scheduling and publishing</li>
            </ul>

            <Link to="/signup" className="aics-btn aics-btn-primary">
              Explore Content Management →
            </Link>
          </div>

          <div className="aics-library">

            <div className="aics-library-header">
              <div>
                <h3>My Content Library</h3>
                <p>Sample workspace data</p>
              </div>

              <span className="aics-tag">Demo</span>
            </div>

            <div className="aics-library-stats">

              {[
                ["Total Assets", 128],
                ["Images", 64],
                ["Videos", 24],
                ["Text", 40],
              ].map(([title, count]) => (
                <div key={title}>
                  <span>{title}</span>
                  <strong>{count}</strong>
                </div>
              ))}

            </div>

            <div className="aics-library-list">

              {[
                ["▧", "Summer Campaign Creative", "AI Image"],
                ["▶", "New Product Launch Reel", "AI Video"],
                ["✎", "Instagram Promotional Caption", "AI Text"],
                ["▧", "Brand Collection", "Uploaded Image"],
              ].map(([icon, title, type], index) => (
                <div className="aics-library-item" key={title}>

                  <div
                    className={`aics-tool-icon aics-color-${index}`}
                  >
                    {icon}
                  </div>

                  <div className="aics-library-item-info">
                    <strong>{title}</strong>
                    <small>{type} · Sample asset</small>
                  </div>

                  <span className="aics-library-status">Ready</span>
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* ================= AI QUOTA ================= */}

      <section className="aics-section aics-soft-section">
        <div className="aics-container aics-split-grid">

          <div className="aics-quota-card">

            <div className="aics-library-header">
              <div>
                <h3>AI Usage Overview</h3>
                <p>Illustrative monthly quota</p>
              </div>

              <span className="aics-tag">Demo</span>
            </div>

            <div className="aics-total-quota">
              <strong>650</strong>
              <span> / 1,000 credits</span>
            </div>

            <div className="aics-progress">
              <div style={{ width: "65%" }} />
            </div>

            <div className="aics-quota-caption">
              <span>65% used</span>
              <strong>350 credits remaining</strong>
            </div>

            <div className="aics-quota-details">

              {[
                ["Text Generation", 150, 300, "#2563eb"],
                ["Image Generation", 250, 400, "#7c3aed"],
                ["Video Generation", 200, 250, "#db2777"],
                ["Other AI Tools", 50, 50, "#0d9488"],
              ].map(([title, used, total, color]) => (
                <div className="aics-quota-item" key={title}>

                  <div className="aics-quota-item-heading">
                    <span>{title}</span>
                    <span>{used} / {total}</span>
                  </div>

                  <div className="aics-progress small">
                    <div
                      style={{
                        width: `${(used / total) * 100}%`,
                        background: color,
                      }}
                    />
                  </div>
                </div>
              ))}

            </div>
          </div>

          <div className="aics-feature-content">
            <span className="aics-eyebrow">AI USAGE MANAGEMENT</span>
            <h2>Stay in Control of Your AI Usage</h2>

            <p>
              The proposed AI quota dashboard will help customers
              understand their allocated credits, usage and
              remaining generation capacity.
            </p>

            <ul className="aics-check-list">
              <li>Track monthly AI credit usage</li>
              <li>Monitor text, image and video consumption</li>
              <li>View remaining credits</li>
              <li>Manage customer-specific quotas</li>
              <li>Control usage through subscription plans</li>
            </ul>

            <p className="aics-demo-note">
              Actual credit limits and consumption rules will
              depend on the implemented AI services and plans.
            </p>
          </div>

        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="aics-section">
        <div className="aics-container">

          <div className="aics-section-heading">
            <span className="aics-eyebrow">SIMPLE WORKFLOW</span>
            <h2>From an Idea to a Published Post</h2>
            <p>
              Discover the complete content creation journey.
            </p>
          </div>

          <div className="aics-workflow-grid">

            {workflow.map((step, index) => (
              <article className="aics-workflow-card" key={step.title}>

                <span className="aics-step-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>

              </article>
            ))}

          </div>

          <div className="aics-publish-banner">
            <div>
              <h3>Ready to Share Your Content?</h3>
              <p>
                Connect your eligible social media accounts to
                access supported publishing workflows.
              </p>
            </div>

            <div className="aics-publish-platforms">
              <PlatformIcon platform="Facebook" />
              <PlatformIcon platform="Instagram" />

              <Link
                to="/connect-account"
                className="aics-btn aics-btn-primary"
              >
                Connect Accounts →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ================= FAQ ================= */}

      <section className="aics-section aics-soft-section">
        <div className="aics-container">

          <div className="aics-section-heading">
            <span className="aics-eyebrow">NEED MORE INFORMATION?</span>
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know about AI Content Studio.</p>
          </div>

          <div className="aics-faq-list">

            {faqs.map((faq, index) => (
              <div
                className={`aics-faq-item ${
                  activeFaq === index ? "open" : ""
                }`}
                key={faq.question}
              >

                <button
                  type="button"
                  className="aics-faq-question"
                  aria-expanded={activeFaq === index}
                  aria-controls={`aics-answer-${index}`}
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? null : index)
                  }
                >
                  <span>{faq.question}</span>
                  <span className="aics-faq-icon">
                    {activeFaq === index ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={`aics-answer-${index}`}
                  className="aics-faq-answer"
                  hidden={activeFaq !== index}
                >
                  {faq.answer}
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="aics-final-cta">
        <div className="aics-container">

          <div className="aics-cta-symbol">✦</div>

          <span className="aics-cta-eyebrow">
            CREATE SMARTER. GROW FASTER.
          </span>

          <h2>Your Creativity. Supercharged by AI.</h2>

          <p>
            Transform the way you create and manage social media
            content with Alchemize Technologies AI Content Studio.
          </p>

          <div className="aics-actions aics-centered-actions">

            <Link to="/signup" className="aics-btn aics-btn-white">
              Start Creating →
            </Link>

            <Link to="/demo" className="aics-btn aics-btn-light-outline">
              Request a Demo
            </Link>

          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="aics-footer">
        <div className="aics-container aics-footer-inner">
          <div>
            <strong>Alchemize Technologies</strong>
            <p>Intelligent tools for modern businesses.</p>
          </div>

          <div className="aics-footer-links">
            <Link to="/social-media-management">Social Media</Link>
            <Link to="/connect-account">Connect Accounts</Link>
            <Link to="/customer-support">Support</Link>
            <Link to="/contact-us">Contact Us</Link>
          </div>

          <span>
            © {new Date().getFullYear()} Alchemize Technologies.
          </span>
        </div>
      </footer>

    </main>
  );
}