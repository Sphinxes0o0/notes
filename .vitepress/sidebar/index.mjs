import a2aSidebar from './a2a.mjs'
import ccppSidebar from './ccpp.mjs'
import sysSidebar from './sys.mjs'
import networkSidebar from './network.mjs'
import midwareSidebar from './midware.mjs'
import securitySidebar from './security.mjs'
import toolsSidebar from './tools.mjs'
import aiAgentPracticeSidebar from './ai_agent_practice.mjs'
import datastructureSidebar from './datastructure.mjs'
import designPatternsSidebar from './design_patterns.mjs'
import networkFundamentalsSidebar from './network_fundamentals.mjs'
import osFundamentalsSidebar from './os_fundamentals.mjs'
import qemuSidebar from './qemu.mjs'
import kernelSidebar from './kernel.mjs'
import interviewSidebar from './interview.mjs'

const sidebar = {
  '/knowledge/': [{
    text: '技术知识库',
    items: [
      { text: '全部主题', link: '/knowledge/' },
      { text: '阅读路线', link: '/knowledge/topics' },
      { text: '专题导航', link: '/knowledge/guides/' },
      { text: '通用技术概念', link: '/knowledge/reference/' },
      { text: '来源摘要', link: '/knowledge/sources/' },
      { text: '综合分析', link: '/knowledge/synthesis/' },
      { text: '书目与原文', link: '/knowledge/library' }
    ]
  }],
  '/a2a/': a2aSidebar,
  '/ccpp/': ccppSidebar,
  '/sys/': sysSidebar,
  '/network/': networkSidebar,
  '/midware/': midwareSidebar,
  '/security/': securitySidebar,
  '/tools/': toolsSidebar,
  '/coding_agent/': aiAgentPracticeSidebar,
  '/research/': aiAgentPracticeSidebar,
  '/datastructure/': datastructureSidebar,
  '/design_patterns/': designPatternsSidebar,
  '/network_fundamentals/': networkFundamentalsSidebar,
  '/os_fundamentals/': osFundamentalsSidebar,
  '/qemu/': qemuSidebar,
  '/kernel/': kernelSidebar,
  '/interview/': interviewSidebar,
}

for (const topic of ['ccpp', 'kernel', 'network', 'midware', 'security', 'tools', 'datastructure', 'design_patterns', 'os_fundamentals', 'interview', 'qemu']) {
  const prefix = `/${topic}/`
  sidebar[prefix] = [
    { text: '知识库 · 阅读目录', link: `${prefix}reference/` },
    ...sidebar[prefix]
  ]
}
export default sidebar
