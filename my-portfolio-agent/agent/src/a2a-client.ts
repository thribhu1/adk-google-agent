/*
 * A2A Client
 *
 * Client for communicating with the A2A agent that generates A2UI content.
 * This client talks to the remote agent (locally or on Agent Engine).
 */

import { getIdToken } from "./firebase-auth";
import portfolioData from "./portfolio-data.json";

// Helper to get auth headers for API requests
async function getAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  const token = await getIdToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  return headers;
}

export interface SourceInfo {
  url: string;
  title: string;
  provider: string;
}

export interface A2UIResponse {
  format: string;
  a2ui: unknown[];
  surfaceId: string;
  source?: SourceInfo;
  error?: string;
}

export class A2AClient {
  private baseUrl: string;

  constructor(baseUrl: string = "/a2ui-agent") {
    this.baseUrl = baseUrl;
  }

  /**
   * Generate A2UI content from the agent.
   */
  async generateContent(
    format: string,
    context: string = ""
  ): Promise<A2UIResponse> {
    console.log(`[A2AClient] Requesting ${format} content`);

    const lowerFormat = format.toLowerCase();
    const backendFormat = lowerFormat === "blog" ? "blog_cards" : (lowerFormat === "video" || lowerFormat === "video_cards") ? "video_cards" : (lowerFormat === "matrix" || lowerFormat === "framework") ? "matrix" : (lowerFormat === "charts" || lowerFormat === "radar") ? "charts" : lowerFormat;

    // "Gems" are fixed-content modules that should always use local fallbacks for reliability and consistency.
    // New questions or general queries will continue through to the remote Agent Engine.
    if (
      backendFormat === "podcast" ||
      backendFormat === "audio" ||
      backendFormat === "video" ||
      backendFormat === "blog_cards" ||
      backendFormat === "video_cards" ||
      backendFormat === "awards" ||
      backendFormat === "certs" ||
      backendFormat === "speaker" ||
      backendFormat === "testimonials" ||
      backendFormat === "gallery" ||
      backendFormat === "timeline" ||
      backendFormat === "matrix" ||
      backendFormat === "charts" ||
      backendFormat === "flashcards" ||
      backendFormat === "quiz" ||
      backendFormat === "bubble" ||
      backendFormat === "weather" ||
      backendFormat === "stock" ||
      backendFormat === "time" ||
      backendFormat === "general"
    ) {
      console.log(`[A2AClient] Using local fallback for Gem: ${format}`);
      return this.getFallbackContent(backendFormat, context);
    }

    console.log(`[A2AClient] Routing new query to Agent Engine for format: ${format}`);

    try {
      const response = await fetch(`${this.baseUrl}/a2a/query`, {
        method: "POST",
        headers: await getAuthHeaders(),
        body: JSON.stringify({
          message: context ? `${backendFormat}:${context}` : backendFormat,
          session_id: this.getSessionId(),
          extensions: ["https://a2ui.org/a2a-extension/a2ui/v0.8"],
        }),
      });

      if (!response.ok) {
        throw new Error(`Agent error: ${response.status}`);
      }

      const data = await response.json();
      console.log(`[A2AClient] Received response:`, data);

      // Check if the response has valid A2UI content
      // If empty, has an error, or agent couldn't fulfill request, use fallback
      if (
        !data.a2ui ||
        data.a2ui.length === 0 ||
        data.error ||
        data.rawText?.includes("cannot fulfill") ||
        data.rawText?.includes("do not have the functionality")
      ) {
        console.log(`[A2AClient] Agent returned empty/error, using fallback for ${backendFormat}`);
        return this.getFallbackContent(backendFormat, context);
      }

      // Special case: if we requested a quiz but agent returned flashcards,
      // use our quiz fallback instead (agent doesn't know about QuizCard)
      if (backendFormat === "quiz") {
        const a2uiStr = JSON.stringify(data.a2ui);
        if (a2uiStr.includes("Flashcard") && !a2uiStr.includes("QuizCard")) {
          console.log(`[A2AClient] Agent returned Flashcards for quiz request, using QuizCard fallback`);
          return this.getFallbackContent(backendFormat, context);
        }
      }

      return data as A2UIResponse;
    } catch (error) {
      console.error("[A2AClient] Error calling agent:", error);

      // Return fallback content for demo purposes
      return this.getFallbackContent(backendFormat, context);
    }
  }

  /**
   * Stream A2UI content from the agent (for long-running generation).
   */
  async *streamContent(
    format: string,
    context: string = ""
  ): AsyncGenerator<{ status: string; data?: A2UIResponse }> {
    console.log(`[A2AClient] Streaming ${format} content`);

    try {
      const response = await fetch(`${this.baseUrl}/a2a/stream`, {
        method: "POST",
        headers: await getAuthHeaders(),
        body: JSON.stringify({
          message: context ? `${format}:${context}` : format,
          session_id: this.getSessionId(),
          extensions: ["https://a2ui.org/a2a-extension/a2ui/v0.8"],
        }),
      });

      if (!response.ok) {
        throw new Error(`Agent error: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("No response body");
      }

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // Parse SSE events
        const lines = buffer.split("\n\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = JSON.parse(line.slice(6));
            if (data.is_task_complete) {
              yield { status: "complete", data: data.content };
            } else {
              yield { status: "processing" };
            }
          }
        }
      }
    } catch (error) {
      console.error("[A2AClient] Stream error:", error);
      const lowerFormat = format.toLowerCase();
      const backendFormat = lowerFormat === "blog" ? "blog_cards" : lowerFormat;
      yield { status: "complete", data: this.getFallbackContent(backendFormat, context) };
    }
  }

  /**
   * Get or create a session ID.
   */
  private getSessionId(): string {
    let sessionId = sessionStorage.getItem("a2ui_session_id");
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      sessionStorage.setItem("a2ui_session_id", sessionId);
    }
    return sessionId;
  }

  /**
   * Get fallback content for demo purposes when agent is unavailable.
   */
  /**
   * Get fallback content for demo purposes when agent is unavailable.
   */
  private getFallbackContent(format: string, context: string = ""): A2UIResponse {
    const surfaceId = "learningContent";
    const data = portfolioData as any;
    const PROFILE = data.PROFILE || {};
    const EXPERIENCE: any[] = Array.isArray(data.EXPERIENCE) ? data.EXPERIENCE : [];
    const CERTIFICATIONS: any[] = Array.isArray(data.CERTIFICATIONS) ? data.CERTIFICATIONS : [];
    const TESTIMONIALS: any[] = Array.isArray(data.TESTIMONIALS) ? data.TESTIMONIALS : [];
    const PROJECTS: any[] = Array.isArray(data.PROJECTS) ? data.PROJECTS : [];
    const AWARDS: any[] = Array.isArray(data.AWARDS) && data.AWARDS.length > 0
      ? data.AWARDS
      : (Array.isArray(data.ACHIEVEMENTS) ? data.ACHIEVEMENTS : []);
    const firstName = (PROFILE.name || "Candidate").split(" ")[0];

    const links = {
      linkedin: PROFILE.links?.linkedin || "",
      github: PROFILE.links?.github || "",
      youtube: PROFILE.links?.youtube || PROFILE.links?.github || PROFILE.links?.linkedin || "",
      medium: PROFILE.links?.medium || PROFILE.links?.github || PROFILE.links?.linkedin || "",
      portfolio: PROFILE.links?.portfolio || PROFILE.links?.linkedin || PROFILE.links?.github || "",
    };

    const SPEAKING: any[] = Array.isArray(data.SPEAKING) && data.SPEAKING.length > 0
      ? data.SPEAKING
      : EXPERIENCE.slice(0, 2).map((exp: any) => ({
          title: `${exp.role} @ ${exp.company}`,
          description: exp.impact || (exp.highlights || []).slice(0, 2).join(" | "),
        }));

    const VIDEOS: any[] = Array.isArray(data.VIDEOS) && data.VIDEOS.length > 0
      ? data.VIDEOS
      : PROJECTS.slice(0, 4).map((project: any) => ({
          title: project.title,
          description: project.description || project.impact || "",
          thumbnail: PROFILE.profile_pic || "/assets/profile.jpg",
          url: links.github || links.linkedin || "",
        }));

    const BLOGS: any[] = Array.isArray(data.BLOGS) && data.BLOGS.length > 0
      ? data.BLOGS
      : (Array.isArray(data.PUBLICATIONS) ? data.PUBLICATIONS : []).map((p: any) => ({
          title: p.title || "Publication",
          description: p.description || p.summary || "",
          image: "/assets/blog-a2ui.png",
          url: p.url || links.github || links.linkedin || "",
        }));

    const GALLERY: any[] = Array.isArray(data.GALLERY) && data.GALLERY.length > 0
      ? data.GALLERY
      : PROJECTS.slice(0, 6).map((p: any) => ({
          title: p.title,
          description: p.impact || p.description || "",
          image: PROFILE.profile_pic || "/assets/profile.jpg",
          url: links.github || links.linkedin || "",
        }));

    switch (format.toLowerCase()) {
      case "flashcards":
        const latestExperience = EXPERIENCE[0];
        const certCount = CERTIFICATIONS.length;
        const skillPool = [
          {
            front: `What is ${firstName}'s current focus area?`,
            back: latestExperience
              ? `${latestExperience.role} at ${latestExperience.company}. Focused on ${latestExperience.impact || "scalable ML and data systems"}.`
              : `${firstName} specializes in scalable ML and data engineering systems.`,
            category: "Skill Matcher"
          },
          {
            front: `How strong is ${firstName}'s cloud + ML credentials?`,
            back: certCount > 0
              ? `${firstName} has ${certCount} listed certification${certCount > 1 ? "s" : ""} and hands-on cloud experience across production systems.`
              : `${firstName} demonstrates production cloud and ML engineering expertise through multiple enterprise roles.`,
            category: "Cloud Mastery"
          },
          {
            front: "What are core AI/ML competencies?",
            back: "Machine learning systems, feature engineering, pipeline modernization, ETL automation, and production observability.",
            category: "Technical Skills"
          },
          {
            front: "How does this profile approach enterprise data?",
            back: "Builds robust data pipelines with strong testing, clean architecture boundaries, and production reliability improvements.",
            category: "Data Strategy"
          }
        ];

        const fitPool = [
          {
            front: `How does ${firstName}'s background fit an AI/ML leadership role?`,
            back: `${firstName} combines software engineering, data engineering, and ML system delivery across multiple production environments.`,
            category: "Fit Analyzer"
          },
          {
            front: "What is his architectural philosophy for AI?",
            back: "Architecture-first ML systems with strong data contracts, testability, and reproducible deployment workflows.",
            category: "Visionary Fit"
          },
          {
            front: `Why is ${firstName} a good fit for high-scale ML systems?`,
            back: "Proven track record with large-scale ETL, cloud automation, model modernization, and production incident reduction.",
            category: "Enterprise Fit"
          },
          {
            front: "What kind of measurable impact is shown?",
            back: latestExperience?.impact || "Delivered measurable reliability and performance gains in production ML pipelines.",
            category: "Project Impact"
          },
          {
            front: "What professional strengths stand out most?",
            back: "Consistent execution in pipeline reliability, ML model quality, cloud-native implementation, and cross-team collaboration.",
            category: "Leadership Sentiment"
          }
        ];

        // Determine which pool to favor based on context
        const isSkillQuery = context.toLowerCase().includes("skill") || context.toLowerCase().includes("matcher");
        const isFitQuery = context.toLowerCase().includes("fit") || context.toLowerCase().includes("analyzer") || context.toLowerCase().includes("analyze");

        let flashcardPool;
        if (isSkillQuery) {
          flashcardPool = skillPool;
        } else if (isFitQuery) {
          flashcardPool = fitPool;
        } else {
          flashcardPool = [...skillPool, ...fitPool];
        }

        // Robust Fisher-Yates shuffle
        const shuffle = (array: any[]) => {
          for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
          }
          return array;
        };

        const shuffled = shuffle([...flashcardPool]).slice(0, 3);

        return {
          format: "flashcards",
          surfaceId,
          source: { provider: "Portfolio", url: links.linkedin || links.github, title: "Career Highlights" },
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["headerText", "flashcardRow"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "headerText",
                    component: {
                      Text: {
                        text: { literalString: `Career Highlights & Insights: ${PROFILE.name}` },
                        usageHint: "h3",
                      },
                    },
                  },
                  {
                    id: "flashcardRow",
                    component: {
                      Row: {
                        children: { explicitList: ["card1", "card2", "card3"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  ...shuffled.map((card, i) => ({
                    id: `card${i + 1}`,
                    component: {
                      Flashcard: {
                        front: card.front,
                        back: card.back,
                        category: card.category,
                      },
                    },
                  })),
                ],
              },
            },
          ],
        };

      case "timeline":
        return {
          format: "timeline",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", ...EXPERIENCE.map((_, i) => `exp${i}`)] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Professional Career Timeline" },
                        usageHint: "h2",
                      },
                    },
                  },
                  ...EXPERIENCE.map((exp: any, i: number) => ({
                    id: `exp${i}`,
                    component: {
                      ExperienceCard: {
                        company: exp.company,
                        role: exp.role,
                        period: exp.period,
                        logo: exp.logo || "business",
                        color: exp.color || "#4285F4",
                        highlights: exp.highlights,
                        impact: exp.impact,
                      },
                    },
                  })),
                ],
              },
            },
          ],
        };
      case "awards":
        return {
          format: "awards",
          surfaceId,
          source: { provider: "LinkedIn", url: links.linkedin || links.github, title: "Achievements" },
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "awardRow"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Key Industry Awards & Honors 🏆" },
                        usageHint: "h2",
                      },
                    },
                  },
                  {
                    id: "awardRow",
                    component: {
                      Row: {
                        children: { explicitList: AWARDS.slice(0, 3).map((_, i) => `a${i}`) },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  ...AWARDS.slice(0, 3).map((award: any, i: number) => ({
                    id: `a${i}`,
                    component: {
                      PortfolioCard: {
                        type: "project",
                        title: award.title,
                        description: award.description,
                        image: award.image,
                        url: award.url
                      }
                    },
                  })),
                ],
              },
            },
          ],
        };

      case "certs":
        return {
          format: "certs",
          surfaceId,
          source: { provider: "Credentials", url: links.linkedin || links.github, title: "Certification Highlights" },
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "certRow"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Professional Cloud Certifications ☁️" },
                        usageHint: "h2",
                      },
                    },
                  },
                  {
                    id: "certRow",
                    component: {
                      Row: {
                        children: { explicitList: CERTIFICATIONS.slice(0, 3).map((_, i) => `c${i}`) },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  ...CERTIFICATIONS.slice(0, 3).map((cert: any, i: number) => ({
                    id: `c${i}`,
                    component: {
                      PortfolioCard: {
                        type: "project",
                        title: cert.title,
                        description: cert.description,
                        image: cert.image,
                        url: cert.url
                      }
                    },
                  })),
                ],
              },
            },
          ],
        };

      case "speaker":
        return {
          format: "speaker",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "speakerRow"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Global Speaking Engagements" },
                        usageHint: "h2",
                      },
                    },
                  },
                  {
                    id: "speakerRow",
                    component: {
                      Row: {
                        children: { explicitList: SPEAKING.slice(0, 2).map((_, i) => `s${i}`) },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  ...SPEAKING.slice(0, 2).map((s: any, i: number) => ({
                    id: `s${i}`,
                    component: {
                      Flashcard: {
                        front: s.title,
                        back: s.description,
                        category: "Public Speaking"
                      }
                    },
                  })),
                ],
              },
            },
          ],
        };

      case "testimonials":
        return {
          format: "testimonials",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "testimonialRow"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Googler Feedback & Testimonials" },
                        usageHint: "h2",
                      },
                    },
                  },
                  {
                    id: "testimonialRow",
                    component: {
                      Row: {
                        children: { explicitList: TESTIMONIALS.map((_: any, i: number) => `t${i}`) },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  ...TESTIMONIALS.map((t: any, i: number) => ({
                    id: `t${i}`,
                    component: {
                      Flashcard: {
                        front: t.author,
                        back: t.quote,
                        category: "Googler Feedback",
                      },
                    },
                  })),
                ],
              },
            },
          ],
        };

      case "video_cards":
        return {
          format: "video_cards",
          surfaceId,
          source: { provider: "Portfolio", url: links.youtube || links.linkedin || links.github, title: "Video Highlights" },
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "videoRow1", "videoRow2"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Cinema Hub 🎬" },
                        usageHint: "h2",
                      },
                    },
                  },
                  {
                    id: "videoRow1",
                    component: {
                      Row: {
                        children: { explicitList: ["v0", "v1"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "videoRow2",
                    component: {
                      Row: {
                        children: { explicitList: ["v2", "v3"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  ...VIDEOS.slice(0, 4).map((v: any, i: number) => ({
                    id: `v${i}`,
                    component: {
                      PortfolioCard: {
                        type: "video",
                        title: v.title,
                        description: v.description,
                        image: v.thumbnail,
                        url: v.url
                      }
                    },
                  })),
                ],
              },
            },
          ],
        };

      case "blog_cards":
        console.log("[A2AClient] Generating blog_cards fallback");
        const blogItems = [
          {
            title: "Intro to Agents Whitepaper",
            description: "The definitive Kaggle guide with 1.5M+ attendees reached.",
            image: "/assets/blog-a2ui.png",
            url: "https://www.kaggle.com/whitepaper-introduction-to-agents"
          },
          ...(BLOGS || []).slice(0, 5)
        ];

        return {
          format: "blog_cards",
          surfaceId,
          source: { provider: "Publications", url: links.medium || links.github || links.linkedin, title: "Insight Stream" },
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "blogRow1", "blogRow2"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Insight Stream ✍️" },
                        usageHint: "h2",
                      },
                    },
                  },
                  {
                    id: "blogRow1",
                    component: {
                      Row: {
                        children: { explicitList: ["b0", "b1", "b2"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "blogRow2",
                    component: {
                      Row: {
                        children: { explicitList: ["b3", "b4", "b5"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  ...blogItems.slice(0, 6).map((b: any, i: number) => ({
                    id: `b${i}`,
                    component: {
                      PortfolioCard: {
                        type: "blog",
                        title: b.title,
                        description: b.description,
                        image: b.image,
                        url: b.url
                      }
                    },
                  })),
                ],
              },
            },
          ],
        };

      case "gallery":
        return {
          format: "gallery",
          surfaceId,
          source: { provider: "Portfolio", url: links.portfolio || links.linkedin || links.github, title: "Project Gallery" },
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "galleryRow"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Hall of Mastery 🖼️" },
                        usageHint: "h2",
                      },
                    },
                  },
                  {
                    id: "galleryRow",
                    component: {
                      Row: {
                        children: { explicitList: (GALLERY || []).slice(0, 3).map((_, i) => `g${i}`) },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  ...(GALLERY || []).slice(0, 3).map((g: any, i: number) => ({
                    id: `g${i}`,
                    component: {
                      PortfolioCard: {
                        type: "project",
                        title: g.title,
                        image: g.image,
                        description: g.description,
                        url: g.url || ""
                      },
                    },
                  })),
                ],
              },
            },
          ],
        };

      case "podcast":
      case "audio":
        return {
          format: "audio",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "audioCard" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  { id: "audioCard", component: { Card: { child: "audioContent" } } },
                  {
                    id: "audioContent",
                    component: {
                      Column: {
                        children: { explicitList: ["audioHeader", "audioPlayer", "audioDescription"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "audioHeader",
                    component: {
                      Row: {
                        children: { explicitList: ["audioIcon", "audioTitle"] },
                        distribution: "start",
                        alignment: "center",
                      },
                    },
                  },
                  { id: "audioIcon", component: { Icon: { name: "podcasts" } } },
                  { id: "audioTitle", component: { Text: { text: "Portfolio Deep Dive", usageHint: "h3" } } },
                  {
                    id: "audioPlayer",
                    component: {
                      AudioPlayer: {
                        url: "/assets/podcast.m4a",
                        audioTitle: `${PROFILE.name || "Portfolio"}: Career & Vision`,
                        audioDescription: `A personalized audio overview of ${firstName}'s journey.`,
                      },
                    },
                  },
                  {
                    id: "audioDescription",
                    component: {
                      Text: {
                        text: `A deep dive into ${firstName}'s background and engineering approach.`,
                        usageHint: "body",
                      },
                    },
                  },
                ],
              },
            },
          ],
        };

      case "matrix":
      case "creative":
        return {
          format: "matrix",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      StrategicMatrix: {
                        title: "Strategic Integration Matrix: Agentic workflows",
                        cells: [
                          {
                            id: "cell1",
                            phase: "Discovery Phase",
                            role: "Context Injection",
                            highlights: ["LLM Grounding", "Retrieval Augmented Generation (RAG)"],
                            impact: "Foundational baseline for all enterprise agents.",
                            color: "#4285F4",
                            logo: "search"
                          },
                          {
                            id: "cell2",
                            phase: "Reasoning Phase",
                            role: "Thought Chains",
                            highlights: ["Self-Correction", "Multi-step Planning"],
                            impact: "Enables agents to solve complex, non-linear problems.",
                            color: "#34A853",
                            logo: "psychology"
                          },
                          {
                            id: "cell3",
                            phase: "Action Phase",
                            role: "Tool Execution",
                            highlights: ["API Integration", "State Mutation"],
                            impact: "Transition from 'talking' AI to 'doing' AI.",
                            color: "#FBBC04",
                            logo: "bolt"
                          },
                          {
                            id: "cell4",
                            phase: "Governance Phase",
                            role: "Policy Guardrails",
                            highlights: ["Verification", "Traceability"],
                            impact: "Ensures safety and alignment at global scale.",
                            color: "#EA4335",
                            logo: "shield"
                          }
                        ]
                      }
                    }
                  }
                ],
              },
            },
          ],
        };

      case "charts":
      case "radar":
        return {
          format: "charts",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      SkillRadar: {
                        title: "Technical Proficiency Radar",
                        skills: [
                          { subject: "AI/ML", value: 95 },
                          { subject: "Cloud", value: 98 },
                          { subject: "Data", value: 90 },
                          { subject: "Strategy", value: 85 },
                          { subject: "Product", value: 88 }
                        ]
                      }
                    }
                  }
                ],
              },
            },
          ],
        };

      case "quiz":
        const lowerQuizContext = context.toLowerCase();
        let quizTitle = "Portfolio Challenge: General Knowledge 🧠";
        let quizQuestion = `How many listed certifications does ${firstName} have in this portfolio?`;
        let quizCategory = "Certification Mastery";
        let quizOptions = [
          { label: "0", value: "0", isCorrect: CERTIFICATIONS.length === 0 },
          { label: "1", value: "1", isCorrect: CERTIFICATIONS.length === 1 },
          { label: "2", value: "2", isCorrect: CERTIFICATIONS.length === 2 },
          { label: String(CERTIFICATIONS.length), value: String(CERTIFICATIONS.length), isCorrect: true }
        ];
        let quizExplanation = `${firstName} has ${CERTIFICATIONS.length} certification${CERTIFICATIONS.length === 1 ? "" : "s"} listed in this portfolio dataset.`;

        if (lowerQuizContext.includes("google") || lowerQuizContext.includes("next") || lowerQuizContext.includes("cloud")) {
          const cloudCompanies = EXPERIENCE.filter((exp) =>
            String(exp.company || "").toLowerCase().includes("amazon") ||
            String(exp.company || "").toLowerCase().includes("aws") ||
            String(exp.company || "").toLowerCase().includes("sojern")
          );
          const firstCloudCompany = cloudCompanies[0]?.company || EXPERIENCE[0]?.company || "the current company";
          quizTitle = "Cloud Challenge ☁️";
          quizQuestion = `Which company best represents ${firstName}'s recent cloud/ML production work?`;
          quizCategory = "Cloud Experience";
          quizOptions = [
            { label: firstCloudCompany, value: "target", isCorrect: true },
            { label: "Unknown Company A", value: "a", isCorrect: false },
            { label: "Unknown Company B", value: "b", isCorrect: false },
            { label: "Unknown Company C", value: "c", isCorrect: false }
          ];
          quizExplanation = `Based on this portfolio, ${firstName}'s cloud-focused production work includes ${firstCloudCompany}.`;
        } else if (lowerQuizContext.includes("aws") || lowerQuizContext.includes("amazon")) {
          const amazonExp = EXPERIENCE.find((exp) =>
            String(exp.company || "").toLowerCase().includes("amazon")
          );
          quizTitle = "Cloud Challenge: Amazon/AWS 🟠";
          quizQuestion = `What role did ${firstName} hold at Amazon?`;
          quizCategory = "Amazon Career";
          quizOptions = [
            { label: amazonExp?.role || "Software Engineer", value: "target", isCorrect: true },
            { label: "Data Scientist", value: "ds", isCorrect: false },
            { label: "Technical Account Manager", value: "tam", isCorrect: false },
            { label: "Product Manager", value: "pm", isCorrect: false }
          ];
          quizExplanation = amazonExp
            ? `${firstName} worked at Amazon as ${amazonExp.role}.`
            : `${firstName}'s portfolio includes production AWS/Amazon cloud engineering work.`;
        } else if (lowerQuizContext.includes("project") || lowerQuizContext.includes("impact")) {
          const topProject = PROJECTS[0];
          quizTitle = "Project Impact Challenge 🏅";
          quizQuestion = `Which project appears as a top highlight for ${firstName}?`;
          quizCategory = "Major Projects";
          quizOptions = [
            { label: topProject?.title || "ML Pipeline Modernization", value: "target", isCorrect: true },
            { label: "Generic Project A", value: "a", isCorrect: false },
            { label: "Generic Project B", value: "b", isCorrect: false },
            { label: "Generic Project C", value: "c", isCorrect: false }
          ];
          quizExplanation = topProject
            ? `${firstName}'s highlighted project includes "${topProject.title}".`
            : `${firstName}'s portfolio highlights production ML and data engineering projects.`;
        } else if (lowerQuizContext.includes("agent") || lowerQuizContext.includes("a2ui") || lowerQuizContext.includes("workflow")) {
          quizTitle = "Future Challenge: ML Systems ⚡";
          quizQuestion = `${firstName}'s work emphasizes which outcome most?`;
          quizCategory = "Thought Leadership";
          quizOptions = [
            { label: "Reliable production ML/data systems", value: "systems", isCorrect: true },
            { label: "Pure front-end styling", value: "ui", isCorrect: false },
            { label: "Blockchain-first architecture", value: "blockchain", isCorrect: false },
            { label: "Ad-only campaign tooling", value: "ads", isCorrect: false }
          ];
          quizExplanation = `${firstName}'s profile emphasizes production reliability, ML pipeline quality, and scalable data engineering execution.`;
        }

        return {
          format: "quiz",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "q1"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: quizTitle },
                        usageHint: "h3",
                      },
                    },
                  },
                  {
                    id: "q1",
                    component: {
                      QuizCard: {
                        question: quizQuestion,
                        category: quizCategory,
                        options: quizOptions,
                        explanation: quizExplanation
                      }
                    }
                  }
                ],
              },
            },
          ],
        };

      case "video":
        const primaryVideo = VIDEOS[0] || {
          title: `${firstName} Portfolio Overview`,
          url: links.github || links.linkedin || "",
          description: PROFILE.summary || "Portfolio overview",
        };
        return {
          format: "video",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "videoCard" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  { id: "videoCard", component: { Card: { child: "videoContent" } } },
                  {
                    id: "videoContent",
                    component: {
                      Column: {
                        children: { explicitList: ["videoTitle", "videoPlayer", "videoDescription"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  { id: "videoTitle", component: { Text: { text: primaryVideo.title, usageHint: "h3" } } },
                  { id: "videoPlayer", component: { Video: { url: primaryVideo.url } } },
                  { id: "videoDescription", component: { Text: { text: primaryVideo.description, usageHint: "body" } } },
                ],
              },
            },
          ],
        };

      case "image":
      case "bubble":
        const bubbleImages = ["/assets/bubble_head.png", "/assets/bubble_head_2.png"];
        return {
          format: "bubble",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "bubbleRow"] },
                        distribution: "center",
                        alignment: "center",
                      }
                    }
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Portfolio Highlights: Bubble Heads" },
                        usageHint: "h3",
                      }
                    }
                  },
                  {
                    id: "bubbleRow",
                    component: {
                      Row: {
                        children: { explicitList: bubbleImages.map((_, i) => `b${i}`) },
                        distribution: "center",
                        alignment: "center",
                      }
                    }
                  },
                  ...bubbleImages.map((img: string, i: number) => ({
                    id: `b${i}`,
                    component: {
                      ProfileBubble: {
                        image: img,
                        size: "220px"
                      }
                    }
                  }))
                ]
              }
            }
          ]
        };

      case "weather":
        const location = PROFILE.location || "your location";
        return {
          format: "weather",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "weatherCard"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: `Local Conditions: ${location} 🌤️` },
                        usageHint: "h3",
                      },
                    },
                  },
                  {
                    id: "weatherCard",
                    component: {
                      StrategicMatrix: {
                        title: `Current Weather: ${location} 📍`,
                        cells: [
                          {
                            id: "w1",
                            phase: "Temperature",
                            role: "52°F",
                            highlights: ["Overcast", "Light Showers"],
                            impact: "Sample weather panel for demo preview.",
                            color: "#4285F4",
                            logo: "cloud"
                          },
                          {
                            id: "w2",
                            phase: "Humidity",
                            role: "84%",
                            highlights: ["High moisture", "Soft mist"],
                            impact: "Coffee house weather ☕.",
                            color: "#34A853",
                            logo: "water_drop"
                          }
                        ]
                      }
                    }
                  }
                ],
              },
            },
          ],
        };

      case "stock":
        return {
          format: "stock",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "stockCard"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: "Market Flash: Alphabet Inc. (GOOGL) 📈" },
                        usageHint: "h3",
                      },
                    },
                  },
                  {
                    id: "stockCard",
                    component: {
                      StrategicMatrix: {
                        title: "Live Market Data: Nasdaq 📊",
                        cells: [
                          {
                            id: "s1",
                            phase: "Price",
                            role: "$192.45",
                            highlights: ["+2.34 (1.23%)", "At current close"],
                            impact: "Strong bullish momentum 🚀.",
                            color: "#34A853",
                            logo: "trending_up"
                          },
                          {
                            id: "s2",
                            phase: "Volume",
                            role: "24.5M",
                            highlights: ["High liquidity", "Institutional interest"],
                            impact: "Active trading session ✅.",
                            color: "#4285F4",
                            logo: "bar_chart"
                          }
                        ]
                      }
                    }
                  }
                ],
              },
            },
          ],
        };

      case "time":
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const dateStr = now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
        return {
          format: "time",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "timeCard"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                  Text: {
                    text: { literalString: "Real-time Temporal Context 🕒" },
                    usageHint: "h3",
                  },
                },
              },
              {
                id: "timeCard",
                component: {
                  StrategicMatrix: {
                    title: "Current Time/Date",
                    cells: [
                      {
                        id: "t1",
                        phase: "Local Time",
                        role: timeStr,
                        highlights: ["Precision sync", "Region: Client Local"],
                        impact: "Moment-to-moment productivity.",
                        color: "#4285F4",
                        logo: "schedule"
                      },
                      {
                        id: "t2",
                        phase: "Calendar",
                        role: dateStr,
                        highlights: ["Standard ISO alignment", "Gregorian calendar"],
                        impact: "Day-level planning and context.",
                        color: "#34A853",
                        logo: "calendar_today"
                      }
                    ]
                  }
                }
              }
                ],
              },
            },
          ],
        };

      case "general":
        // Context-aware fallback for general queries
        const lowerContext = context.toLowerCase();
        if (lowerContext.includes("weather") || lowerContext.includes("temp") || lowerContext.includes("rain") || lowerContext.includes("seattle")) {
          return this.getFallbackContent("weather", context);
        }
        if (lowerContext.includes("stock price") || (lowerContext.includes("market") && lowerContext.includes("data"))) {
          return this.getFallbackContent("stock", context);
        }
        if (lowerContext.includes("time") || lowerContext.includes("date") || lowerContext.includes("clock") || lowerContext.includes("today")) {
          return this.getFallbackContent("time", context);
        }
        if (lowerContext.includes("bubble")) {
          return this.getFallbackContent("bubble", context);
        }

        return {
          format: "general",
          surfaceId,
          a2ui: [
            { beginRendering: { surfaceId, root: "mainColumn" } },
            {
              surfaceUpdate: {
                surfaceId,
                components: [
                  {
                    id: "mainColumn",
                    component: {
                      Column: {
                        children: { explicitList: ["header", "summaryCard"] },
                        distribution: "start",
                        alignment: "stretch",
                      },
                    },
                  },
                  {
                    id: "header",
                    component: {
                      Text: {
                        text: { literalString: `Personal Data Intelligence: ${PROFILE.name || "Portfolio"} 🧠` },
                        usageHint: "h3",
                      },
                    },
                  },
                  {
                    id: "summaryCard",
                    component: {
                      PortfolioCard: {
                        type: "project",
                        title: PROFILE.name,
                        description: PROFILE.summary,
                        image: PROFILE.profile_pic,
                        url: links.linkedin || links.github
                      }
                    }
                  }
                ],
              },
            },
          ],
        };

      default:
        return { format: "error", surfaceId, a2ui: [], error: `Unknown format: ${format}` };
    }
  }
}
