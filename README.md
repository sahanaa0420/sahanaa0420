<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
  <img alt="Sahana Parasumanna Sridhar, Applied AI Engineer working on agent systems, LLM evaluation and research engineering" src="assets/banner-light.svg" width="100%">
</picture>

<p align="center">
  <a href="https://www.linkedin.com/in/sahana-parasumanna-sridhar-3697a5256"><img alt="LinkedIn profile" src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge"></a>
  <a href="mailto:sahanaparas@gmail.com"><img alt="Email sahanaparas@gmail.com" src="https://img.shields.io/badge/sahanaparas@gmail.com-0F766E?style=for-the-badge&logo=gmail&logoColor=white"></a>
  <img alt="Based in Chennai, India" src="https://img.shields.io/badge/Chennai,_India-334155?style=for-the-badge">
</p>

I build agent systems and the evaluation that keeps them honest. At work that means real-time multilingual voice agents and tool services for hiring and learning. On my own time it means open-source tools that put agents and deploys through proper hypothesis tests, and document the negative results too.

**What I'm working on**

- A provider-agnostic real-time voice harness: Sarvam STT/TTS, Azure OpenAI GPT with a Gemini Live fallback, WebSocket streaming, Redis session affinity and flow-scoped tool dispatch.
- A standalone MCP service with a 43-tool catalog (27 read, 16 write), OAuth 2.1, tenant-scoped authorization, and preview/commit writes with idempotency.
- Benchmarks of 20+ ASR models on WER/CER, streaming latency, multilingual robustness and cost, plus cascaded STT–LLM–TTS against native speech-to-speech.

## Open source

<p align="center">
  <a href="https://github.com/sahanaa0420/evolvekit"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-evolvekit-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/card-evolvekit-light.svg"><img alt="EvolveKit: turns agent trajectories, tool failures and user corrections into evidence-linked, reusable skills. Held-out Claude Haiku preference tasks went from 0/18 to 17/18, with guards at 12/12 in both arms." src="assets/card-evolvekit-light.svg" width="49%"></picture></a>
  <a href="https://github.com/sahanaa0420/groundtruth"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-groundtruth-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/card-groundtruth-light.svg"><img alt="GroundTruth: evidence-grounded multi-agent research plugin for Claude Code with claim-level provenance. Unsupported-premise detection went from 1/4 to 4/4 runs (preliminary)." src="assets/card-groundtruth-light.svg" width="49%"></picture></a>
</p>
<p align="center">
  <a href="https://github.com/sahanaa0420/measured-design"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-measured-design-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/card-measured-design-light.svg"><img alt="Measured Design: verification-driven design engineering for agents. Six Node.js and Playwright verification tools (computed CSS, accessibility, responsive layouts, visual regression) with human approval gates; works in Claude Code, Codex and Cursor." src="assets/card-measured-design-light.svg" width="49%"></picture></a>
  <a href="https://github.com/sahanaa0420/obsurve"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-obsurve-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/card-obsurve-light.svg"><img alt="Obsurve: deploy regression detective for OpenTelemetry. Mann–Whitney, binomial and proportion tests with critical-path span attribution, frozen-baseline recovery checks, incident fingerprinting and GenAI retry-loop detection." src="assets/card-obsurve-light.svg" width="49%"></picture></a>
</p>

<sub>Also built: <b>EchoQuest</b>, an audio-first Flutter learning app with AI narration, spatial audio and IoT Braille input.</sub>

## Research

**PG-TAF: Policy Governed Tool Access Framework** · <sub>IJSART, Apr 2026 · co-author</sub><br>
Gateway-centric tool governance for agents: RBAC/ABAC, deterministic policy precedence, runtime secret injection and audit tracing. In a k6 single-user benchmark: 53.45 ms mean, 70 ms p95, 100% success and audit coverage over 107 requests.

**AutoTestGen** · <sub>IJRASET, 2025</sub><br>
LLaMA-based generation and refinement of functional, boundary and negative test cases across languages.

## Experience

<table>
  <tr>
    <td valign="top" width="128"><sub><code>May 2026 – now</code></sub></td>
    <td><b>Software Engineer</b> · C1X AdTech<br>
    End-to-end agentic systems for talent acquisition and learning: multilingual voice interviews, conversational onboarding, structured assessments and stateful tool execution. Also semantic profile recommendation and RBF-kernel SVM moderation.</td>
  </tr>
  <tr>
    <td valign="top"><sub><code>Dec 2025 – Mar 2026</code></sub></td>
    <td><b>Engineering Intern</b> · C1X AdTech<br>
    Production LangGraph orchestration with semantic routing and heterogeneous retrieval across MySQL, Elasticsearch, Qdrant and Neo4j.</td>
  </tr>
  <tr>
    <td valign="top"><sub><code>Jul 2025 – Oct 2025</code></sub></td>
    <td><b>Engineering Intern</b> · C1X AdTech<br>
    OpenRTB DSP–SSP auction pipeline on Kafka with Elasticsearch analytics, and adaptive bidding with epsilon-greedy and empirical Bayes.</td>
  </tr>
  <tr>
    <td valign="top"><sub><code>2022 – 2026</code></sub></td>
    <td><b>B.E. Computer Science &amp; Engineering</b> · KLN College of Engineering · CGPA 8.60/10<br>
    NPTEL Elite: Cloud Computing (IIT Kharagpur), Privacy &amp; Security (IIIT Hyderabad).</td>
  </tr>
</table>

## Stack

<table>
  <tr>
    <td valign="top" width="150"><b>Agents &amp; LLMs</b></td>
    <td>
      <img alt="LangGraph" src="https://img.shields.io/badge/LangGraph-0F766E?style=flat-square&logo=langgraph&logoColor=white">
      <img alt="LangChain" src="https://img.shields.io/badge/LangChain-0F766E?style=flat-square&logo=langchain&logoColor=white">
      <img alt="LlamaIndex" src="https://img.shields.io/badge/LlamaIndex-0F766E?style=flat-square">
      <img alt="Model Context Protocol" src="https://img.shields.io/badge/MCP-0F766E?style=flat-square&logo=modelcontextprotocol&logoColor=white">
      <img alt="Azure OpenAI" src="https://img.shields.io/badge/Azure_OpenAI-0F766E?style=flat-square">
      <img alt="Gemini Live" src="https://img.shields.io/badge/Gemini_Live-0F766E?style=flat-square&logo=googlegemini&logoColor=white">
      <img alt="Sarvam" src="https://img.shields.io/badge/Sarvam-0F766E?style=flat-square">
      <img alt="LLaMA" src="https://img.shields.io/badge/LLaMA-0F766E?style=flat-square&logo=meta&logoColor=white">
      <br><sub>RAG · semantic routing · context engineering · multi-agent orchestration · structured tool calling</sub>
    </td>
  </tr>
  <tr>
    <td valign="top"><b>ML, evaluation &amp; observability</b></td>
    <td>
      <img alt="OpenTelemetry" src="https://img.shields.io/badge/OpenTelemetry-92400E?style=flat-square&logo=opentelemetry&logoColor=white">
      <img alt="Langfuse" src="https://img.shields.io/badge/Langfuse-92400E?style=flat-square">
      <br><sub>trajectory analysis · tool-call accuracy · LLM judges · WER/CER · A/B testing and hypothesis tests · token and cost metering · RBF-SVM · epsilon-greedy · empirical Bayes</sub>
    </td>
  </tr>
  <tr>
    <td valign="top"><b>Engineering</b></td>
    <td>
      <img alt="Python" src="https://img.shields.io/badge/Python-334155?style=flat-square&logo=python&logoColor=white">
      <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-334155?style=flat-square&logo=typescript&logoColor=white">
      <img alt="Java" src="https://img.shields.io/badge/Java-334155?style=flat-square&logo=openjdk&logoColor=white">
      <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-334155?style=flat-square&logo=fastapi&logoColor=white">
      <img alt="NestJS" src="https://img.shields.io/badge/NestJS-334155?style=flat-square&logo=nestjs&logoColor=white">
      <img alt="Node.js" src="https://img.shields.io/badge/Node.js-334155?style=flat-square&logo=nodedotjs&logoColor=white">
      <img alt="Playwright" src="https://img.shields.io/badge/Playwright-334155?style=flat-square">
      <img alt="Docker" src="https://img.shields.io/badge/Docker-334155?style=flat-square&logo=docker&logoColor=white">
      <img alt="Apache Kafka" src="https://img.shields.io/badge/Kafka-334155?style=flat-square&logo=apachekafka&logoColor=white">
      <img alt="Redis" src="https://img.shields.io/badge/Redis-334155?style=flat-square&logo=redis&logoColor=white">
      <br><sub>WebSockets · REST</sub>
    </td>
  </tr>
  <tr>
    <td valign="top"><b>Data</b></td>
    <td>
      <img alt="MySQL" src="https://img.shields.io/badge/MySQL-075985?style=flat-square&logo=mysql&logoColor=white">
      <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-075985?style=flat-square&logo=postgresql&logoColor=white">
      <img alt="SQLite" src="https://img.shields.io/badge/SQLite-075985?style=flat-square&logo=sqlite&logoColor=white">
      <img alt="Elasticsearch" src="https://img.shields.io/badge/Elasticsearch-075985?style=flat-square&logo=elasticsearch&logoColor=white">
      <img alt="Qdrant" src="https://img.shields.io/badge/Qdrant-075985?style=flat-square&logo=qdrant&logoColor=white">
      <img alt="Neo4j" src="https://img.shields.io/badge/Neo4j-075985?style=flat-square&logo=neo4j&logoColor=white">
    </td>
  </tr>
  <tr>
    <td valign="top"><b>Studying</b></td>
    <td><sub>Transformer internals · PyTorch · reinforcement learning · knowledge distillation</sub></td>
  </tr>
</table>

## Activity

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="profile-summary-card-output/gotham/0-profile-details.svg">
    <source media="(prefers-color-scheme: light)" srcset="profile-summary-card-output/vue/0-profile-details.svg">
    <img alt="GitHub profile summary for sahanaa0420: contributions over time" src="profile-summary-card-output/vue/0-profile-details.svg" width="100%">
  </picture>
</p>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="profile-summary-card-output/gotham/3-stats.svg">
    <source media="(prefers-color-scheme: light)" srcset="profile-summary-card-output/vue/3-stats.svg">
    <img alt="GitHub stats for sahanaa0420: stars, commits, pull requests, issues and repositories contributed to" src="profile-summary-card-output/vue/3-stats.svg" width="49%">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="profile-summary-card-output/gotham/1-repos-per-language.svg">
    <source media="(prefers-color-scheme: light)" srcset="profile-summary-card-output/vue/1-repos-per-language.svg">
    <img alt="Top languages across sahanaa0420's repositories" src="profile-summary-card-output/vue/1-repos-per-language.svg" width="49%">
  </picture>
</p>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/sahanaa0420/sahanaa0420/output/github-snake-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/sahanaa0420/sahanaa0420/output/github-snake.svg">
    <img alt="Contribution graph for sahanaa0420, animated as a snake eating the contribution cells" src="https://raw.githubusercontent.com/sahanaa0420/sahanaa0420/output/github-snake.svg" width="100%">
  </picture>
</p>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com/?user=sahanaa0420&hide_border=true&border_radius=14&background=0F141B&stroke=232E3A&ring=2DD4BF&fire=F5B45A&currStreakNum=E6EDF3&sideNums=E6EDF3&currStreakLabel=2DD4BF&sideLabels=8B98A5&dates=6B7784">
    <source media="(prefers-color-scheme: light)" srcset="https://streak-stats.demolab.com/?user=sahanaa0420&hide_border=true&border_radius=14&background=F6F8FA&stroke=D8DEE4&ring=0F766E&fire=B45309&currStreakNum=1F2328&sideNums=1F2328&currStreakLabel=0F766E&sideLabels=57606A&dates=6E7781">
    <img alt="GitHub contribution streak for sahanaa0420: total contributions, current streak and longest streak" src="https://streak-stats.demolab.com/?user=sahanaa0420&hide_border=true&border_radius=14&background=F6F8FA&stroke=D8DEE4&ring=0F766E&fire=B45309&currStreakNum=1F2328&sideNums=1F2328&currStreakLabel=0F766E&sideLabels=57606A&dates=6E7781" width="70%">
  </picture>
</p>
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github-trophy-jagratadeb.vercel.app/?username=sahanaa0420&theme=darkhub&no-frame=true&no-bg=true&margin-w=10&row=1&column=6">
    <source media="(prefers-color-scheme: light)" srcset="https://github-trophy-jagratadeb.vercel.app/?username=sahanaa0420&theme=flat&no-frame=true&no-bg=true&margin-w=10&row=1&column=6">
    <img alt="GitHub profile trophies for sahanaa0420" src="https://github-trophy-jagratadeb.vercel.app/?username=sahanaa0420&theme=flat&no-frame=true&no-bg=true&margin-w=10&row=1&column=6">
  </picture>
</p>

<p align="center"><sub>
  <a href="https://www.linkedin.com/in/sahana-parasumanna-sridhar-3697a5256">LinkedIn</a> · <a href="mailto:sahanaparas@gmail.com">sahanaparas@gmail.com</a> · Chennai, India<br>
  Banner and project cards are SVGs generated by <a href="scripts/build-cards.mjs"><code>scripts/build-cards.mjs</code></a>; activity cards refresh daily via GitHub Actions.
</sub></p>
