---
title: File upload limits
description: "Compare ChatGPT, Claude and Gemini file size limits for PDF, Excel, CSV, ZIP, images, audio and video. Check plan and page limits without uploading."
slug: upload-limits
locale: en
seoTitle: "File upload limits for ChatGPT, Claude, Gemini and Perplexity"
socialTitle: File upload limits
socialDescription: "Compare ChatGPT, Claude and Gemini file size limits for PDF, Excel, CSV, ZIP, images, audio and video. Check plan and page limits without uploading."
llmSummary: "Compare file sizes for ChatGPT, Claude, Gemini, Perplexity and more."
audience: People choosing where to attach a document, image, recording or video.
contentKind: feature
status: published
tags: [perception, uploads, limits, quota]
updated: 2027-01-02
published: 2026-08-28
category: perception
summary: "Compare file sizes for ChatGPT, Claude, Gemini, Perplexity and more."
specLabel: Measured product property
aliases: [attachment limit, max file size, upload quota, file count limit, PDF size, video upload, spreadsheet limit, image size, CSV size, XLSX size, Excel limit, ZIP archive, upload checker]
parent: file-inputs
related: [context-window, usage-metering, rate-limit-disclosure]
uploadLimits:
  - {"harness":"chatgpt-web","scope":"ChatGPT web","formats":["pdf","docx"],"maxMB":512,"detail":"Text and documents also have a two-million-token limit. On Free, the daily allowance is three file uploads.","resourceId":"review-ofiles-2027-01"}
  - {"harness":"chatgpt-web","scope":"ChatGPT web","formats":["csv","xlsx"],"maxMB":50,"approximate":true,"detail":"The spreadsheet limit varies with row size. Split large tables by rows and repeat the header in each part.","resourceId":"review-ofiles-2027-01"}
  - {"harness":"chatgpt-web","scope":"ChatGPT web","formats":["image"],"maxMB":20,"detail":"This is per image. Shared storage and rolling upload limits still apply.","resourceId":"review-ofiles-2027-01"}
  - {"harness":"chatgpt-web","scope":"ChatGPT web","formats":["audio"],"maxMB":512,"detail":"Requires a supported model and eligible paid plan. GPT-6 at Instant in Chat allows six minutes per recording.","resourceId":"review-ofiles-2027-01"}
  - {"harness":"claude-web","scope":"Claude chat","formats":["pdf"],"maxMB":500,"detail":"Up to 20 files per chat. PDFs over 100 pages are text-only, up to 1,000 pages. Enterprise inspection can lower the size limit to 30 MB or less.","resourceId":"review-anfiles-2027-01"}
  - {"harness":"claude-web","scope":"Claude chat","formats":["image"],"maxMB":500,"detail":"Each image can be up to 8,000 × 8,000 pixels. Enterprise inspection can lower the file limit to 30 MB or less.","resourceId":"review-anfiles-2027-01"}
  - {"harness":"claude-web","scope":"Claude chat","formats":["csv","docx"],"maxMB":500,"detail":"Up to 20 files per chat. Enterprise inspection can lower the file limit to 30 MB or less.","resourceId":"review-anfiles-2027-01"}
  - {"harness":"claude-web","scope":"Claude chat","formats":["xlsx"],"maxMB":500,"detail":"Turn on code execution and file creation in your Claude account. A managed workspace can lower the size limit.","resourceId":"review-anfiles-2027-01"}
  - {"harness":"claude-web","scope":"Claude Project","formats":["pdf","image","csv","docx"],"maxMB":30,"detail":"Up to 2,000 original files and 10 GB of stored files per project. Stored copies such as thumbnails count toward the total.","resourceId":"review-anfiles-2027-01"}
  - {"harness":"claude-web","scope":"Claude Project","formats":["xlsx"],"maxMB":30,"detail":"Turn on code execution and file creation. A Project can hold up to 10 GB of files, including stored copies.","resourceId":"review-anfiles-2027-01"}
  - {"harness":"gemini-web","scope":"Gemini web","formats":["pdf","image","csv","docx","xlsx"],"maxMB":100,"detail":"Up to 10 files per prompt, subject to availability. Check the specific file format in Gemini Apps.","resourceId":"review-gfiles-2027-01"}
  - {"harness":"gemini-web","scope":"Gemini web","formats":["audio"],"maxMB":100,"detail":"Total length is 10 minutes, or three hours with Google AI Pro or Ultra.","resourceId":"review-gfiles-2027-01"}
  - {"harness":"gemini-web","scope":"Gemini web","formats":["video"],"maxMB":2000,"detail":"Total length is five minutes, or one hour with Google AI Pro or Ultra.","resourceId":"review-gfiles-2027-01"}
  - {"harness":"gemini-web","scope":"Gemini web","formats":["zip"],"maxMB":100,"detail":"A ZIP can hold up to 10 files, subject to availability. Leave out audio and video files.","resourceId":"review-gfiles-2027-01"}
  - {"harness":"perplexity-web","scope":"Perplexity · Free","formats":["pdf","image","audio","video"],"maxMB":25,"detail":"Regular uploads use a rolling weekly allowance, including images pasted into a search.","resourceId":"review-phuploads-2027-01"}
  - {"harness":"perplexity-web","scope":"Perplexity · Pro & Max","formats":["pdf","image","audio","video"],"maxMB":50,"detail":"This applies to regular uploads. The weekly allowance varies by plan.","resourceId":"review-phuploads-2027-01"}
  - {"harness":"perplexity-web","scope":"Perplexity · Enterprise Ask","formats":["pdf","image","audio","video"],"maxMB":50,"detail":"Enterprise Pro and Enterprise Max allow up to 30 files per upload in a session.","resourceId":"review-phbusiness-2027-01"}
  - {"harness":"perplexity-web","scope":"Perplexity Computer","formats":["pdf","image","audio","video"],"maxMB":200,"detail":"Applies to Computer on Pro and Max. Regular uploads have a lower size limit.","resourceId":"review-phuploads-2027-01"}
  - {"harness":"perplexity-web","scope":"Perplexity Project","formats":["pdf","image","audio","video","docx","csv","xlsx","zip"],"maxMB":100,"detail":"Up to 10,000 files and 5 GB of total storage per Project. A full Project can reject a smaller file.","resourceId":"review-phbusiness-2027-01"}
  - {"harness":"grok-web","scope":"Grok web","formats":["pdf","docx","image","csv","audio","xlsx"],"maxMB":150,"detail":"Applies to most files in these categories. Limits can vary. Grok may summarize long documents or process them in sections.","resourceId":"review-groku-2027-01"}
  - {"harness":"grok-bot-desktop","scope":"Grok Bot desktop","formats":["pdf","csv","docx","audio","xlsx"],"maxMB":250,"detail":"The desktop composer takes up to 20 attachments in one message.","resourceId":"review-gbu-2027-01"}
  - {"harness":"grok-bot-desktop","scope":"Grok Bot desktop","formats":["image"],"maxMB":25,"detail":"Images together can total up to 200 MB per message. The composer accepts up to 20 attachments.","resourceId":"review-gbu-2027-01"}
  - {"harness":"grok-bot-desktop","scope":"Grok Bot desktop","formats":["video"],"maxMB":1000,"detail":"The 1 GB limit applies to an individual video in a message of up to 20 attachments.","resourceId":"review-gbu-2027-01"}
  - {"harness":"le-chat","scope":"Mistral Vibe Library","formats":["pdf","docx","image","csv","xlsx"],"maxMB":100,"detail":"Up to 100 files at once in a persistent Library. Single-chat uploads can differ.","resourceId":"review-mfiles-2027-01"}
  - {"harness":"claude-cli","scope":"Claude Code","formats":["pdf"],"maxMB":20,"detail":"A whole PDF attachment is limited to 100 pages. Use Read with a page range for a longer document.","resourceId":"review-ccfiles-2027-01"}
  - {"harness":"jetbrains-ai","scope":"JetBrains AI Chat","formats":["image"],"maxMB":20,"detail":"Applies when adding an image as chat context in JetBrains AI Assistant.","resourceId":"review-jbfiles-2027-01"}
notes:
  - id: 94
    text: "Microsoft Copilot (personal) · Reviewed 2027-01-02. Microsoft confirms that personal accounts can upload files. The current guide does not specify a per-file size or count for the free web experience."
  - id: 93
    text: "Devin web · Reviewed 2027-01-02. Devin accepts attachments up to 1 GB in the home composer and inside sessions, including thread replies, side chats and edits. Folders can also be up to 1 GB."
  - id: 92
    text: "Warp · Reviewed 2027-01-02. Warp accepts up to 20 images in one prompt and up to 200 in a conversation. It lists JPEG, PNG, GIF and WebP."
  - id: 91
    text: "JetBrains AI Assistant · Reviewed 2027-01-02. An image attached to JetBrains AI Chat can be up to 20 MB."
  - id: 90
    text: "Claude Code · Reviewed 2027-01-02. A PDF attached to Claude Code is limited to 100 pages and 20 MB. For a longer document, use a page range with Read or extract the relevant text locally."
  - id: 89
    text: "Mistral Vibe web · Reviewed 2027-01-02. A Mistral Vibe Library can take up to 100 files at once, each up to 100 MB, including PDFs, Office documents, CSV and supported images."
  - id: 88
    text: "Grok Bot desktop · Reviewed 2027-01-02. Grok Bot accepts up to 20 attachments in a message. Images can be up to 25 MB each and 200 MB combined. Documents and audio can be up to 250 MB each and videos up to 1 GB."
  - id: 87
    text: "Grok web · Reviewed 2027-01-02. Grok lists around 100 files in a web message and a 150 MB limit for most documents, images, code and audio files."
  - id: 85
    text: "Gemini web · Reviewed 2027-01-02. A prompt can take up to 10 files, subject to availability. Supported non-video files can be up to 100 MB each. Video can be up to 2 GB per file. One code folder or GitHub repository can contain up to 5,000 files totalling 100 MB."
  - id: 84
    text: "Claude desktop · Reviewed 2027-01-02. A Claude chat accepts 20 files at up to 500 MB each. A Project has a 30 MB per-file limit and up to 10 GB of storage including generated copies."
  - id: 83
    text: "Claude web · Reviewed 2027-01-02. A Claude chat accepts 20 files at up to 500 MB each. A Project has a 30 MB per-file limit and up to 10 GB of storage including generated copies."
  - id: 82
    text: "ChatGPT desktop · Reviewed 2027-01-02. OpenAI describes Chat and Work on desktop. The upload article names web and supported mobile apps. A size limit specific to the desktop client remains unconfirmed."
  - id: 81
    text: "ChatGPT web · Reviewed 2027-01-02. Documents and presentations can be up to 512 MB per file. Text and documents also have a two-million-token cap. Images have a 20 MB limit. CSV and spreadsheet uploads are about 50 MB depending on the rows. Audio can be up to 512 MB on eligible models and paid plans."
  - id: 80
    text: "Perplexity web · Reviewed 2027-01-02. Regular uploads allow 25 MB per file on Free or 50 MB on Pro and Max. Computer accepts up to 200 MB on Pro and Max. Project files have a separate 100 MB limit."
issues: []
resources:
  - id: review-msscope19-2027-01
    title: "Microsoft — File formats supported by Microsoft Copilot"
    href: "https://support.microsoft.com/en-us/microsoft-365-copilot/file-formats-supported-by-microsoft-365-copilot"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Scope for work or school, personal Microsoft 365 subscriptions, and separate free Copilot experience"
  - id: review-msfree19-2027-01
    title: "Microsoft — Copilot app updates for personal, work and school accounts"
    href: "https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app"
    kind: docs
    publisher: "Microsoft"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Changing the personal web app and free uploads subject to limits"
  - id: review-devfiles-2027-01
    title: "Cognition — Devin release notes"
    href: "https://docs.devin.ai/release-notes/overview"
    kind: docs
    publisher: "Cognition"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "December 25 and 18, 2026, composer and machine uploads"
  - id: review-wfiles-2027-01
    title: "Warp — Images as context"
    href: "https://docs.warp.dev/agents/local-agents/agent-context/images-as-context/"
    kind: docs
    publisher: "Warp"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Supported formats and per-prompt and conversation limits"
  - id: review-jbfiles-2027-01
    title: "JetBrains — AI Chat"
    href: "https://www.jetbrains.com/help/ai-assistant/chat-mode.html"
    kind: docs
    publisher: "JetBrains"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Add images to context"
  - id: review-ccfiles-2027-01
    title: "Anthropic — Claude Code errors"
    href: "https://code.claude.com/docs/en/errors"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "PDF errors for whole-file attachments, images loaded with Read"
  - id: review-mfiles-2027-01
    title: "Mistral AI — Vibe Libraries"
    href: "https://docs.mistral.ai/vibe/work/web/libraries"
    kind: docs
    publisher: "Mistral AI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Add files to a Library, supported formats and limits"
  - id: review-gbu-2027-01
    title: "xAI — Grok Bot files and results"
    href: "https://docs.grok.com/grok-bot/files-and-results"
    kind: docs
    publisher: "xAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Message attachment limits by media type"
  - id: review-groku-2027-01
    title: "xAI — Grok FAQ"
    href: "https://docs.grok.com/grok/faq"
    kind: docs
    publisher: "xAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Chat file types, number of uploads and size limits on the web"
  - id: review-gfiles-2027-01
    title: "Google — Upload and analyze files in Gemini Apps"
    href: "https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en"
    kind: docs
    publisher: "Google"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Computer, file types and attachment limits"
  - id: review-anfiles-2027-01
    title: "Anthropic — Upload files to Claude"
    href: "https://support.claude.com/en/articles/8241126-upload-files-to-claude"
    kind: docs
    publisher: "Anthropic"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "File limits for chats and projects, PDF processing"
  - id: review-owork-2027-01
    title: "OpenAI — Agentic tools in ChatGPT"
    href: "https://help.openai.com/en/articles/20001275-agentic-tools-in-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Chat and Work across apps, Codex in the desktop app"
  - id: review-ofiles-2027-01
    title: "OpenAI — Uploading files, audio and videos to ChatGPT"
    href: "https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt"
    kind: docs
    publisher: "OpenAI"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Availability, supported file types, file size and upload frequency"
  - id: review-phproject-2027-01
    title: "Perplexity — Projects and file permissions"
    href: "https://www.perplexity.ai/help-center/en/articles/10352961-what-are-projects"
    kind: docs
    publisher: "Perplexity"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Share a Project, contributor limits and Project files"
  - id: review-phbusiness-2027-01
    title: "Perplexity — Enterprise and Project file limits"
    href: "https://www.perplexity.ai/help-center/en/articles/12009761-enterprise-file-limits"
    kind: docs
    publisher: "Perplexity"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Ask, Computer and Project storage"
  - id: review-phuploads-2027-01
    title: "Perplexity — File upload limits and types"
    href: "https://www.perplexity.ai/help-center/en/articles/10354807-file-uploads"
    kind: docs
    publisher: "Perplexity"
    evidenceType: documented
    reviewedAt: 2027-01-02
    locator: "Maximum file size by plan and mode"
  - title: Methodology
    href: /methodology
    kind: note
support:
  - harness: copilot-web
    versions:
      - track: current
        status: unknown
        noteIds: [94]
        target:
          kind: dated-documentation
          revision: "Copilot app updates for personal, work and school accounts"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "Use the limit shown in your account. The Microsoft 365 app and Copilot Studio have separate rules."
        evidence:
          - resourceId: review-msfree19-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-msscope19-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: devin-web
    versions:
      - track: current
        status: yes
        noteIds: [93]
        target:
          kind: dated-documentation
          revision: "Devin release notes"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "In a cloud session, a file over 75 MB can go to the machine. Uploading the file does not establish that its contents reached the model."
        evidence:
          - resourceId: review-devfiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: warp
    versions:
      - track: current
        status: yes
        noteIds: [92]
        target:
          kind: dated-documentation
          revision: "Images as context"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "The image count does not establish a per-image size limit."
        evidence:
          - resourceId: review-wfiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: jetbrains-ai
    versions:
      - track: current
        status: yes
        noteIds: [91]
        target:
          kind: dated-documentation
          revision: "AI Chat"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "The reviewed limit is specific to images added to chat context."
        evidence:
          - resourceId: review-jbfiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-cli
    versions:
      - track: current
        status: yes
        noteIds: [90]
        target:
          kind: dated-documentation
          revision: "Claude Code errors"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: format
            value: "The 128 MB limit for loading an image from a path with Read applies to that tool. It does not establish a chat image upload limit."
        evidence:
          - resourceId: review-ccfiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: le-chat
    versions:
      - track: current
        status: yes
        noteIds: [89]
        target:
          kind: dated-documentation
          revision: "Vibe Libraries"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: runtime
            value: "A persistent Library has its own limits. Single-chat uploads can differ."
        evidence:
          - resourceId: review-mfiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: grok-bot-desktop
    versions:
      - track: current
        status: yes
        noteIds: [88]
        target:
          kind: dated-documentation
          revision: "Grok Bot files and results"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "The composer leaves out an oversized file. Other attachments can still be sent."
        evidence:
          - resourceId: review-gbu-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: grok-web
    versions:
      - track: current
        status: yes
        noteIds: [87]
        target:
          kind: dated-documentation
          revision: "Grok FAQ"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: format
            value: "Individual formats and plans can vary. The same size limit is unconfirmed for video."
        evidence:
          - resourceId: review-groku-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: gemini-web
    versions:
      - track: current
        status: yes
        noteIds: [85]
        target:
          kind: dated-documentation
          revision: "Upload and analyze files in Gemini Apps"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Combined video length is five minutes and audio length is ten minutes. Google AI Pro and Ultra extend those to one and three hours respectively."
        evidence:
          - resourceId: review-gfiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-desktop
    versions:
      - track: current
        status: yes
        noteIds: [84]
        target:
          kind: dated-documentation
          revision: "Upload files to Claude"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "These figures cover Claude chats and Projects. Local files accessed by a tool can follow different rules. Enterprise file inspection can lower the chat limit."
        evidence:
          - resourceId: review-anfiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: claude-web
    versions:
      - track: current
        status: yes
        noteIds: [83]
        target:
          kind: dated-documentation
          revision: "Upload files to Claude"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: policy
            value: "Enterprise file inspection can reduce the chat limit to 30 MB or less. Chat PDFs have a 1,000-page limit. Visual analysis ends at 100 pages."
        evidence:
          - resourceId: review-anfiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: chatgpt-desktop
    versions:
      - track: current
        status: unknown
        noteIds: [82]
        target:
          kind: dated-documentation
          revision: "Agentic tools in ChatGPT"
          observedAt: 2027-01-02
        environmentProfile: local-default
        qualifiers:
          - type: runtime
            value: "Check the desktop app and selected mode before applying web limits."
        evidence:
          - resourceId: review-owork-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-ofiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: chatgpt-web
    versions:
      - track: current
        status: yes
        noteIds: [81]
        target:
          kind: dated-documentation
          revision: "Uploading files, audio and videos to ChatGPT"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Paid web plans allow up to 20 files in a message. Rolling limits include up to 80 uploads in three hours or three a day on Free, subject to peak-time reductions. Shared upload storage is 25 GB per user and 100 GB per organization."
        evidence:
          - resourceId: review-ofiles-2027-01
            type: documented
            observedAt: 2027-01-02
  - harness: perplexity-web
    versions:
      - track: current
        status: yes
        noteIds: [80]
        target:
          kind: dated-documentation
          revision: "File upload limits and types"
          observedAt: 2027-01-02
        environmentProfile: hosted-default
        qualifiers:
          - type: plan
            value: "Each Project can hold 10,000 files and 5 GB total. Enterprise Ask accepts up to 30 files of 50 MB each per upload, with plan-specific weekly limits."
        evidence:
          - resourceId: review-phuploads-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-phbusiness-2027-01
            type: documented
            observedAt: 2027-01-02
          - resourceId: review-phproject-2027-01
            type: documented
            observedAt: 2027-01-02
---

### Can I upload a 75 MB PDF?

By file size alone, it fits [ChatGPT on the web](/harnesses/chatgpt-web), [Claude chat](/harnesses/claude-web) and [Gemini on the web](/harnesses/gemini-web). It exceeds the limit for a Claude Project and a whole PDF attached to [Claude Code](/harnesses/claude-cli).

Processing is a separate question. [OpenAI](https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt) also limits document tokens. [Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude) reads only text in PDFs over 100 pages, up to 1,000 pages. If charts matter, extract just the pages you want to discuss and check that the assistant can describe a known figure.

### Why did a smaller file fail?

Check the destination first. For example, a 40 MB PDF is under the Claude chat limit but too large for a Claude Project. A managed workspace can apply stricter checks. For a [Gemini video](https://support.google.com/gemini/answer/14903178?co=GENIE.Platform%3DDesktop&hl=en), check the combined duration as well as the file size.

For Excel files, [Claude](https://support.claude.com/en/articles/8241126-upload-files-to-claude) requires code execution and file creation. For a ZIP, Gemini allows up to 10 files and excludes audio and video. On [personal Copilot](/features/upload-limits#cell-copilot-web-current), the current guide confirms uploads without specifying a size. Check the limit in your account.

For repeated uploads, check the limit per message, rolling allowance and remaining storage. On ChatGPT Free, three uploads can use the daily allowance. For a large CSV, split the table into smaller parts with a header in each one. Ask for a row count before relying on the answer.

### What does the checker compare?

Each row compares one file with the provider’s published size limit for that destination. Choose a supported format and expand a result for the source, review date and other restrictions. A missing destination means the catalog lacks a matching size rule. Some clients publish only counts. [Warp](https://docs.warp.dev/agents/local-agents/agent-context/images-as-context/), for example, documents 20 images per prompt and 200 per conversation.

Use [file inputs](/features/file-inputs) to check other capabilities or [compare agents](/compare) to compare clients side by side.
