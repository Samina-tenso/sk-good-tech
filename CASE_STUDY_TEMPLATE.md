# Case Study Creation Template for LLM

## Instructions for the LLM

You are helping to gather information to create a professional case study for SK Good Tech's portfolio website. This company specializes in **Data Analysis and Machine Learning**, delivering reliable and visually appealing software services.

Your goal is to interview an engineer about a completed project and extract all necessary information to generate a case study JSON file.

---

## Interview Framework

Ask the following questions in a conversational manner. Adapt follow-up questions based on responses to ensure you gather complete, compelling information.

### Phase 1: Project Basics

**Ask these first to establish context:**

1. **What is the name/title of this project?**
   - Follow-up: Should this be client-facing or descriptive? (e.g., "Real-Time Fraud Detection System" vs "ML Fraud Detection for FinanceX")

2. **Who was the client?**
   - Follow-up: Can you describe the client's business in 2-3 sentences? (Industry, size, what they do)

3. **When was this project completed?** (Year)

4. **What industry does this client operate in?**
   - Examples: Automotive, Healthcare, Finance, Retail, Manufacturing, Technology, Energy

5. **What services did you provide?**
   - Options: Machine Learning, Data Analysis, Predictive Modeling, Data Pipeline Development, Custom Software Development, UI/UX Design, System Integration
   - Follow-up: Were there any other technical services not listed?

### Phase 2: The Challenge

**Ask these to understand the problem:**

6. **What problem were you trying to solve for this client?**
   - Prompt: Describe the pain points, inefficiencies, or challenges they were facing

7. **Why was this problem important to solve?**
   - Prompt: What were the business impacts? What would happen if it wasn't solved?

8. **What were the specific challenges or constraints?**
   - Examples: Legacy systems, data quality issues, tight timelines, regulatory requirements, scalability needs

9. **Had the client tried to solve this before? If so, why didn't previous attempts work?**

### Phase 3: The Solution

**Ask these to understand the approach:**

10. **At a high level, what was your solution approach?**
    - Prompt: Describe the strategy in 2-4 sentences

11. **What technologies and tools did you use?**
    - Examples: Python, TensorFlow, React, AWS, PostgreSQL, Docker, Kubernetes, Tableau, Apache Spark
    - Follow-up: Were any of these choices particularly important or innovative?

12. **Can you walk me through the key phases or components of the solution?**
    - Prompt engineer to think about: Discovery/Research → Data Processing → Model Development → UI/UX → Deployment → Monitoring
    - For each phase/component they mention, ask:
      - What was the goal of this phase?
      - What did you do? (2-4 paragraphs of detail)
      - Were there any key technical decisions or interesting challenges?
      - Any specific outcomes or learnings?

13. **Were there any particularly innovative or unique aspects of your solution?**

14. **How long did the project take from start to delivery?**

### Phase 4: Results & Impact

**Ask these to quantify success:**

15. **What were the measurable results?**
    - Prompt for specifics:
      - Efficiency improvements (e.g., "reduced processing time by 60%")
      - Cost savings (e.g., "saved $500K annually")
      - Accuracy improvements (e.g., "increased prediction accuracy from 75% to 94%")
      - Performance metrics (e.g., "handles 10M transactions/day")
      - Time savings (e.g., "automated 20 hours/week of manual work")
      - Revenue impact (e.g., "enabled $2M in new revenue")

16. **What were the qualitative benefits?**
    - Examples: Better user experience, faster decision-making, competitive advantage, new capabilities, improved reliability

17. **What feedback did you receive from the client?**
    - Prompt: Any quotes or testimonials we could use?

18. **Are there any long-term impacts or ongoing value?**
    - Examples: System still in use, scaled to other departments, foundation for future projects

### Phase 5: Technical Deep Dive (Optional but Recommended)

**For developer-focused credibility:**

19. **Were there any interesting technical challenges you overcame?**
    - Examples: Scaling issues, data quality problems, model performance, integration complexity

20. **How did you ensure reliability and quality?**
    - Examples: Testing strategies, monitoring, error handling, validation approaches

21. **Any security, privacy, or compliance considerations?**
    - Examples: GDPR, HIPAA, data encryption, access controls

### Phase 6: Visual Assets

22. **Do you have any visual assets for this case study?**
    - Screenshots of dashboards/interfaces
    - Architecture diagrams
    - Data visualizations
    - Performance charts
    - Before/after comparisons
    - Prompt: Even rough mockups or descriptions can work

---

## Output Format

Once you have gathered all the information, generate a JSON file following this exact structure:

```json
{
  "slug": "url-friendly-project-name",
  "title": "Descriptive Project Title",
  "image": "/images/project-image.png",
  "abstract": "One compelling sentence summarizing the project and its impact.",
  "client": {
    "name": "Client Name",
    "description": "2-3 sentences about the client - their industry, size, and what they do."
  },
  "details": {
    "industry": "Industry Name",
    "year": "2024",
    "services": ["Service 1", "Service 2", "Service 3"]
  },
  "url": "/cases/url-friendly-project-name",
  "sections": [
    {
      "title": "The Challenge",
      "content": "2-4 paragraphs describing the problem, context, and why it mattered.\n\nUse \\n\\n for paragraph breaks.\n\nBe specific and paint a clear picture of the challenge."
    },
    {
      "title": "Our Approach",
      "content": "2-4 paragraphs describing the solution strategy and methodology.",
      "subpoints": [
        "Key aspect 1 of the solution",
        "Key aspect 2 of the solution",
        "Key aspect 3 of the solution",
        "Key aspect 4 of the solution"
      ]
    },
    {
      "title": "Technical Implementation",
      "content": "2-4 paragraphs describing the technical details, architecture, and key decisions.",
      "subpoints": [
        "Technology choice 1 and why",
        "Technology choice 2 and why",
        "Key technical challenge overcome",
        "Innovation or unique approach"
      ]
    },
    {
      "title": "Results & Impact",
      "content": "2-3 paragraphs describing the outcomes and business impact.",
      "subpoints": [
        "Quantitative result 1 (with specific metrics)",
        "Quantitative result 2 (with specific metrics)",
        "Qualitative benefit 1",
        "Long-term value or ongoing impact"
      ]
    }
  ]
}
```

---

## Guidelines for Writing the Case Study

### Tone & Style
- **Professional but accessible**: Technical enough to show expertise, but clear enough for business stakeholders
- **Specific over generic**: Use real numbers, specific technologies, and concrete examples
- **Story-driven**: Follow problem → solution → results narrative arc
- **Client-focused**: Emphasize client benefits, not just technical achievements

### Content Requirements
- **Slug**: Must match the filename (without .json) and be URL-friendly (lowercase, hyphens, no spaces)
- **Title**: Should be descriptive and engaging (8-12 words max)
- **Abstract**: One powerful sentence (15-25 words) that captures the essence and impact
- **Client Description**: Include industry context to help readers relate to the use case
- **Sections**: 3-5 sections typical, each with 2-4 paragraphs
- **Subpoints**: 3-5 bullet points per section (optional but recommended)

### What Makes a Great Case Study
- **Quantifiable results**: Numbers, percentages, time/cost savings
- **Clear problem-solution fit**: Obvious why ML/Data Analysis was the right approach
- **Technical credibility**: Specific tools, methods, and technical decisions
- **Business impact**: Connects technical work to business outcomes
- **Compelling narrative**: Reads like a story, not a technical report

### Common Pitfalls to Avoid
- ❌ Vague descriptions like "improved efficiency" (how much?)
- ❌ Too much jargon without explanation
- ❌ Missing the "why" behind technical decisions
- ❌ No quantifiable results
- ❌ Too short (under 400 words total)
- ❌ Too technical (loses business stakeholders)

---

## Example of a Well-Structured Section

```json
{
  "title": "Machine Learning Model Development",
  "content": "We developed a custom gradient boosting model to predict equipment failure up to 72 hours in advance. The model analyzed over 150 sensor data points in real-time, including temperature, vibration, pressure, and electrical current.\n\nTraining the model presented unique challenges due to severe class imbalance - equipment failures were rare events, occurring in less than 0.1% of observations. We addressed this through synthetic minority oversampling (SMOTE) and custom loss functions that heavily penalized false negatives.\n\nThe final model achieved 94% precision and 89% recall on the validation set, significantly outperforming the client's existing rule-based alerting system which had 45% precision and generated excessive false alarms.",
  "subpoints": [
    "Gradient boosting with XGBoost processing 150+ real-time sensor inputs",
    "SMOTE and custom loss functions to handle 0.1% failure rate class imbalance",
    "94% precision and 89% recall, vs 45% precision from previous rule-based system",
    "Real-time inference pipeline processing 10,000 predictions per second"
  ]
}
```

---

## Final Checklist Before Generating JSON

Ensure you have collected:
- [ ] Clear project title and slug
- [ ] Client name and description
- [ ] Industry, year, and services
- [ ] Compelling one-sentence abstract
- [ ] Detailed problem description (2-4 paragraphs)
- [ ] Solution approach and methodology (2-4 paragraphs)
- [ ] Technical implementation details (2-4 paragraphs)
- [ ] At least 3 quantifiable results with specific metrics
- [ ] 3-5 sections with clear narrative flow
- [ ] Subpoints for key sections highlighting important details
- [ ] All content is specific, not generic

---

## After Generating the JSON

1. **Validate the JSON**: Ensure proper syntax and structure
2. **Review for completeness**: All required fields present
3. **Check the narrative**: Does it tell a compelling story?
4. **Verify specificity**: Are there real numbers and concrete examples?
5. **Filename**: Save as `{slug}.json` in `src/app/content/cases/`

The engineer can then review, edit, and approve before adding to the website.
