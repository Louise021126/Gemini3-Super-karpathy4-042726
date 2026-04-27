# Comprehensive Technical Specification: AI-Powered Multi-Document Synthesis & Transformation Engine

**Document Version:** 2.0.0
**Status:** Approved for Architectural Review
**Date:** April 2026

---

## 1. Executive Summary

This document serves as the authoritative, comprehensive technical specification for the newly upgraded **AI-Powered Multi-Document Synthesis & Transformation Engine**. Evolving from a standard single-file converter, the system has been fundamentally reimagined into a high-capacity, agentic enterprise pipeline. 

The application is engineered to allow users to ingest entire directories or multiple discrete files (in diverse formats including EPUB, PDF, DOCX, Facebook JSON dumps, TXT, and Markdown). Upon ingestion, the local processing agent leverages a robust format-agnostic conversion methodology (the "skill.md" pipeline) to standardize all inputs into clean, normalized Markdown.

Following normalization, the system provides advanced linguistic controls, allowing the user to dictate output formatting in either **Traditional Chinese (default)** or **English**. The core conversational AI component then synthesizes the complete corpus into a macroscopic, highly detailed **3000 to 4000-word comprehensive summary document**. 

Furthermore, the state-of-the-art interaction layer permits iterative, context-aware prompting against the generated summary, supercharged by **6 "Wow" AI Magic Features** designed to revolutionize document interaction, structural analysis, and data consumption.

This specification contains no foundational codebase implementation but serves as the master architectural blueprint governing state management, data pipelines, interface protocols, and backend algorithmic logic.

---

## 2. System Architecture & Tech Stack Overview

### 2.1. Architectural Paradigm
The system operates on an asymmetric client-server architecture with heavy emphasis on server-side document parsing and agentic orchestration. 

*   **Frontend (Client Layer):** React 18, Vite, Tailwind CSS, Motion (for iterative AI responses and interface morphological animations).
*   **Backend (Processing Layer):** Node.js / Express (or equivalent local Python execution environment via child processes for native library orchestration).
*   **AI/LLM Layer:** `@google/genai` (Gemini API) utilizing cutting-edge context window handling (e.g., Gemini 1.5 Pro) to orchestrate cross-document knowledge and long-form generation.
*   **Core Conversion Binaries:** `pandoc` (for document translation), `pymupdf` / `fitz` (for extreme-precision PDF topological mapping).

### 2.2. Core Operational Modules
1.  **The Ingestion Gateway:** Handles multipart form data for multiple file uploads, as well as local directory path scanning.
2.  **The Normalization Engine (skill.md Implementation):** The rigorous multi-phase pipeline that sanitizes, formats, and standardizes proprietary documents into raw Markdown.
3.  **The Linguistic Router:** Applies AI-driven or programmatic translation overlays to output the data in Traditional Chinese or English.
4.  **The Mega-Synthesizer:** The prompt-chaining LLM engine configured specifically to bypass token output limits and recursively generate a cohesive 3000 to 4000-word super-summary.
5.  **The "Magic" Interaction Loop:** The interactive chat layer allowing ongoing queries and invoking the 6 specialized AI tools.

---

## 3. The Ingestion & Normalization Engine (The skill.md Pipeline)

The system preserves and massively scales the original robust conversion logic detailed in the reference documentation. The system treats all ingested content as raw unstructured data and forces it through a rigorous 8-step pipeline to achieve Markdown purity.

### 3.1. Step 0: Environment Integrity Verification
Before the ingestion pipeline spins up, a pre-flight daemon validates the operational environment.
*   The system executes `pandoc --version 2>&1 | head -1` to confirm Pandoc availability.
*   The system executes `python3 -c "import fitz; print('OK')"` to confirm PyMuPDF (`fitz`) availability.
*   **Failure State Handling:** If binaries are missing, the GUI surfaces a blocking modal prompting environment setup (`brew install pandoc`, `pip3 install pymupdf`). In a pure web deployment, this validation ensures the cloud container has the appropriate Docker dependencies pre-loaded.

### 3.2. Step 1: Input Type Resolution & Pathing
Users specify a directory path `$ARGUMENTS` or drop an array of `File[]` objects. 

*   **Directory Mode:** 
    *   The system runs a deep folder scan.
    *   If a subdirectory named `your_facebook_activity/` is detected, the Engine automatically bifurcates to the strict **Facebook JSON Export Route**.
    *   Otherwise, standard directory scanning uses localized `find` logic (or Node `fs.readdir` equivalents) isolating `*.epub, *.pdf, *.docx, *.txt, *.md`.
*   **Multi-File Mode:** Standard array iteration maps each file to its corresponding parser sub-routine based on MIME-type and extension.

### 3.3. Step 2: Metadata Extraction Layer
Before text processing, the system isolates high-level document context to feed the AI later.
*   **EPUB:** Metadata is parsed via `pandoc` metadata extraction or by programmatically unzipping and reading the internal `nav.xhtml` / `content.opf`.
*   **PDF:** The pipeline executes `fitz.open(path).metadata['title']`.
*   **DOCX:** Extracted via `pandoc --metadata` or by parsing the XML AST tree located at `docProps/core.xml`.
*   **Fallback:** If all routines fail, the system elegantly truncates the extension from the filename and registers it as the title. Documents are routed to a virtual `raw/books/{Title}.md` staging environment.

### 3.4. Step 3: Format-Specific Conversion Protocols

**A. The EPUB Protocol:**
*   **Execution:** `pandoc "$FILE" -t markdown --wrap=none --extract-media=raw/books/assets -o raw/books/{Title}_raw.md`
*   **Post-Processing:**
    *   Regex engines strip out pandoc remnants: `{.class}`, `[]{#id}`, `::: div`.
    *   Scrubbing of immersive translation artifacts (`.immersive-translate-*`, `.notranslate`).
    *   Media paths are rewritten as relative Markdown references.
    *   **Pangu Spacing:** Automatic insertion of whitespace between CJK (Chinese/Japanese/Korean) characters and ASCII characters to maintain typographic elegance.
    *   Normalization of long hyphens `------` strictly into `——`.

**B. The PDF Protocol:**
*   **Execution:** Bootstraps `pymupdf`. `doc = fitz.open(filepath)`, utilizing `doc.get_toc()` to extrapolate programmatic hierarchies.
*   **Heuristics:** 
    *   TOC level 1 translates to `##`, level 2 to `###`, level 3 to `####`.
    *   **Anti-Noise Algorithms:** The engine aggressively detects repeating header/footer text coordinates across pages and mathematically strips them from the output buffer.
    *   Removes solitary digit lines (page numbers) and lines containing PUA (Private Use Area) unicodes.
    *   Non-structural carriage returns are merged to form contiguous semantic paragraphs.

**C. The DOCX Protocol:**
*   **Execution:** Mirrors EPUB (`pandoc -t markdown --wrap=none --extract-media=raw/books/assets`).
*   **Post-Processing:** Retains relative media pathing, triggers Pangu spacing routines, and collapses multiple extraneous empty lines (3+ lines down to maximum 2).

**D. The Facebook JSON Protocol (Social Export):**
*   **Execution:** Routes to an internal Python script `facebook_to_md.py`.
*   **Heuristics:** Dynamically hunts for `your_posts__check_ins__photos_and_videos_1.json`.
*   **Encoding Fix:** Integrates the mandatory Latin-1 bypass (`text.encode('latin1').decode('utf-8')`) to surgically repair Meta's notorious localized UTF-8 encoding corruption (restoring broken traditional Chinese characters). Output goes to `raw/notes/social/facebook/`.

### 3.5. Step 4: Frontmatter Injection
The engine appends strict YAML frontmatter to every successfully parsed Markdown component for downstream Vector DB or AI processing.
```yaml
---
title: "Extracted Title"
origin: external
type: book | report | document | social
publisher: "Extracted Publisher"
year: YYYY
isbn: "Extracted ISBN"
---
```

### 3.6. Step 5: Intelligent Syntax Highlighting & Code Detection
A specialized regex/AST parser sweeps 4-space indented blocks generated by Pandoc and wraps them in semantic fenced ` ``` ` code blocks.
*   **Linguistic Hierarchy Array:**
    *   **Bash:** Detects `npm, node, pnpm, tsc, git, cd, pip, brew`.
    *   **TypeScript:** Detects `const, let, type, interface, import, export, =>`.
    *   **Python:** Detects `def, class, if __name__, import`.
    *   **JSON/YAML/HTML/CSS/SQL/Go/Rust:** Evaluated via prefix character detection and pattern matching matrices.
    *   **Error Logs:** Detects `Type, Cannot, Error:, Argument of type` (leaves bare fences).

### 3.7. Step 6: Final Cleanup & Integrity Metrics
*   Purges `*_raw.md` temporary artifacts.
*   Validates Markdown syntax integrity using an AST linter.
*   Calculates node lengths, line numbers, and media artifact counts.

### 3.8. Step 7: System Reporting
The GUI renders an interactive manifest table detailing:
*   Original File -> Ingested Format -> Output Path -> Final Byte Size.
*   A dedicated "Warnings" column highlighting Skipped constraints or PUA Unicode anomalies detected.

---

## 4. The Linguistic Routing Subsystem

Directly coupled to the user interface, before the mega-summary is generated, the user interacts with a globally accessible **Output Language Controller**.

*   **Language Selection Variables:** 
    *   `locale: 'zh-TW'` (Traditional Chinese) - **System Default**
    *   `locale: 'en-US'` (English)
*   **Translation Mechanics:** The language selection dictates the core system prompt given to the AI during the synthesis phase. If the user ingests English PDFs but selects Traditional Chinese, the synthesis prompt explicitly enforces cross-lingual translation simultaneously with summarization, negating the need for a separate, expensive translation pass. 
*   **Terminological Consistency Check:** When translating to Traditional Chinese, the AI is prompted to utilize localized semantic equivalents rather than direct mainland Chinese translations (e.g., using "程式碼" over "代碼", "記憶體" over "內存") to ensure localized Taiwanese/Hong Kong fidelity.

---

## 5. The Mega-Synthesizer: 4000-Word Generation Engine

Generating a continuous 3000 to 4000-word cohesive document from an LLM in a single pass is historically prone to token degradation, repetition loops, or abrupt truncation. To circumvent this, the Mega-Synthesizer utilizes a proprietary **"Map-Reduce & Sectional Weaving" Architecture**.

### 5.1. Phase A: Global Semantic Mapping (The "Map")
The AI reads the array of normalized Markdown files generated in Step 3. Rather than summarization, its first prompt asks it to generate an **Analytical Blueprint**.
*   **Output of Phase A:** A highly detailed Table of Contents (TOC), isolating major themes, chronological events, or structural arguments spanning the entire ingested corpus.

### 5.2. Phase B: Sectional Deep-Dive Generation (The "Reduce")
The system orchestrates automated, sequential sub-prompts for every heading detected in the Analytical Blueprint.
*   **Execution:** For Heading 1, the AI is prompted: *"Write a 500-800 word comprehensive section on [Theme 1], strictly utilizing facts from the uploaded corpus. Do not conclude the overarching document. Output in [Selected Language]."*
*   This loops iteratively. Each LLM call is fed the immediate previous section as context to ensure transitional narrative flow constraint.

### 5.3. Phase C: The Weaver & Cohesion Pass
The sub-sections are concatenated programmatically in the Node backend. A final "Editor" AI prompt is executed:
*   **Execution:** The AI scans the concatenated 3000-4000 word raw dump. It smooths transitions, ensures consistent tone, removes redundant preamble phrases (e.g., "In this section we will discuss"), and structures the final colossal Markdown payload.

### 5.4. Result
The user is presented with a massive, cohesive, flawlessly translated multi-document summary rendered in an interactive viewer.

---

## 6. Continuous Iteration & "AI Magics" (The 6 Wow Features)

Following the mega-summary generation, the user is not left with a static document. The platform transitions into a dynamic, chat-oriented context where the user can continuously prompt the summary. To augment text generation, the system exposes **6 AI Magics**—revolutionary interface capabilities embedded directly into the environment.

### Magic 1: Semantic Mind-Mapping (Knowledge Graphing)
Instead of linear text, the user can click "Generate Mind Map".
*   **Mechanism:** The AI analyzes the 4000-word summary and extracts a localized JSON graph containing `nodes` (Entities/Concepts) and `edges` (Relationships). 
*   **UX Rendering:** The UI dynamically spawns an interactive, physics-based D3.js or Force Graph representation. Users can double-click a node on the visual graph to immediately filter the text summary to only show paragraphs relevant to that node.

### Magic 2: Cross-Document Contradiction Engine
When aggregating data from multiple PDFs or reports, data conflicts are inevitable.
*   **Mechanism:** The user invokes "Analyze Conflicts". The LLM is given a specific anomaly-detection prompt: *"Compare the source Markdown sets against each other. Find explicit contradictions involving dates, numbers, structural claims, or methodologies."*
*   **UX Rendering:** A side panel slides out, presenting a "Conflict Ledger." For example: "Source Book_A states X, but Source Report_B states Y." The UI allows the user to click "Resolve," prompting the AI to reconcile the difference or append a footnote to the summary.

### Magic 3: Tone & Audience Morphing
The user can instantly transform the entire 4000-word payload without losing the core factual integrity.
*   **Mechanism:** A dropdown slider presenting personas: *Board of Directors, Explain Like I'm 5, Socratic Dialogue, Strict Regulatory Format, Twitter Thread.*
*   **UX Alignment:** The system streams the re-written content into the viewer via a beautiful CSS morphological transition, replacing the text layer by layer as the AI adjusts the semantic structure and vocabulary complexity dynamically.

### Magic 4: Auto-Glossary & Smart Entity Linking
Technical documents generated from raw PDFs often contain dense jargon.
*   **Mechanism:** The system performs Named Entity Recognition (NER) across the final summary. It compiles a unique dictionary of all acronyms, names, and industry-specific terms.
*   **UX Rendering:** The text in the mega-summary is automatically hyperlinked with subtle dotted underlines. When the user hovers over a term, a non-intrusive tooltip appears containing the AI-generated definition and the origin file the term was extracted from.

### Magic 5: Predictive "Ghost" Prompting
The system actively mitigates the "blank canvas" problem when chatting with the summary.
*   **Mechanism:** Based on the mathematical embedding of the prompt history and the current visible section of the summary, the AI pre-computes 3 highly contextual, deep-dive analytical questions.
*   **UX Rendering:** These suggestions fade into the input box as "Ghost Text" or animated pill buttons. Clicking one immediately triggers a profound analytical response, keeping the user engaged in a frictionless investigation loop.

### Magic 6: "Time-Machine" Temporal Branching
Iterative prompting can permanently overwrite desired document traits. 
*   **Mechanism:** Every time a user asks the AI to "rewrite this section" or "merge these two thoughts", the application creates an immutable Git-style state commit.
*   **UX Rendering:** A "Temporal Timeline" UI component sits at the top of the interface. Users can scrub backward and forward in time. They can view a "Diff" between their 2nd prompt's output and their 5th prompt's output, and selectively cherry-pick paragraphs from alternate timelines to merge into their current masterpiece.

---

## 7. Data Flow & State Management Architecture

Given the massive computational requirement of managing multiple raw texts, parsed markdowns, and a 4000-word generated output, the frontend state must be aggressively optimized.

### 7.1. State Paradigm
*   **Context/Reducer Orchestration:** The React application utilizes `useReducer` combined with `Context API` (or Zustand for zero-boilerplate slices) to separate UI state from heavy data payloads.
*   **The Data Lake (Local Memory):** 
    *   `rawFiles`: The initial `Buffer` / `File` arrays.
    *   `normalizedMarkdown`: An array of objects `{ id, sourceFile, content, metadata }`.
    *   `megaSummary`: A string representing the 3000-4000 word output.
    *   `timelineTree`: A tree data structure managing the branching history of the "Time-Machine" feature.

### 7.2. Asynchronous Streaming (The UX Buffer)
*   LLM responses, especially for a 4000-word generation, takes massive network time. 
*   The system utilizes `ReadableStream` API. As the AI generates chunks of the sub-sections, the React UI uses a markdown rendering component (e.g., `react-markdown`) configured to aggressively memoize and render partial streams. This provides the user with visual feedback milliseconds after the request, preventing perceived latency.

---

## 8. User Interface (UI) & User Experience (UX) Specifications

### 8.1. The Ingestion View (Phase 1)
*   **Layout:** A large, central dashed-border drag-and-drop zone capable of handling directory uploads.
*   **Design Language:** Minimalist Tailwind CSS, featuring glass-morphism overlays. 
*   **Micro-interactions:** When files are dropped, a stagger-fade list populates below, displaying file icons, sizes, and a real-time progress bar processing the `skill.md` normalization logic.

### 8.2. The Configuration Modal (Phase 2)
*   **Layout:** A sleek configuration modal requiring user interaction before final synthesis.
*   **Toggles:** 
    *   Radio buttons for **Language Selection**: `[ Traditional Chinese ] vs [ English ]`.
    *   Sliders for **Depth vs Brevity**: Allow control over the requested word count constraint.
*   **Haptics/Animation:** Smooth spring animations via Framer Motion/Motion to confirm selections.

### 8.3. The Synthesis & Chat Interface (Phase 3)
*   **Split-Screen Design:** 
    *   **Left Pane (60%):** The generated 4000-word Markdown document, cleanly typographed, utilizing syntax highlighting (Step 5 of `skill.md`).
    *   **Right Pane (40%):** The AI Chat Interface. Features a standard chat history window, a rich input box, and the Predictive "Ghost" prompt suggestions docked directly above the text area.
*   **Overlay Modals:** For the Knowledge Graph (Magic 1) and the Conflict Engine (Magic 2), the system dynamically overlays the left pane with the interactive tools, easily toggleable via floating action buttons (FABs).

---

## 9. Security, Encoding & Compliance Validations

### 9.1. Encoding Integrity
The system implements aggressive decoding fallback mechanisms. As designed in the Facebook JSON pipeline, Latin-1 encoding repair is utilized. Furthermore, local file reads invoke UTF-8, but gracefully trap `BOM` (Byte Order Mark) characters and strip `NULL` byte anomalies that frequently occur in corrupted DOCX files.

### 9.2. Localized Execution Security
*   Because the `skill.md` utilizes `python3` and binary executions (`pandoc`), the backend rigorously sanitizes filename variables utilizing `cp` or executing via safe `child_process.spawn` arrays. User input is NEVER passed directly into shell strings to explicitly prevent Shell Injection attacks.

### 9.3. Transient Data Architecture
*   All uploaded PII (Personally Identifiable Information) resident in the documents (specifically in social media exports) are retained completely in temporary memory/volatile RAM. None of the ingested documents are written to persistent persistent disk storage beyond the transient lifecycle of the session unless the user explicitly invokes an "Export Project" command.

---

## 10. API Specification & Prompt Engineering Blueprints

### 10.1. The Mega-Synthesis Prompt Formula
To achieve the expansive word count, the internal API sends the following architectural prompt instructions to the Gemini engine:

```text
[SYSTEM]
You are a master synthesis engine. You are provided with N normalized markdown documents.
Your task is to generate a comprehensive, meticulously detailed synthesis document.

[CONSTRAINTS]
1. OUTPUT LANGUAGE: {UserLanguageSelection}
2. LENGTH REQUIREMENT: The final output MUST strictly be between 3000 and 4000 words. Do not summarize briefly. Expand on technical details, themes, and methodologies.
3. ADHERENCE: Only utilize facts from the provided source context. Do not hallucinate external knowledge.

[INPUT CONTEXT]
--- DOC 1 ---
{ParsedMD_1}
--- DOC 2 ---
{ParsedMD_2}
```

### 10.2. Tool Call Definitions for Magics
The Magics are implemented via LLM Tool Calling (Function Calling).
*   `generateSemanticGraph()`: Returns `{ nodes: [], edges: [] }`
*   `detectContradictions(sourceDocs)`: Returns `{ conflicts: [{ sourceA, sourceB, explanation }] }`
*   `extractGlossary()`: Returns `{ glossary: [ { term, definition, contextualOrigin } ] }`

---

## 20 Comprehensive Follow-Up Questions for System Evolution

To propel the architecture into its next maturity phase, the following 20 technical and product inquiries must be addressed by the engineering team, stakeholders, and UX designers:

1.  **Context Window Limits:** If a user ingests 50 PDF textbooks, how should the system dynamically partition the context window to prevent the Gemini API from dropping crucial tokens?
2.  **Vector Database Viability:** At what corpus size (megabytes) should the system abandon pure prompt injection and switch to a Retrieval-Augmented Generation (RAG) architecture utilizing Chroma or Pinecone?
3.  **Real-Time Processing UX:** Since Pandoc/PyMuPDF processing of large DOCX/PDF files can take 10-30 seconds, what specific UI feedback mechanisms should be implemented to prevent user drop-off?
4.  **OCR Fallback:** The current `pymupdf` extracts text. If a PDF consists entirely of scanned images with no embedded text layer, should the pipeline automatically fallback to Tesseract OCR?
5.  **Language Detection Optimization:** Should the system auto-detect the source language of the uploaded documents to provide a smarter default language selection, rather than hardcoding Traditional Chinese?
6.  **Chart/Graph Extraction:** During the normalization phase (Step 3), how can we orchestrate `pymupdf` to not just extract text, but interpret the axes and data points of graphical charts to feed them into the final summary?
7.  **Export Formats:** Post-synthesis, should the frontend UI provide functionality to export the 4000-word Mega-Summary *back* into EPUB or DOCX formats?
8.  **Graph Rendering Engine:** For the Semantic Mind Map (Magic 1), is D3.js the optimal library, or would an implementation using WebGL (like React Flow or Cytoscape) handle 500+ nodes more performantly?
9.  **Time-Machine State Size:** As users create 50+ branching prompts, the React state will inflate. Should the "Temporal Branching" feature implement a generic diff-patching algorithm (like GNU diff) to save memory?
10. **Facebook Image Preservation:** The social export logic handles text and JSON. Should the pipeline be upgraded to fetch the actual Facebook JPG media assets and embed them into the final output Markdown?
11. **Hallucination Mitigation:** For strict regulatory or medical documents, what deterministic verification layers can be added to ensure the "Contradiction Engine" (Magic 2) itself isn't hallucinating conflicts?
12. **Streaming Resilience:** If a user loses internet connection exactly halfway through a 4000-word streaming generation, what recovery mechanism exists to resume rather than restart?
13. **Local LLM Integration:** To ensure absolute privacy for highly sensitive enterprise data, does the architecture support hot-swapping the Gemini API for a local quantized model (via Ollama/Llama.cpp)?
14. **Custom Dictionary Injection:** Can users upload their own `.csv` dictionary mapping to override how the AI translates hyper-specific industry jargon into Traditional Chinese?
15. **Collaborative Multiplayer:** Should the platform support WebSockets/CRDTs (Yjs) so multiple users can interact with the mega-summary and prompt the AI simultaneously in real-time?
16. **Token Cost Modeling:** Generating 4000 words across an iterative timeline is heavily token intensive. Does the application require an internal token-tracking telemetry module to estimate API costs per active session?
17. **Semantic Layout Recognition:** How does `pymupdf` handle dense multi-column academic papers, and how can we guarantee the read-order algorithm doesn't scramble contiguous paragraphs?
18. **Prompt Re-Weighting:** If a user uses the "Audience Morphing" (Magic 3) to switch to an "Explain Like I'm 5" persona, how heavily should that constraint override the initial directive to retain absolute technical accuracy?
19. **Audio Output (TTS):** Would integration of a Text-to-Speech API to dictate the synthesized 4000-word document provide significant accessibility value to the application?
20. **Self-Correction Loops:** If the LLM finishes its pass and the output length metric is only 1500 words (failing the 3000-word requirement constraint), should the backend orchestrator automatically trigger a hidden "expansion" reprompt before showing the user?

---
*End of Technical Specification.*
