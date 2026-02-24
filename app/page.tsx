import {
  Cloud,
  ChevronDown,
  Cpu,
  Globe,
  MapPin,
  Maximize,
  ArrowRight,
  CheckCircle2,
  Activity,
  GitBranch,
  Zap,
  Box,
  Database,
  Layers,
  Workflow,
  Shield
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-2">
          <Cloud className="w-8 h-8 text-white" />
          <span className="text-xl font-semibold tracking-tight leading-tight">
            <span className="text-white/70 text-xs block -mb-1 uppercase tracking-wider">RainFlare</span>
            Workers Platform
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
          <Link href="#" className="flex items-center gap-1 hover:text-white transition-colors">Products <ChevronDown className="w-4 h-4" /></Link>
          <Link href="#" className="flex items-center gap-1 hover:text-white transition-colors">Solutions <ChevronDown className="w-4 h-4" /></Link>
          <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="#" className="hover:text-white transition-colors">Documentation</Link>
          <Link href="#" className="hover:text-white transition-colors">Blog</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="#" className="text-sm font-medium hover:text-white/80 transition-colors">Login</Link>
          <Link href="#" className="bg-white text-[#f38020] px-5 py-2 rounded-full text-sm font-semibold hover:bg-white/90 transition-colors">
            Start building
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 md:pt-56 md:pb-36 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f38020] to-[#d96b18] z-0">
          <div className="absolute inset-0 bg-grid-pattern-orange opacity-50 mix-blend-overlay"></div>
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#050505] to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8">
            Everything we learned from powering<br />
            20% of the Internet—yours by default
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-12 font-medium">
            RainFlare is your AI Cloud with compute, AI inference, and storage —<br />
            letting you ship applications instead of managing infrastructure.
          </p>
          <button className="bg-white text-[#f38020] px-8 py-4 rounded-full text-lg font-bold hover:bg-white/90 transition-colors shadow-xl">
            Start building
          </button>
        </div>
      </section>

      {/* Developer Cloud Section */}
      <section className="relative py-32 px-6 bg-grid-pattern">
        <div className="max-w-6xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">The cloud that works for developers,<br />not the other way around</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Deploy serverless functions, frontends, containers, and databases to 330+ cities with one command.</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <button className="flex items-center gap-2 bg-[#f38020] text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-lg shadow-[#f38020]/20">
              <Cpu className="w-4 h-4" /> AI Agents
            </button>
            <button className="flex items-center gap-2 bg-[#111] border border-white/10 text-gray-300 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#222] transition-colors">
              <Globe className="w-4 h-4" /> WebRTC
            </button>
            <button className="flex items-center gap-2 bg-[#111] border border-white/10 text-gray-300 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#222] transition-colors">
              <Layers className="w-4 h-4" /> Platforms
            </button>
            <button className="flex items-center gap-2 bg-[#111] border border-white/10 text-gray-300 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#222] transition-colors">
              <Activity className="w-4 h-4" /> Multiplayer
            </button>
            <button className="flex items-center gap-2 bg-[#111] border border-white/10 text-gray-300 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#222] transition-colors">
              <Database className="w-4 h-4" /> Data Platform
            </button>
          </div>

          <div className="border border-white/10 rounded-3xl bg-[#0a0a0a] p-10 relative overflow-hidden shadow-2xl">
            {/* Diagram Mockup */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-12 py-16 relative">
              {/* Connecting lines */}
              <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-px border-t border-dashed border-white/20 z-0"></div>
              
              <div className="flex flex-col items-center gap-3 relative z-10">
                <div className="w-24 h-24 border border-blue-500/30 bg-blue-500/10 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                  <Workflow className="w-8 h-8 text-blue-400" />
                </div>
                <span className="text-xs text-blue-400 font-mono uppercase tracking-widest">Workflow</span>
              </div>
              
              <div className="flex flex-col items-center gap-3 relative z-10">
                <div className="w-32 h-32 border border-cyan-500/30 bg-cyan-500/10 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.15)]">
                  <Cpu className="w-10 h-10 text-cyan-400" />
                </div>
                <span className="text-xs text-cyan-400 font-mono uppercase tracking-widest">Compute</span>
              </div>

              <div className="flex flex-col items-center gap-3 relative z-10">
                <div className="w-24 h-24 border border-green-500/30 bg-green-500/10 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.15)]">
                  <Zap className="w-8 h-8 text-green-400" />
                </div>
                <span className="text-xs text-green-400 font-mono uppercase tracking-widest">Workers AI</span>
              </div>

              <div className="flex flex-col items-center gap-3 relative z-10">
                <div className="w-24 h-24 border border-purple-500/30 bg-purple-500/10 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.15)]">
                  <Database className="w-8 h-8 text-purple-400" />
                </div>
                <span className="text-xs text-purple-400 font-mono uppercase tracking-widest">Storage</span>
              </div>
            </div>

            <div className="mt-12 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <p className="text-gray-400 max-w-2xl text-sm leading-relaxed">
                Build AI agents on durable objects with code execution, inference, AI gateway all built-in.
                &quot;RainFlare provided everything from OAuth to out-of-the-box remote MCP support so we could quickly build, secure, and scale a fully operational setup.&quot;
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                Architecture inspired by <span className="text-white font-medium flex items-center gap-1 ml-1"><Box className="w-3 h-3"/> Atlassian</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Region Earth Section */}
      <section className="py-32 px-6 border-t border-white/5 bg-grid-pattern relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#f38020]/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-6xl mx-auto text-center mb-20 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Region: Earth</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Our smart network positions your workloads optimally — close to users, close to data.</p>
        </div>

        <div className="max-w-5xl mx-auto relative h-[500px] mb-24 flex items-center justify-center">
          {/* Abstract Globe Representation */}
          <div className="absolute inset-0 flex items-center justify-center opacity-40">
            <div className="w-[600px] h-[600px] rounded-full border border-[#f38020]/20 bg-[radial-gradient(circle_at_center,rgba(243,128,32,0.1)_0%,transparent_70%)]"></div>
            <div className="absolute w-[450px] h-[450px] rounded-full border border-[#f38020]/40 border-dashed animate-[spin_60s_linear_infinite]"></div>
            <div className="absolute w-[300px] h-[300px] rounded-full border border-[#f38020]/20 animate-[spin_40s_linear_infinite_reverse]"></div>
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-12 w-full justify-between items-center px-12">
            <div className="bg-[#111]/80 backdrop-blur-md border border-[#f38020]/40 p-6 rounded-2xl max-w-xs shadow-[0_0_30px_rgba(243,128,32,0.1)]">
              <div className="text-[#f38020] font-bold text-2xl mb-2">4.5x faster</div>
              <p className="text-sm text-gray-400 leading-relaxed">Faster for 95% of round trips by running Workers near your backend, not you.</p>
            </div>
            <div className="bg-[#111]/80 backdrop-blur-md border border-[#f38020]/40 p-6 rounded-2xl max-w-xs shadow-[0_0_30px_rgba(243,128,32,0.1)]">
              <p className="text-sm text-gray-400 leading-relaxed"><span className="text-white font-semibold">95% of the world&apos;s</span> Internet-connected population is reached by RainFlare within 50ms.</p>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          <div className="border-t border-white/10 pt-8">
            <Globe className="w-8 h-8 text-gray-400 mb-6" />
            <h3 className="text-xl font-semibold mb-3">Run everywhere</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Run code in <span className="text-white font-medium">330+ cities</span> around the world, within 50ms of 95% of the world&apos;s population.</p>
          </div>
          <div className="border-t border-white/10 pt-8">
            <MapPin className="w-8 h-8 text-gray-400 mb-6" />
            <h3 className="text-xl font-semibold mb-3">Run anywhere</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Run code near the user, database, or near your APIs. Our smart network will schedule your requests to optimize for the best latency.</p>
          </div>
          <div className="border-t border-white/10 pt-8">
            <Maximize className="w-8 h-8 text-gray-400 mb-6" />
            <h3 className="text-xl font-semibold mb-3">Run at massive scale</h3>
            <p className="text-gray-400 text-sm leading-relaxed">Run on RainFlare&apos;s infrastructure, supporting <span className="text-white font-medium">449 Tbps</span> of network capacity, serving over <span className="text-white font-medium">81 million HTTP requests</span> per second.</p>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-24 px-6 border-t border-white/5 bg-grid-pattern text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">RainFlare powers<br />1 in 5 sites on the Internet</h2>
        <p className="text-gray-400 mb-16 text-lg">Trusted by the teams you trust. And thousands more...</p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
          {/* Placeholder logos */}
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black font-bold text-xl shadow-lg">D</div>
          <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">S</div>
          <div className="w-14 h-14 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">L</div>
          <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">W</div>
          <div className="w-14 h-14 bg-blue-400 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">P</div>
        </div>
      </section>

      {/* Localhost to Global */}
      <section className="py-32 px-6 border-t border-white/5 bg-grid-pattern">
        <div className="max-w-6xl mx-auto text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Go from <span className="text-[#f38020] font-mono bg-[#f38020]/10 px-4 py-1 rounded-lg">localhost</span> <ArrowRight className="inline w-10 h-10 text-[#f38020] mx-2" /> <span className="text-[#f38020] font-mono bg-[#f38020]/10 px-4 py-1 rounded-lg">global</span> in minutes
          </h2>
          <p className="text-gray-400 text-xl">No DevOps. Minimal cold starts. No surprise bills.</p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* From first line to full scale */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 flex flex-col justify-between shadow-2xl">
            <div>
              <h3 className="text-2xl font-bold mb-3">From first line to full scale</h3>
              <p className="text-gray-400 text-base mb-8">Deploy working code in seconds or start from hundreds of templates — all built to scale.</p>
              <button className="flex items-center gap-2 text-sm font-medium bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-xl border border-white/10 transition-colors">
                See templates <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="mt-12 bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-inner">
              <div className="flex border-b border-white/10 text-xs text-gray-500 bg-[#0a0a0a]">
                <div className="px-5 py-3 border-r border-white/10 bg-[#111] text-gray-300 border-t-2 border-t-[#f38020]">multiplayer-cursors.tsx</div>
                <div className="px-5 py-3 border-r border-white/10 hover:bg-white/5 cursor-pointer transition-colors">text-to-image.tsx</div>
                <div className="px-5 py-3 hover:bg-white/5 cursor-pointer transition-colors">hello-world.ts</div>
              </div>
              <div className="p-6 font-mono text-sm text-gray-300 overflow-x-auto leading-relaxed">
                <pre>
                  <span className="text-pink-400">export default</span> {'{\n'}
                  {'  '}async <span className="text-blue-400">fetch</span>(request: Request, env: Env, ctx: ExecutionContext) {'{\n'}
                  {'    '}const url = new <span className="text-yellow-300">URL</span>(request.url);{'\n\n'}
                  {'    '}if (url.pathname === <span className="text-green-400">&apos;/api/hello&apos;</span>) {'{\n'}
                  {'      '}return new <span className="text-yellow-300">Response</span>(JSON.stringify({'{\n'}
                  {'        '}message: <span className="text-green-400">&apos;Hello, World!&apos;</span>,{'\n'}
                  {'        '}timestamp: new <span className="text-yellow-300">Date</span>().toISOString(),{'\n'}
                  {'      }'}));{'\n'}
                  {'    }'}{'\n'}
                  {'  }'}{'\n'}
                  {'}'}
                </pre>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            {/* Let it spike */}
            <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 flex-1 shadow-2xl">
              <h3 className="text-2xl font-bold mb-3">Let it spike. We got you.</h3>
              <p className="text-gray-400 text-base mb-8">Your application runs globally, handling millions of requests with zero configuration.</p>
              
              <div className="h-40 flex items-end gap-1.5 opacity-90 mt-auto">
                {/* Simulated chart bars */}
                {Array.from({ length: 40 }).map((_, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-gradient-to-t from-[#f38020]/20 to-[#f38020] rounded-t-sm hover:opacity-80 transition-opacity cursor-pointer"
                    style={{ height: `${Math.max(10, (Math.sin(i) * 50 + 50))}%` }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Wall Clock vs CPU Time */}
            <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 flex-1 shadow-2xl">
              <h3 className="text-2xl font-bold mb-3">Wall Clock vs. CPU Time</h3>
              <p className="text-gray-400 text-base mb-12">Never pay for idle time waiting for slow APIs, LLMs, or humans. RainFlare charges only for compute, not wall time.</p>
              
              <div className="relative h-20 border-t border-b border-white/10 flex items-center mt-auto">
                <div className="absolute left-0 right-0 h-px bg-white/5 top-1/2"></div>
                <div className="absolute left-10 w-64 h-6 bg-gray-800 rounded-full overflow-hidden border border-white/10">
                  <div className="w-10 h-full bg-[#f38020] shadow-[0_0_10px_#f38020]"></div>
                </div>
                <div className="absolute left-10 -top-8 text-xs font-mono text-gray-500">LLM Call: 2000ms</div>
                <div className="absolute left-10 -bottom-8 text-xs font-mono text-[#f38020] font-bold">Billed: 50ms</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-32 px-6 border-t border-white/5 bg-grid-pattern">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Free Tier */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 shadow-2xl">
            <div className="flex justify-between items-start mb-10">
              <div>
                <h3 className="text-4xl font-bold mb-2">Free</h3>
                <p className="text-gray-400 text-base">No credit card needed</p>
              </div>
              <button className="flex items-center gap-2 text-sm font-bold bg-[#f38020] text-white px-5 py-2.5 rounded-xl hover:bg-[#d96b18] transition-colors shadow-lg shadow-[#f38020]/20">
                See more <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-6 border-b border-white/10 mb-8 text-sm font-medium">
              <button className="pb-3 border-b-2 border-white text-white">Workers</button>
              <button className="pb-3 text-gray-500 hover:text-gray-300 transition-colors">Durable Objects</button>
              <button className="pb-3 text-gray-500 hover:text-gray-300 transition-colors">R2</button>
              <button className="pb-3 text-gray-500 hover:text-gray-300 transition-colors">Workers KV</button>
            </div>

            <div className="space-y-8">
              <div>
                <div className="text-3xl font-bold mb-1">100,000</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">requests / day</div>
              </div>
              <div className="h-px bg-white/10"></div>
              <div>
                <div className="text-3xl font-bold mb-1">10ms</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">CPU time / request</div>
              </div>
            </div>
          </div>

          {/* Paid Tier */}
          <div className="bg-[#0a0a0a] border border-[#f38020]/40 rounded-3xl p-10 relative overflow-hidden shadow-[0_0_50px_rgba(243,128,32,0.1)]">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#f38020]/10 rounded-full blur-[80px]"></div>
            <div className="flex justify-between items-start mb-10 relative z-10">
              <div>
                <h3 className="text-4xl font-bold mb-2 text-[#f38020]">Paid</h3>
                <p className="text-gray-400 text-base">Starts at $5/month</p>
              </div>
              <button className="flex items-center gap-2 text-sm font-bold bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-xl border border-white/10 transition-colors">
                See more <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-6 border-b border-white/10 mb-8 text-sm font-medium relative z-10">
              <button className="pb-3 border-b-2 border-[#f38020] text-[#f38020]">Workers</button>
              <button className="pb-3 text-gray-500 hover:text-gray-300 transition-colors">Durable Objects</button>
              <button className="pb-3 text-gray-500 hover:text-gray-300 transition-colors">R2</button>
              <button className="pb-3 text-gray-500 hover:text-gray-300 transition-colors">Workers KV</button>
            </div>

            <div className="grid grid-cols-2 gap-6 relative z-10">
              <div className="bg-[#111] border border-white/5 rounded-2xl p-5 hover:border-[#f38020]/30 transition-colors cursor-default">
                <div className="text-[#f38020] font-bold text-2xl mb-1">$0.15</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">/ million requests</div>
              </div>
              <div className="bg-[#111] border border-white/5 rounded-2xl p-5 hover:border-[#f38020]/30 transition-colors cursor-default">
                <div className="text-[#f38020] font-bold text-2xl mb-1">$12.50</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">/ million GB-s</div>
              </div>
              <div className="bg-[#111] border border-white/5 rounded-2xl p-5 hover:border-[#f38020]/30 transition-colors cursor-default">
                <div className="text-[#f38020] font-bold text-2xl mb-1">No charge</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">for egress bandwidth</div>
              </div>
              <div className="bg-[#111] border border-white/5 rounded-2xl p-5 hover:border-[#f38020]/30 transition-colors cursor-default">
                <div className="text-[#f38020] font-bold text-2xl mb-1">Up to 30s</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">CPU time / request</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-32 px-6 border-t border-white/5 bg-grid-pattern">
        <div className="max-w-6xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Why developers choose RainFlare</h2>
          <p className="text-gray-400 text-lg">Everything needed to build performant applications.</p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Fighting Infra */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 relative overflow-hidden group shadow-2xl">
            <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <h3 className="text-3xl font-bold mb-10 text-gray-500 leading-tight">Fighting infra with<br /><span className="text-white">&quot;cloud&quot;</span></h3>
            
            <div className="font-mono text-sm text-red-400/80 space-y-3 bg-[#111] p-6 rounded-2xl border border-red-500/10">
              <div className="flex gap-3"><span className="text-gray-600">❯</span> Error: Egress costs exceeded budget</div>
              <div className="flex gap-3"><span className="text-gray-600">❯</span> Warning: Cold start latency &gt; 2000ms</div>
              <div className="flex gap-3"><span className="text-gray-600">❯</span> Failed to provision us-east-1</div>
              <div className="flex gap-3"><span className="text-gray-600">❯</span> Connection timeout to database</div>
              <div className="flex gap-3 mt-6 text-gray-500 italic">&quot;We spend 40% of our time managing Kubernetes...&quot;</div>
            </div>
          </div>

          {/* Shipping with RainFlare */}
          <div className="bg-[#f38020] rounded-3xl p-10 relative overflow-hidden text-white shadow-[0_20px_50px_rgba(243,128,32,0.3)]">
            <div className="absolute inset-0 bg-grid-pattern-orange opacity-40"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[60px]"></div>
            <h3 className="text-4xl font-bold mb-10 relative z-10 leading-tight">Shipping with<br />RainFlare</h3>
            
            <div className="relative z-10 mt-16">
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 flex items-center gap-5 shadow-xl">
                <div className="bg-white text-[#f38020] rounded-full p-2 shadow-inner">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <div className="font-bold text-xl mb-1">Deployed successfully</div>
                  <div className="text-sm text-white/90 font-medium">Global deployment in 3 seconds</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Working Style */}
      <section className="py-32 px-6 border-t border-white/5 bg-grid-pattern">
        <div className="max-w-6xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Tailored to your working style</h2>
          <p className="text-gray-400 text-lg">Always simple, fast, and reliable.</p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Workflows */}
          <div className="md:col-span-2 bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <GitBranch className="w-6 h-6 text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold">Fits into your existing workflows</h3>
            </div>
            <p className="text-gray-400 text-base mb-10 max-w-lg leading-relaxed">Git, GitHub Actions, VS Code, and any framework. No proprietary tools or vendor lock-in.</p>
            
            <div className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden text-sm shadow-inner">
              <div className="grid grid-cols-4 gap-4 p-5 border-b border-white/5 text-gray-500 text-xs font-bold tracking-wider">
                <div>COMMIT</div>
                <div className="col-span-2">MESSAGE</div>
                <div>STATUS</div>
              </div>
              <div className="grid grid-cols-4 gap-4 p-5 border-b border-white/5 items-center hover:bg-white/5 transition-colors">
                <div className="font-mono text-[#f38020] font-medium">v30493</div>
                <div className="col-span-2 text-gray-300 truncate">Update API routes for new schema</div>
                <div className="flex items-center gap-2 text-green-400 font-medium"><CheckCircle2 className="w-4 h-4" /> Deployed</div>
              </div>
              <div className="grid grid-cols-4 gap-4 p-5 items-center hover:bg-white/5 transition-colors">
                <div className="font-mono text-gray-500 font-medium">v30492</div>
                <div className="col-span-2 text-gray-500 truncate">Fix typo in landing page</div>
                <div className="flex items-center gap-2 text-gray-500 font-medium"><CheckCircle2 className="w-4 h-4" /> Deployed</div>
              </div>
            </div>
          </div>

          {/* Feedback loops */}
          <div className="bg-[#f38020] rounded-3xl p-10 text-white relative overflow-hidden shadow-[0_20px_40px_rgba(243,128,32,0.2)]">
            <div className="absolute inset-0 bg-grid-pattern-orange opacity-40"></div>
            <div className="relative z-10 h-full flex flex-col justify-center">
              <div className="p-3 bg-white/20 rounded-xl w-fit mb-8 backdrop-blur-sm">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4 leading-tight">Instant feedback loops</h3>
              <p className="text-white/90 text-base leading-relaxed">Our smart network positions your workloads optimally — close to users, close to data.</p>
            </div>
          </div>

          {/* Observable */}
          <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 shadow-2xl">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 w-fit mb-8">
              <Activity className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-2xl font-bold mb-4 leading-tight">Observable by default</h3>
            <p className="text-gray-400 text-base leading-relaxed">Built-in logs, metrics, and tracing. Understand your application&apos;s performance without setting up monitoring infrastructure.</p>
          </div>

          {/* Stack */}
          <div className="md:col-span-2 bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 flex flex-col md:flex-row gap-12 items-center shadow-2xl">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4 leading-tight">Compatible with your stack</h3>
              <p className="text-gray-400 text-base leading-relaxed">Use the languages and frameworks you know — JS, TS, Python, Rust, React, and more. RainFlare works with your existing databases, APIs, and services.</p>
            </div>
            <div className="flex-1 w-full bg-[#111] border border-white/10 rounded-2xl p-6 font-mono text-sm text-gray-300 shadow-inner overflow-x-auto">
              <pre className="leading-relaxed">
                <span className="text-pink-400">import</span> {'{'} Hono {'}'} <span className="text-pink-400">from</span> <span className="text-green-400">&apos;hono&apos;</span>{'\n'}
                <span className="text-pink-400">import</span> {'{'} cors {'}'} <span className="text-pink-400">from</span> <span className="text-green-400">&apos;hono/cors&apos;</span>{'\n\n'}
                const app = new <span className="text-yellow-300">Hono</span>(){'\n'}
                app.<span className="text-blue-400">use</span>(<span className="text-green-400">&apos;/*&apos;</span>, <span className="text-blue-400">cors</span>()){'\n\n'}
                app.<span className="text-blue-400">get</span>(<span className="text-green-400">&apos;/&apos;</span>, (c) =&gt; c.<span className="text-blue-400">text</span>(<span className="text-green-400">&apos;Hello RainFlare!&apos;</span>)){'\n\n'}
                <span className="text-pink-400">export default</span> app
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#d96b18] to-[#f38020] z-0">
          <div className="absolute inset-0 bg-grid-pattern-orange opacity-50 mix-blend-overlay"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">Build without boundaries</h2>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-medium">
            Join thousands of developers who&apos;ve eliminated infrastructure complexity and deployed globally with RainFlare. Start building for free — no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-white text-[#f38020] px-10 py-5 rounded-full text-xl font-bold hover:bg-white/90 transition-colors shadow-2xl w-full sm:w-auto">
              Start building for free
            </button>
            <button className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-white/10 transition-colors w-full sm:w-auto">
              View docs
            </button>
          </div>
        </div>
      </section>

      {/* Footer Banner */}
      <div className="bg-[#0a0a0a] border-y border-white/10 py-6 px-6 overflow-hidden">
        <div className="flex items-center justify-between max-w-6xl mx-auto text-sm font-bold text-gray-400 uppercase tracking-widest overflow-x-auto whitespace-nowrap gap-12 no-scrollbar">
          <div className="flex items-center gap-3"><Shield className="w-5 h-5 text-[#f38020]" /> No surprise bills</div>
          <div className="flex items-center gap-3"><Globe className="w-5 h-5 text-[#f38020]" /> Battle-tested infrastructure</div>
          <div className="flex items-center gap-3"><Zap className="w-5 h-5 text-[#f38020]" /> No cold starts</div>
          <div className="flex items-center gap-3"><MapPin className="w-5 h-5 text-[#f38020]" /> Deploy to 330+ cities</div>
          <div className="flex items-center gap-3"><Activity className="w-5 h-5 text-[#f38020]" /> Predictable pricing</div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#050505] pt-20 pb-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <Cloud className="w-8 h-8 text-white" />
              <span className="text-xl font-bold tracking-tight">RainFlare Platform</span>
            </div>
            {/* Abstract cloud drawing */}
            <div className="w-56 h-36 border-2 border-[#f38020]/30 rounded-[50px] rounded-bl-none relative mt-10">
              <div className="absolute -top-8 -right-8 w-28 h-28 border-2 border-[#f38020]/30 rounded-full"></div>
              <div className="absolute -bottom-6 -right-16 w-20 h-20 border-2 border-[#f38020]/30 rounded-full"></div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Getting Started</h4>
            <ul className="space-y-4 text-base text-gray-400 font-medium">
              <li><Link href="#" className="hover:text-white transition-colors">Free Plans</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">For Enterprises</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Compare Plans</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Domain Name Search</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact Sales</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Resources</h4>
            <ul className="space-y-4 text-base text-gray-400 font-medium">
              <li><Link href="#" className="hover:text-white transition-colors">Documentation</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Learning Center</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Analyst Reports</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">RainFlare Radar</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Solutions</h4>
            <ul className="space-y-4 text-base text-gray-400 font-medium">
              <li><Link href="#" className="hover:text-white transition-colors">Connectivity Cloud</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">SSE and SASE Services</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Application Services</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Network Services</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/10 text-sm text-gray-500 font-medium">
          <p>© 2026 RainFlare, Inc.</p>
          <div className="flex gap-6 mt-6 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">GDPR</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
