export default [
  {
    text: 'AI / Agent 研究与实践',
    items: [
      {
        text: 'AI 编码 Agent',
        collapsed: false,
        items: [
          { text: '概述', link: '/coding_agent/' },
          {
            text: 'pi-agent',
            collapsed: true,
            items: [
              { text: '概述与目录', link: '/coding_agent/pi-agent' },
              { text: 'Implementations', link: '/coding_agent/pi-agent/01-sections' },
              { text: '2. pi-ai 统一 API：40+ Provider 的抽象', link: '/coding_agent/pi-agent/02-sections' },
              { text: '2. oh-my-pi Hashline 编辑机制（Content Hashes as Anchors）', link: '/coding_agent/pi-agent/03-sections' },
              { text: '5. 关键文件索引', link: '/coding_agent/pi-agent/04-sections' },
              { text: '4. Subagent Task Fan-out 机制', link: '/coding_agent/pi-agent/05-sections' }
            ]
          },
          { text: 'Pi 扩展生态与能力', link: '/coding_agent/pi-agent-ecosystem' },
          { text: 'Pi vs 其他 Agent 框架', link: '/coding_agent/pi-agent-comparison' },
          { text: 'Pi 定制 workflow 实操', link: '/coding_agent/pi-agent-custom-workflow' },
          { text: 'Hermes Agent Memory 系统设计', link: '/coding_agent/hermes_memory_design' },
          { text: 'Hermes Memory 论文与开源项目', link: '/coding_agent/hermes_memory_research_2026h1' },
          { text: 'A2A 协议与实战 ↗', link: '/a2a/' },
          { text: '跨 Agent Session 可移植方案', link: '/coding_agent/session-portability' }
        ]
      },
      {
        text: '研究合集',
        collapsed: false,
        items: [
          { text: '概述', link: '/research/' },
          {
            text: 'Agent-SafetyBench 评测',
            items: [
              { text: '概述', link: '/research/agent-safetybench-singuard-eval/' }
            ]
          },
          {
            text: 'Agentgateway 分析',
            items: [
              { text: '概述', link: '/research/agentgateway-analysis/' },
              { text: 'IAM 认证与 A2A 授权', link: '/research/agentgateway-analysis/iam-authn-authz-a2a' },
              { text: 'AgentTeams 深度分析', link: '/research/agentgateway-analysis/agentteams-deep-dive' }
            ]
          },
          {
            text: 'NIO 车端 AI Agent 安全',
            items: [
              { text: '概述', link: '/research/nio-vehicle-ai-agent-security/' },
              { text: 'IAM LLM Guard 白皮书', link: '/research/nio-vehicle-ai-agent-security/iam-llm-guard-whitepaper' },
              { text: 'Edge AI 安全报告', link: '/research/nio-vehicle-ai-agent-security/edge-ai-security-report' },
              { text: 'Vehicle IAM 集成', link: '/research/nio-vehicle-ai-agent-security/vehicle-iam-integrated' },
              {
                text: 'Framework Design',
                items: [
                  { text: '概述', link: '/research/nio-vehicle-ai-agent-security/framework-design/' },
                  { text: 'v2 集成版（Framework + ASG 详细设计）', link: '/research/nio-vehicle-ai-agent-security/framework-design/framework-design-v2-integrated' }
                ]
              }
            ]
          },
          {
            text: 'Uber ADR 深度分析',
            items: [
              { text: '概述', link: '/research/uber-adr-analysis/' }
            ]
          }
        ]
      }
    ]
  }
]
